export const REAL_PHOTOS = Array.from({ length: 36 }, (_, i) => `/cong-trinh/tn-${String(i + 1).padStart(2, "0")}.jpg`);
export const MAIN_PHOTOS = REAL_PHOTOS.slice(0, 10);

const KEEP = /^\/(cong-trinh\/tn-|home\/y-tuong-hoan-thien|logo|zalo|loader-|favicon|icon)|^\/[^?]*\.svg(\?|$)|^data:|^blob:/i;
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
  return hashPick(pool, `${path}|${src}`);
}

function fixImg(img) {
  const path = window.location.pathname;
  if (path.startsWith("/adminbp")) return;
  const src = img.getAttribute("src") || "";
  if (!src || KEEP.test(src)) return;
  const idx = [...document.querySelectorAll("img")].indexOf(img);
  img.removeAttribute("srcset");
  img.setAttribute("src", realPhoto(src, poolForPath(path), `${path}|${idx}`));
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
