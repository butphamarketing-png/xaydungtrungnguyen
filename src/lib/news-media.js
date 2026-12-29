import { REAL_PHOTOS } from "./realPhotos.js";

const HOME_NEWS = [
  { slug: "xay-nha-tron-goi-tphcm", image: "/cong-trinh/tn-144.jpg" },
  { slug: "thiet-ke-nha-tan-co-dien", image: "/cong-trinh/tn-73.jpg" },
  { slug: "thiet-ke-noi-that-nha-pho", image: "/cong-trinh/tn-41.jpg" },
];

function hashPick(pool, key) {
  const list = pool?.length ? pool : REAL_PHOTOS;
  let h = 0;
  for (const ch of String(key)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return list[h % list.length];
}

export function newsCover(item = {}) {
  return hashPick(REAL_PHOTOS, item.slug || item.title || "");
}

function keepNewsPhoto(src = "") {
  const url = String(src || "");
  if (!url) return false;
  if (url.startsWith("/cong-trinh/") || url.startsWith("/news/") || url.startsWith("/media/") || url.startsWith("/hero/")) return true;
  return /supabase\.co|r2\.dev|cloudflarestorage/i.test(url);
}

export function withNewsCovers(list = []) {
  return list.map((item, index) => ({
    ...item,
    image: keepNewsPhoto(item.image) ? item.image : REAL_PHOTOS[index % REAL_PHOTOS.length],
  }));
}

export function homeNewsCards(list = []) {
  const bySlug = new Map(list.map((p) => [p.slug, p]));
  const out = [];
  const usedImg = new Set();
  for (const row of HOME_NEWS) {
    const p = bySlug.get(row.slug);
    if (!p) continue;
    usedImg.add(row.image);
    out.push({ ...p, image: row.image });
  }
  for (const p of list) {
    if (out.length >= 3) break;
    if (out.some((x) => x.slug === p.slug)) continue;
    const image = p.image;
    if (usedImg.has(image)) continue;
    usedImg.add(image);
    out.push({ ...p, image });
  }
  return out.slice(0, 3);
}
