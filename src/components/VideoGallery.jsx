import { useState } from "react";
import { useCms } from "../lib/cms.js";

export default function VideoGallery({ compact = false }) {
  const { videos } = useCms();
  const [active, setActive] = useState(null);
  const items = compact ? (videos || []).slice(0, 4) : videos || [];

  return (
    <section className={`pad video-board${compact ? " is-compact" : ""}`} id="video-cong-trinh">
      <div className="video-head">
        <p className="video-kicker">Video công trình</p>
        <h2>Hình ảnh thi công thực tế</h2>
        <p>Các clip quay tại công trình xây dựng, sửa chữa và hoàn thiện nhà của Trung Nguyễn.</p>
      </div>
      <div className="video-grid">
        {items.map((item) => (
          <article key={item.src} className="video-card">
            {active === item.src ? (
              <video src={item.src} poster={item.poster} controls autoPlay playsInline />
            ) : (
              <button type="button" className="video-play" onClick={() => setActive(item.src)} aria-label={`Phát video ${item.title}`}>
                <img src={item.poster} alt={item.title} loading="lazy" />
                <span>Phát video</span>
              </button>
            )}
            <strong>{item.title}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
