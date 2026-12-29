import { useEffect, useRef, useState } from "react";
import { useCms } from "../lib/cms.js";

const UNLOCK_EVENTS = ["pointerdown", "pointerup", "touchend", "click", "keydown"];

export default function HeroVideo() {
  const { home } = useCms();
  const src = home.video || "/hero/gioi-thieu.mp4";
  const videoRef = useRef(null);
  const bgRef = useRef(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const unlock = () => {
      video.muted = false;
      video
        .play()
        .then(() => {
          setMuted(false);
          UNLOCK_EVENTS.forEach((evt) => window.removeEventListener(evt, unlock));
        })
        .catch(() => {
          video.muted = true;
          video.play().catch(() => {});
        });
    };

    video.muted = true;
    video.setAttribute("muted", "");
    video.play().catch(() => {});

    const start = () => {
      video.currentTime = 0;
      video.muted = false;
      video.play().catch(() => {
        // Browsers block autoplay with sound until the visitor interacts with the page.
        video.muted = true;
        setMuted(true);
        video.play().catch(() => {});
        UNLOCK_EVENTS.forEach((evt) => window.addEventListener(evt, unlock, { passive: true }));
      });
    };

    const bg = bgRef.current;
    const syncBg = () => {
      if (!bg) return;
      if (Math.abs(bg.currentTime - video.currentTime) > 0.3) bg.currentTime = video.currentTime;
      if (video.paused) bg.pause();
      else bg.play().catch(() => {});
    };
    video.addEventListener("play", syncBg);
    video.addEventListener("pause", syncBg);
    video.addEventListener("seeked", syncBg);
    video.addEventListener("timeupdate", syncBg);

    if (window.__loaderDone || !document.getElementById("page-loader")) start();
    else window.addEventListener("page-loader-done", start, { once: true });

    return () => {
      video.removeEventListener("play", syncBg);
      video.removeEventListener("pause", syncBg);
      video.removeEventListener("seeked", syncBg);
      video.removeEventListener("timeupdate", syncBg);
      window.removeEventListener("page-loader-done", start);
      UNLOCK_EVENTS.forEach((evt) => window.removeEventListener(evt, unlock));
    };
  }, [src]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (video.paused) video.play().catch(() => {});
  };

  return (
    <section className="hero hero--video" aria-label="Video giới thiệu Xây Dựng Trung Nguyễn">
      <h1 className="sr-only">{[home.title1, home.title2].filter(Boolean).join(", ") || "Xây nhà trọn gói, sửa chữa và cải tạo"}</h1>
      <video
        key={`bg-${src}`}
        ref={bgRef}
        className="hero-video-bg"
        src={src}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />
      <video
        key={`main-${src}`}
        ref={videoRef}
        className="hero-video"
        src={src}
        poster={home.poster || undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <button
        className={`hero-sound${muted ? " is-muted" : ""}`}
        type="button"
        aria-label={muted ? "Bật tiếng" : "Tắt tiếng"}
        onClick={(e) => {
          e.stopPropagation();
          toggleSound();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >
        {muted ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M17 9l5 6M22 9l-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
        )}
      </button>
    </section>
  );
}
