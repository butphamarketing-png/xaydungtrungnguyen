import { Link } from "react-router-dom";
import { useCms } from "../lib/cms.js";
import SmartImg from "./SmartImg.jsx";

export default function PriceBoard() {
  const { pricePacks, priceBoard } = useCms();
  return (
    <section className="pad price-board" id="bao-gia">
      <div className="price-head">
        <p className="price-kicker">{priceBoard.kicker}</p>
        <h2>
          {priceBoard.title}
        </h2>
        <p className="price-lead">{priceBoard.lead}</p>
      </div>

      <div className="price-cards">
        {pricePacks.map((p) => (
          <article key={p.title} className={`price-card${p.featured ? " featured" : ""}`}>
            {p.badge ? <span className="price-badge">{p.badge}</span> : null}
            <div className="price-photo">
              <SmartImg src={p.image} alt={p.featured ? p.title : p.tag} />
            </div>
            <div className="price-caption">
              <strong>{p.featured ? p.title : p.tag}</strong>
              <span>{p.featured ? p.lead : p.title}</span>
            </div>
            <p className="price-num">{p.price}</p>
            <ul>
              {p.points.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className="btn pill with-arrow price-cta" to="/lien-he">
              {priceBoard.cta || "Đăng ký tư vấn ngay"}
            </Link>
          </article>
        ))}
      </div>

      <p className="price-note">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 11v6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="12" cy="8" r="0.9" fill="currentColor" />
        </svg>
        <span>
          <strong>Lưu ý:</strong> {priceBoard.note}
        </span>
      </p>
    </section>
  );
}
