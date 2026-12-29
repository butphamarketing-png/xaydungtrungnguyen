import { FEATURED_PHOTOS, SITE_PHOTOS } from "./sitePhotos.js";

export const REAL_PHOTOS = SITE_PHOTOS.map((item) => item.src);
export const MAIN_PHOTOS = FEATURED_PHOTOS.map((item) => item.src);

const KEEP =
  /^\/(cong-trinh\/tn-|home\/|hero\/|news\/|services\/|interior\/|media\/|videos\/|logo|zalo|loader-|favicon|icon)|^\/[^?]*\.svg(\?|$)|^data:|^blob:|supabase\.co|r2\.dev|cloudflarestorage/i;
const LEGACY = /vietdungphat|weserv\.nl|\/studio\/\d+\.jpg|\/villas\//i;
const MAIN_PATHS = new Set(["/", "/gioi-thieu", "/dich-vu", "/bao-gia", "/lien-he"]);

function poolForPath(path = "") {
  return MAIN_PATHS.has(path) ? MAIN_PHOTOS : REAL_PHOTOS;
}

function hashPick(pool, key) {
  let h = 0;
  for (const ch of String(key)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}

export function realPhoto(src = "", pool = REAL_PHOTOS, path = "") {
  if (!src || KEEP.test(src)) return src;
  if (!LEGACY.test(src)) return src;
  return hashPick(pool, `${path}|${src}`);
}

function fixImg(img) {
  const path = window.location.pathname;
  if (path.startsWith("/adminbp")) return;
  const src = img.getAttribute("src") || "";
  if (!src || KEEP.test(src)) return;
  const idx = [...document.querySelectorAll("img")].indexOf(img);
  const next = realPhoto(src, poolForPath(path), `${path}|${idx}`);
  if (!next || next === src) return;
  img.removeAttribute("srcset");
  img.setAttribute("src", next);
}

export function installRealPhotoGuard() {
  if (typeof window === "undefined") return;

  document.querySelectorAll("img").forEach(fixImg);
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "attributes") {
        if (record.target.tagName === "IMG") fixImg(record.target);
        continue;
      }
      record.addedNodes.forEach((node) => {
        if (node.nodeType !== 1) return;
        if (node.tagName === "IMG") fixImg(node);
        else node.querySelectorAll?.("img").forEach(fixImg);
      });
    }
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });
}
