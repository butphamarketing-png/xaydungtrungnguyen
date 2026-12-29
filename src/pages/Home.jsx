import { Link } from "react-router-dom";
import { useCms } from "../lib/cms.js";
import ProjectShowcase from "../components/ProjectShowcase.jsx";
import { homeNewsCards } from "../lib/news-media.js";
import PriceBoard from "../components/PriceBoard.jsx";
import BuildCalc from "../components/BuildCalc.jsx";
import ConsultBlock from "../components/ConsultBlock.jsx";
import StatsBar from "../components/StatsBar.jsx";
import SmartImg from "../components/SmartImg.jsx";
import HeroVideo from "../components/HeroVideo.jsx";
import FaqBlock from "../components/FaqBlock.jsx";
import VideoGallery from "../components/VideoGallery.jsx";

const ABOUT_ICONS = [
  <svg key="home" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.7" d="M4 18V10l8-5 8 5v8H4Z" /><path fill="none" stroke="currentColor" strokeWidth="1.7" d="M9 18v-4h6v4" /></svg>,
  <svg key="layers" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.7" d="m12 4 8 4-8 4-8-4 8-4Zm-8 8 8 4 8-4M4 16l8 4 8-4" /></svg>,
  <svg key="shield" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.7" d="M12 3.2 19 6v5.2c0 4.2-2.8 7.2-7 8.8-4.2-1.6-7-4.6-7-8.8V6l7-2.8Z" /></svg>,
];

export default function Home() {
  const cms = useCms();
  const { news, home } = cms;
  const shareNews = homeNewsCards(news);
  const aboutImages = home.aboutImages || [];
  return (
    <>
      <HeroVideo />
      <StatsBar />

      <section className="pad about-block" id="ve-chung-toi">
        <div className="about-copy">
          <p className="about-kicker">{home.aboutKicker}</p>
          <h2>{home.aboutTitle}</h2>
          <span className="about-rule" aria-hidden="true" />
          <p>{home.aboutLead}</p>
          <ul className="about-points">
            {(home.aboutPoints || []).map((point, index) => (
              <li key={point}>
                {ABOUT_ICONS[index] || ABOUT_ICONS[0]}
                {point}
              </li>
            ))}
          </ul>
          <Link className="btn pill with-arrow" to="/gioi-thieu">
            {home.aboutCta || "Xem chi tiết"}
          </Link>
        </div>
        <div className="about-photos">
          {aboutImages[0] ? <SmartImg className="wide" src={aboutImages[0]} alt={home.aboutTitle} /> : null}
          <div className="pair">
            {aboutImages[1] ? <SmartImg src={aboutImages[1]} alt={home.aboutTitle} /> : null}
            {aboutImages[2] ? <SmartImg src={aboutImages[2]} alt={home.aboutTitle} /> : null}
          </div>
        </div>
      </section>

      <section className="pad services-block">
        <div className="services-head">
          <p className="services-kicker">{home.servicesKicker}</p>
          <h2>{home.servicesTitle}</h2>
          <p className="services-lead">{home.servicesLead}</p>
        </div>
        <div className="service-cards">
          {(home.serviceCards || []).map((s) => (
            <article key={s.title} className="service-card home-service">
              <SmartImg src={s.image} alt={s.title} />
              <div className="service-card-body">
                <strong>{s.title}</strong>
                <p>{s.desc}</p>
                <Link className="service-more" to={s.href || "/dich-vu"}>
                  {home.servicesCta || "Xem chi tiết"}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PriceBoard />
      <ProjectShowcase />
      <VideoGallery compact />

      <BuildCalc />

      <ConsultBlock />

      <FaqBlock compact />

      <section className="pad journal">
        <div className="journal-head">
          <p className="journal-kicker">{home.newsKicker}</p>
          <h2>
            {String(home.newsTitle || "Góc chia sẻ").includes(" ") ? (
              <>
                {String(home.newsTitle).split(" ")[0]} <span>{String(home.newsTitle).split(" ").slice(1).join(" ")}</span>
              </>
            ) : (
              home.newsTitle
            )}
          </h2>
          <p>{home.newsLead}</p>
        </div>
        <div className="journal-cards">
          {shareNews.map((p) => (
            <Link key={p.slug} to={`/${p.slug}`} className="journal-card">
              <div className="journal-media">
                <SmartImg src={p.image} alt={p.title} />
                {p.date ? (
                  <time>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 6h14v14H5zM5 10h14M9 4v4M15 4v4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    {p.date}
                  </time>
                ) : null}
              </div>
              <div className="journal-body">
                <h3>{p.title}</h3>
                <span className="journal-more">Xem chi tiết</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="journal-all">
          <Link className="btn pill with-arrow" to="/tin-tuc">
            {home.newsCta || "Tất cả bài viết"}
          </Link>
        </div>
      </section>
    </>
  );
}
