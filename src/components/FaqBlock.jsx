import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SITE_FAQS, answerQuestion } from "../lib/faq.js";

export default function FaqBlock({ compact = false }) {
  const [open, setOpen] = useState(0);
  const [query, setQuery] = useState("");
  const [asked, setAsked] = useState("");
  const match = useMemo(() => (asked ? answerQuestion(asked) : null), [asked]);

  const submit = (event) => {
    event.preventDefault();
    const next = query.trim();
    if (!next) return;
    setAsked(next);
    const found = answerQuestion(next);
    if (found) {
      const idx = SITE_FAQS.findIndex((item) => item.q === found.q);
      if (idx >= 0) setOpen(idx);
    }
  };

  return (
    <section className={`pad faq-block${compact ? " is-compact" : ""}`} id="hoi-dap">
      <div className="faq-head">
        <p className="faq-kicker">Hỏi đáp</p>
        <h2>Câu hỏi thường gặp</h2>
        <p>Gõ câu hỏi về giá, khảo sát, khu vực thi công. Trung Nguyễn trả lời theo thông tin đang công bố trên website.</p>
      </div>

      <form className="faq-ask" onSubmit={submit}>
        <label className="sr-only" htmlFor="faq-query">
          Đặt câu hỏi
        </label>
        <input
          id="faq-query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ví dụ: xây nhà trọn gói giá bao nhiêu?"
        />
        <button className="btn pill" type="submit">
          Trả lời
        </button>
      </form>

      {asked ? (
        <div className="faq-answer" role="status">
          {match ? (
            <>
              <strong>{match.q}</strong>
              <p>{match.a}</p>
            </>
          ) : (
            <>
              <strong>Chưa có câu trả lời sẵn cho câu này</strong>
              <p>
                Gọi <a href="tel:0767135189">0767 135 189</a> hoặc{" "}
                <a href="https://zalo.me/0767135189" target="_blank" rel="noreferrer">
                  nhắn Zalo
                </a>{" "}
                để được tư vấn trực tiếp.
              </p>
            </>
          )}
        </div>
      ) : null}

      <div className="faq-list">
        {SITE_FAQS.map((item, index) => {
          const on = open === index;
          return (
            <article key={item.q} className={`faq-item${on ? " is-open" : ""}`}>
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : index)}>
                <span>{item.q}</span>
                <i aria-hidden="true">{on ? "–" : "+"}</i>
              </button>
              {on ? <p>{item.a}</p> : null}
            </article>
          );
        })}
      </div>

      {compact ? (
        <div className="faq-more">
          <Link className="btn pill with-arrow" to="/hoi-dap">
            Xem trang hỏi đáp
          </Link>
        </div>
      ) : null}
    </section>
  );
}
