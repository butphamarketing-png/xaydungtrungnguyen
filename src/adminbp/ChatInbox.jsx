import { useEffect, useMemo, useState } from "react";

function formatTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
}

export default function ChatInbox() {
  const [threads, setThreads] = useState([]);
  const [activeId, setActiveId] = useState("");
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const active = useMemo(() => threads.find((item) => item.id === activeId) || threads[0] || null, [threads, activeId]);
  const unread = threads.filter((item) => item.unread).length;

  async function load(keepId) {
    const res = await fetch("/api/adminbp/chats", { credentials: "include" });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || "Không tải được hộp thư chat");
    const rows = data.threads || [];
    setThreads(rows);
    const nextId = keepId || activeId || rows[0]?.id || "";
    if (nextId) setActiveId(nextId);
    return rows;
  }

  useEffect(() => {
    load().catch((error) => setMessage(error.message));
    const timer = window.setInterval(() => {
      load(activeId).catch(() => {});
    }, 4000);
    return () => window.clearInterval(timer);
  }, [activeId]);

  useEffect(() => {
    if (!active?.id || !active.unread) return;
    fetch("/api/adminbp/chats", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: active.id, action: "read" }),
    })
      .then(() => {
        setThreads((rows) => rows.map((item) => (item.id === active.id ? { ...item, unread: false } : item)));
      })
      .catch(() => {});
  }, [active?.id, active?.unread]);

  async function reply(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!active?.id || !text || busy) return;
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/adminbp/chats", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: active.id, action: "reply", text }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Không gửi được phản hồi");
      setDraft("");
      await load(active.id);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="adminbp-page-head">
        <h1>Chat khách hàng</h1>
        <p>
          Tin nhắn từ khung chat website. Có {unread} hội thoại chưa đọc. Thông báo gửi về{" "}
          <strong>butphamarketing@gmail.com</strong>.
        </p>
      </div>
      {message ? <p className="adminbp-chat-note">{message}</p> : null}
      <div className="adminbp-chat">
        <aside className="adminbp-chat-list">
          {threads.length ? (
            threads.map((thread) => (
              <button
                key={thread.id}
                type="button"
                className={`adminbp-chat-item${active?.id === thread.id ? " is-active" : ""}${thread.unread ? " is-unread" : ""}`}
                onClick={() => setActiveId(thread.id)}
              >
                <strong>{thread.name || "Khách website"}</strong>
                <small>
                  {thread.phone || "Chưa có SĐT"} · {formatTime(thread.updatedAt)}
                </small>
                <span>{thread.preview || "Chưa có tin nhắn"}</span>
              </button>
            ))
          ) : (
            <p>Chưa có tin nhắn chat.</p>
          )}
        </aside>
        <section className="adminbp-chat-thread">
          {active ? (
            <>
              <header>
                <div>
                  <strong>{active.name || "Khách website"}</strong>
                  <small>
                    {active.phone || "Chưa để lại số điện thoại"}
                    {active.lastNotify?.ok ? " · Đã báo Gmail" : active.lastNotify ? " · Chưa gửi được Gmail" : ""}
                  </small>
                </div>
              </header>
              <div className="adminbp-chat-messages">
                {(active.messages || []).map((item) => (
                  <p key={item.id} className={`adminbp-chat-bubble is-${item.from}`}>
                    <small>
                      {item.from === "user" ? "Khách" : item.from === "staff" ? "Bạn" : "Tự động"} · {formatTime(item.at)}
                    </small>
                    {item.text}
                  </p>
                ))}
              </div>
              <form className="adminbp-chat-form" onSubmit={reply}>
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Nhập phản hồi cho khách..."
                  aria-label="Phản hồi chat"
                />
                <button type="submit" disabled={busy}>
                  {busy ? "Đang gửi" : "Gửi"}
                </button>
              </form>
            </>
          ) : (
            <p>Chọn một hội thoại để xem và trả lời.</p>
          )}
        </section>
      </div>
    </>
  );
}
