import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { answerQuestion } from "../lib/faq.js";
import { sitePhones, useCms } from "../lib/cms.js";

export default function FaqBlock({ compact = false }) {
  const { faqs, faqBlock, site } = useCms();
  const items = faqs || [];
  const phones = sitePhones(site);
  const [open, setOpen] = useState(0);
  const [query, setQuery] = useState("");
  const [asked, setAsked] = useState("");
  const match = useMemo(() => (asked ? answerQuestion(asked, items) : null), [asked, items]);

  const submit = (event) => {
    event.preventDefault();
    const next = query.trim();
    if (!next) return;
    setAsked(next);
    const found = answerQuestion(next, items);
    if (found) {
      const idx = items.findIndex((item) => item.q === found.q);
      if (idx >= 0) setOpen(idx);
    }
  };

  return (
    <section className={`pad faq-block${compact ? " is-compact" : ""}`} id="hoi-dap">
      <div className="faq-head">
        <p className="faq-kicker">{faqBlock.kicker}</p>
        <h2>{faqBlock.title}</h2>
        <p>{faqBlock.lead}</p>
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
                Gọi <a href={`tel:${phones.tel}`}>{phones.phone}</a>
                {site.zalo ? (
                  <>
                    {" "}
                    hoặc{" "}
                    <a href={site.zalo} target="_blank" rel="noreferrer">
                      nhắn Zalo
                    </a>
                  </>
                ) : null}{" "}
                để được tư vấn trực tiếp.
              </p>
            </>
          )}
        </div>
      ) : null}

      <div className="faq-list">
        {items.map((item, index) => {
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
