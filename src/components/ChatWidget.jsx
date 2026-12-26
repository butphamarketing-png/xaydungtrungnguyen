import { useEffect, useRef, useState } from "react";
import { SITE_FAQS, answerQuestion } from "../lib/faq.js";
import { useCms } from "../lib/cms.js";

const QUICK = SITE_FAQS.slice(0, 4);

function botReply(text) {
  const hit = answerQuestion(text);
  if (hit) return hit.a;
  return "Mình chưa khớp được câu hỏi này với thông tin trên website. Bạn gọi 0767 135 189 – 0977 359 439 hoặc nhắn Zalo để được tư vấn trực tiếp.";
}

export default function ChatWidget() {
  const { site } = useCms();
  const tel = String(site.phone || "0767135189").replace(/\D/g, "");
  const zalo = site.zalo || `https://zalo.me/${tel}`;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Xin chào, mình là trợ lý Xây Dựng Trung Nguyễn. Bạn hỏi về giá xây nhà, khảo sát hoặc khu vực thi công nhé.",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  const send = (text) => {
    const next = String(text || "").trim();
    if (!next) return;
    setMessages((rows) => [...rows, { from: "user", text: next }, { from: "bot", text: botReply(next) }]);
    setDraft("");
  };

  return (
    <div className={`chat-widget${open ? " is-open" : ""}`}>
      {open ? (
        <section className="chat-panel" aria-label="Khung chat hỏi đáp">
          <header className="chat-head">
            <div>
              <strong>Hỏi Trung Nguyễn</strong>
              <span>Trả lời theo thông tin website</span>
            </div>
            <button type="button" aria-label="Đóng khung chat" onClick={() => setOpen(false)}>
              ×
            </button>
          </header>
          <div className="chat-body">
            {messages.map((item, index) => (
              <p key={`${item.from}-${index}`} className={`chat-bubble is-${item.from}`}>
                {item.text}
              </p>
            ))}
            <div className="chat-quick">
              {QUICK.map((item) => (
                <button key={item.q} type="button" onClick={() => send(item.q)}>
                  {item.q}
                </button>
              ))}
            </div>
            <div ref={endRef} />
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
            />
            <button type="submit">Gửi</button>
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
