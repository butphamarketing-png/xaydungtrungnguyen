import { methodNotAllowed, readJson, send } from "../lib/api/http.js";
import {
  findThread,
  newMessageId,
  newThreadId,
  newToken,
  publicThread,
  readChatStore,
  withChatLock,
  writeChatStore,
} from "../lib/api/chat-store.js";
import { buildAutoReplies, loadChatContext, notifyEmailFrom } from "../lib/api/chat-reply.js";
import { sendChatNotify } from "../lib/api/mail.js";

const hits = new Map();

function queryOf(req) {
  if (req.query && typeof req.query === "object") return req.query;
  const url = new URL(req.url || "/", "http://localhost");
  return Object.fromEntries(url.searchParams.entries());
}

function clientIp(req) {
  const forwarded = String(req.headers?.["x-forwarded-for"] || "").split(",")[0].trim();
  return forwarded || req.socket?.remoteAddress || "local";
}

function rateLimited(ip) {
  const now = Date.now();
  const row = hits.get(ip) || [];
  const recent = row.filter((at) => now - at < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 20;
}

function cleanText(value, max = 1000) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const query = queryOf(req);
      const id = cleanText(query.id, 80);
      const token = cleanText(query.token, 80);
      if (!id || !token) return send(res, 400, { ok: false, error: "Thiếu mã hội thoại" });
      const store = await readChatStore();
      const thread = findThread(store, id);
      if (!thread || thread.token !== token) return send(res, 404, { ok: false, error: "Không tìm thấy hội thoại" });
      return send(res, 200, { ok: true, thread: publicThread(thread) });
    } catch (error) {
      return send(res, 500, { ok: false, error: error.message });
    }
  }

  if (req.method !== "POST") return methodNotAllowed(res, "GET, POST");
  if (rateLimited(clientIp(req))) return send(res, 429, { ok: false, error: "Bạn gửi tin quá nhanh, thử lại sau." });

  try {
    const body = await readJson(req);
    const text = cleanText(body.text);
    if (!text) return send(res, 400, { ok: false, error: "Tin nhắn trống" });
    const name = cleanText(body.name, 80);
    const phone = cleanText(body.phone, 30);
    const incomingId = cleanText(body.id, 80);
    const incomingToken = cleanText(body.token, 80);
    const { faqs, chat } = await loadChatContext();

    const result = await withChatLock(async () => {
      const store = await readChatStore();
      let thread = incomingId ? findThread(store, incomingId) : null;
      if (thread && thread.token !== incomingToken) thread = null;
      const first = !thread;
      if (!thread) {
        thread = {
          id: newThreadId(),
          token: newToken(),
          name,
          phone,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          unread: true,
          messages: [],
        };
        store.threads.unshift(thread);
      }
      if (name) thread.name = name;
      if (phone) thread.phone = phone;
      const userMessage = { id: newMessageId(), from: "user", text, at: new Date().toISOString() };
      const replies = buildAutoReplies({ text, faqs, chat, first }).map((reply) => ({
        id: newMessageId(),
        from: "bot",
        text: reply,
        at: new Date().toISOString(),
      }));
      thread.messages.push(userMessage, ...replies);
      thread.updatedAt = new Date().toISOString();
      thread.unread = true;
      await writeChatStore(store);
      return { thread, userMessage, replies, first, notifyEmail: notifyEmailFrom(chat) };
    });

    const notify = await sendChatNotify({
      to: result.notifyEmail,
      thread: result.thread,
      message: text,
    });

    await withChatLock(async () => {
      const store = await readChatStore();
      const thread = findThread(store, result.thread.id);
      if (!thread) return;
      thread.lastNotify = notify;
      await writeChatStore(store);
    });

    send(res, 200, {
      ok: true,
      id: result.thread.id,
      token: result.thread.token,
      replies: result.replies,
      thread: publicThread({ ...result.thread, lastNotify: notify }),
      notify: { ok: Boolean(notify.ok), via: notify.via },
    });
  } catch (error) {
    send(res, 500, { ok: false, error: error.message });
  }
}
