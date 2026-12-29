import { isAdmin } from "../../lib/api/auth.js";
import { methodNotAllowed, readJson, send } from "../../lib/api/http.js";
import {
  adminThread,
  findThread,
  newMessageId,
  readChatStore,
  withChatLock,
  writeChatStore,
} from "../../lib/api/chat-store.js";

function queryOf(req) {
  if (req.query && typeof req.query === "object") return req.query;
  const url = new URL(req.url || "/", "http://localhost");
  return Object.fromEntries(url.searchParams.entries());
}

function cleanText(value, max = 1000) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export default async function handler(req, res) {
  if (!isAdmin(req)) return send(res, 401, { ok: false, error: "Unauthorized" });

  if (req.method === "GET") {
    try {
      const query = queryOf(req);
      const store = await readChatStore();
      const threads = (store.threads || [])
        .slice()
        .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))
        .map(adminThread);
      const unread = threads.filter((item) => item.unread).length;
      if (query.id) {
        const thread = threads.find((item) => item.id === query.id);
        if (!thread) return send(res, 404, { ok: false, error: "Không tìm thấy hội thoại" });
        return send(res, 200, { ok: true, thread, unread });
      }
      return send(res, 200, { ok: true, threads, unread });
    } catch (error) {
      return send(res, 500, { ok: false, error: error.message });
    }
  }

  if (req.method !== "POST") return methodNotAllowed(res, "GET, POST");

  try {
    const body = await readJson(req);
    const id = cleanText(body.id, 80);
    if (!id) return send(res, 400, { ok: false, error: "Thiếu mã hội thoại" });
    const action = cleanText(body.action, 20) || "reply";

    const thread = await withChatLock(async () => {
      const store = await readChatStore();
      const current = findThread(store, id);
      if (!current) return null;
      if (action === "read") {
        current.unread = false;
      } else if (action === "reply") {
        const text = cleanText(body.text);
        if (!text) throw new Error("Tin nhắn trống");
        current.messages.push({
          id: newMessageId(),
          from: "staff",
          text,
          at: new Date().toISOString(),
        });
        current.unread = false;
        current.updatedAt = new Date().toISOString();
      } else {
        throw new Error("Thao tác không hợp lệ");
      }
      await writeChatStore(store);
      return current;
    });

    if (!thread) return send(res, 404, { ok: false, error: "Không tìm thấy hội thoại" });
    send(res, 200, { ok: true, thread: adminThread(thread) });
  } catch (error) {
    const status = error.message === "Tin nhắn trống" || error.message === "Thao tác không hợp lệ" ? 400 : 500;
    send(res, status, { ok: false, error: error.message });
  }
}
