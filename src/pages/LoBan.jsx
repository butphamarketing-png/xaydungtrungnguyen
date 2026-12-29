import { useCms } from "../lib/cms.js";
import PageHero from "../components/PageHero.jsx";
import BookingCta from "../components/BookingCta.jsx";
import LoBanRuler from "../components/LoBanRuler.jsx";

export default function LoBan() {
  const { pages, lobanGuide } = useCms();
  const page = pages.loban;
  const guide = lobanGuide || {};
  return (
    <article className="page loban-page">
      <PageHero kicker={page.kicker} title={page.title}>
        <p>{page.lead}</p>
      </PageHero>
      <div className="page-body">
        <LoBanRuler />
        <div className="loban-guide">
          <p className="kicker lined">{guide.kicker}</p>
          <h2>{guide.title}</h2>
          <p>{guide.lead}</p>
          <ul>
            {(guide.items || []).map((item) => {
              const [head, ...rest] = String(item).split(":");
              return (
                <li key={item}>
                  {rest.length ? (
                    <>
                      <strong>{head}:</strong>
                      {rest.join(":")}
                    </>
                  ) : (
                    item
                  )}
                </li>
              );
            })}
          </ul>
          <p>{guide.note}</p>
        </div>
      </div>
      <BookingCta />
    </article>
  );
}
