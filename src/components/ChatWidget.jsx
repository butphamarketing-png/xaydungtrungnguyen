import { useEffect, useRef, useState } from "react";
import { answerQuestion } from "../lib/faq.js";
import { useCms } from "../lib/cms.js";

const SESSION = "tn-chat-session";

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION);
    const data = raw ? JSON.parse(raw) : null;
    if (data?.id && data?.token) return data;
  } catch {
    /* ignore */
  }
  return null;
}

function writeSession(session) {
  localStorage.setItem(SESSION, JSON.stringify(session));
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function ChatWidget() {
  const { site, faqs, chat } = useCms();
  const items = faqs || [];
  const quick = items.slice(0, 4);
  const tel = String(site.phone || "0767135189").replace(/\D/g, "");
  const zalo = site.zalo || `https://zalo.me/${tel}`;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([{ from: "bot", text: chat.greeting }]);
  const sessionRef = useRef(readSession());
  const seenRef = useRef(new Set());
  const endRef = useRef(null);

  useEffect(() => {
    setMessages((rows) => {
      if (rows.length === 1 && rows[0].from === "bot" && !rows[0].id) {
        return [{ from: "bot", text: chat.greeting }];
      }
      return rows;
    });
  }, [chat.greeting]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  useEffect(() => {
    const session = sessionRef.current;
    if (!session) return;
    fetch(`/api/chat?id=${encodeURIComponent(session.id)}&token=${encodeURIComponent(session.token)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data?.ok || !data.thread) return;
        if (data.thread.name) setName(data.thread.name);
        if (data.thread.phone) setPhone(data.thread.phone);
        setMessages([{ from: "bot", text: chat.greeting }, ...data.thread.messages]);
        seenRef.current = new Set(data.thread.messages.map((item) => item.id));
      })
      .catch(() => {});
  }, [chat.greeting]);

  useEffect(() => {
    if (!open) return undefined;
    const timer = window.setInterval(() => {
      const session = sessionRef.current;
      if (!session) return;
      fetch(`/api/chat?id=${encodeURIComponent(session.id)}&token=${encodeURIComponent(session.token)}`)
        .then((res) => res.json())
        .then((data) => {
          if (!data?.ok || !data.thread) return;
          const incoming = (data.thread.messages || []).filter(
            (item) => item.from === "staff" && item.id && !seenRef.current.has(item.id),
          );
          if (!incoming.length) return;
          incoming.forEach((item) => seenRef.current.add(item.id));
          setMessages((rows) => [...rows, ...incoming]);
        })
        .catch(() => {});
    }, 2500);
    return () => window.clearInterval(timer);
  }, [open]);

  function localReplies(text, first) {
    const hit = answerQuestion(text, items);
    const ack = first
      ? "Cảm ơn bạn đã nhắn tin cho Xây Dựng Trung Nguyễn. Mình đã ghi nhận nội dung."
      : "Đã nhận thêm tin nhắn của bạn.";
    const answer = hit?.a || chat.fallback;
    const follow =
      "Nhân viên sẽ phản hồi ngay trên khung chat này. Nếu cần gấp, gọi 0767 135 189 – 0767 418 144 hoặc nhắn Zalo.";
    return first ? [ack, answer, follow] : [ack, answer];
  }

  async function pushReplies(replies) {
    for (const reply of replies) {
      await sleep(450);
      if (reply.id) seenRef.current.add(reply.id);
      setMessages((rows) => [...rows, typeof reply === "string" ? { from: "bot", text: reply } : reply]);
    }
  }

  const send = async (text) => {
    const next = String(text || "").trim();
    if (!next || busy) return;
    const first = !sessionRef.current;
    setBusy(true);
    setDraft("");
    setMessages((rows) => [...rows, { from: "user", text: next }]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: next,
          name,
          phone,
          id: sessionRef.current?.id,
          token: sessionRef.current?.token,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Không gửi được tin nhắn");
      sessionRef.current = { id: data.id, token: data.token };
      writeSession(sessionRef.current);
      await pushReplies(data.replies || []);
    } catch {
      await pushReplies(localReplies(next, first));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`chat-widget${open ? " is-open" : ""}`}>
      {open ? (
        <section className="chat-panel" aria-label="Khung chat hỏi đáp">
          <header className="chat-head">
            <div>
              <strong>{chat.title}</strong>
              <span>{chat.subtitle}</span>
            </div>
            <button type="button" aria-label="Đóng khung chat" onClick={() => setOpen(false)}>
              ×
            </button>
          </header>
          <div className="chat-body">
            {messages.map((item, index) => (
              <p key={item.id || `${item.from}-${index}`} className={`chat-bubble is-${item.from === "staff" ? "staff" : item.from}`}>
                {item.from === "staff" ? <small>Nhân viên</small> : null}
                {item.text}
              </p>
            ))}
            <div className="chat-quick">
              {quick.map((item) => (
                <button key={item.q} type="button" onClick={() => send(item.q)} disabled={busy}>
                  {item.q}
                </button>
              ))}
            </div>
            <div ref={endRef} />
          </div>
          <div className="chat-meta">
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Họ tên" aria-label="Họ tên" />
            <input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Số điện thoại" aria-label="Số điện thoại" />
          </div>
          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              send(draft);
            }}
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Nhập câu hỏi..."
              aria-label="Nhập câu hỏi"
              disabled={busy}
            />
            <button type="submit" disabled={busy}>
              {busy ? "..." : "Gửi"}
            </button>
          </form>
          <div className="chat-foot">
            <a href={`tel:${tel}`}>Gọi {site.phone || "0767 135 189"}</a>
            <a href={zalo} target="_blank" rel="noreferrer">
              Chat Zalo
            </a>
          </div>
        </section>
      ) : null}
      <button className="chat-toggle" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? "Đóng chat" : "Hỏi đáp"}
      </button>
    </div>
  );
}
