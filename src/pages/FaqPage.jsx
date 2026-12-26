import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import FaqBlock from "../components/FaqBlock.jsx";
import BookingCta from "../components/BookingCta.jsx";

export default function FaqPage() {
  return (
    <article className="page">
      <PageHero
        kicker={
          <>
            <Link to="/">Trang chủ</Link> / Hỏi đáp
          </>
        }
        title="Hỏi đáp xây nhà"
      >
        <p>Giải đáp nhanh về giá xây nhà, khảo sát, khu vực thi công và cách liên hệ Xây Dựng Trung Nguyễn.</p>
      </PageHero>
      <FaqBlock />
      <BookingCta />
    </article>
  );
}
