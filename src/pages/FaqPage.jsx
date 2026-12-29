import { Link } from "react-router-dom";
import { useCms } from "../lib/cms.js";
import PageHero from "../components/PageHero.jsx";
import FaqBlock from "../components/FaqBlock.jsx";
import BookingCta from "../components/BookingCta.jsx";

export default function FaqPage() {
  const { pages } = useCms();
  const page = pages.faq || {};
  return (
    <article className="page">
      <PageHero
        kicker={
          <>
            <Link to="/">Trang chủ</Link> / {page.kicker || "Hỏi đáp"}
          </>
        }
        title={page.title || "Hỏi đáp xây nhà"}
      >
        <p>{page.lead}</p>
      </PageHero>
      <FaqBlock />
      <BookingCta />
    </article>
  );
}
