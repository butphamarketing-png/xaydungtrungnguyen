import { useSyncExternalStore } from "react";
import data from "../data/content.json";
import keywordNews from "../data/keyword-news.json";
import { studio as defaultStudio, withHouseCovers, withProductCovers } from "./studio.js";
import { withNewsCovers } from "./news-media.js";
import {
  coreServices as defaultCoreServices,
  lists as defaultLists,
  pricePacks as defaultPricePacks,
  reviews as defaultReviews,
  site as defaultSite,
  withServicePhotos,
  withPricePhotos,
} from "./content.js";
import {
  defaultCalc,
  defaultChat,
  defaultConsult,
  defaultFaqBlock,
  defaultFaqs,
  defaultKeywordPage,
  defaultLobanGuide,
  defaultNav,
  defaultPriceBoard,
  defaultAlbum,
  defaultShowcase,
} from "./cms-defaults.js";
import { SITE_VIDEOS as defaultVideos } from "./sitePhotos.js";

const STORAGE = "tn-cms-v1";
const AUTH = "tn-adminbp-auth";
const ACCOUNT = "tn-adminbp-account";

const KINDS = ["projects", "products", "services", "news", "extras"];

export const defaultAccount = { email: "admin@xaydungcaitaotrungnguyen.com", password: "xaydungcaitaotrungnguyen.com" };

export const defaultHome = {
  kicker: "Uy tín – Chất lượng – Tận tâm",
  title1: "Xây nhà trọn gói",
  title2: "Sửa chữa và cải tạo",
  cta1: "Đặt lịch khảo sát",
  cta2: "Xem mẫu nhà",
  video: "/hero/gioi-thieu.mp4",
  poster: "/hero-poster.jpg",
  servicesKicker: "Dịch vụ của chúng tôi",
  servicesTitle: "Giải pháp xây dựng toàn diện",
  servicesLead: "Cung cấp các dịch vụ thiết kế, thi công và sửa chữa nhà ở với chất lượng, tiến độ và chi phí tối ưu.",
  servicesCta: "Xem chi tiết",
  serviceCards: [
    {
      title: "Thiết kế kiến trúc",
      desc: "Tư vấn, thiết kế kiến trúc và công năng phù hợp với nhu cầu và ngân sách.",
      image: "/cong-trinh/tn-49.jpg",
      href: "/dich-vu",
    },
    {
      title: "Thi công xây dựng",
      desc: "Thi công xây nhà phần thô, hoàn thiện và trọn gói, đảm bảo chất lượng và tiến độ.",
      image: "/cong-trinh/tn-137.jpg",
      href: "/xay-dung-nha-tron-goi-tai-ho-chi-minh",
    },
    {
      title: "Sửa chữa – Cải tạo nhà",
      desc: "Nâng cấp, sửa chữa và cải tạo không gian sống tiện nghi, thẩm mỹ và bền vững.",
      image: "/cong-trinh/tn-175.jpg",
      href: "/bao-gia-sua-chu-nha-tron-goi-2025",
    },
  ],
  projectsKicker: "Công trình tiêu biểu",
  projectsTitle: "Các công trình đã thi công",
  projectsLead: "Những dự án thực tế khẳng định năng lực và uy tín của Trung Nguyễn",
  productsKicker: "Sản phẩm",
  productsTitle: "Nội thất và combo từ xưởng",
  aboutKicker: "Về chúng tôi",
  aboutTitle: "Xây Dựng Trung Nguyễn",
  aboutLead:
    "Trung Nguyễn là đơn vị chuyên thiết kế, thi công xây dựng và sửa chữa nhà ở dân dụng tại TP.HCM và khu vực lân cận. Với đội ngũ kỹ sư, kiến trúc sư giàu kinh nghiệm, chúng tôi mang đến những công trình bền vững, thẩm mỹ và tối ưu chi phí cho khách hàng.",
  aboutPoints: [
    "Thi công đúng tiến độ, đúng cam kết",
    "Vật liệu chất lượng, nguồn gốc rõ ràng",
    "Bảo hành công trình, đồng hành lâu dài",
  ],
  aboutCta: "Xem chi tiết",
  aboutImages: ["/cong-trinh/tn-73.jpg", "/cong-trinh/tn-39.jpg", "/cong-trinh/tn-10.jpg"],
  newsKicker: "Tin tức",
  newsTitle: "Góc chia sẻ",
  newsLead: "Cập nhật kinh nghiệm xây nhà, thiết kế, thi công và các giải pháp cải tạo không gian sống.",
  newsCta: "Tất cả bài viết",
  reviewsKicker: "Đánh giá",
  reviewsTitle: "Khách hàng nói gì về chúng tôi",
  bookingImage: "/cong-trinh/tn-144.jpg",
  bookingKicker: "Đặt lịch hẹn",
  bookingTitle: "Tư vấn giải pháp\nnhà ở lý tưởng",
  bookingLead:
    "Đội ngũ kiến trúc sư của Xây Dựng Trung Nguyễn sẵn sàng lắng nghe và đồng hành cùng bạn từ ý tưởng đến hiện thực.",
  bookingPoints: ["Tư vấn tận tâm", "Giải pháp tối ưu", "Đồng hành dài lâu"],
  footerBlurb: "Xây nhà trọn gói, sửa chữa và cải tạo nhà tại TP.HCM. Uy tín – Chất lượng – Tận tâm.",
};

export const defaultStats = [
  { value: "Uy tín", label: "Làm đúng cam kết" },
  { value: "Chất lượng", label: "Vật tư rõ ràng" },
  { value: "Tận tâm", label: "Khảo sát tại nhà" },
  { value: "Trọn gói", label: "Bàn giao chìa khóa" },
];

export const defaultPages = {
  about: {
    kicker: "Giới thiệu",
    title: "Xây dựng và cải tạo\nnhà trọn gói",
    lead: "Công ty TNHH Xây Dựng và Điện Lạnh Trung Nguyễn — 27/5 An Bình, phường Dĩ An, TP.HCM. Uy tín – Chất lượng – Tận tâm.",
    image: "/cong-trinh/tn-73.jpg",
  },
  services: {
    kicker: "Dịch vụ",
    title: "Năm nhóm dịch vụ chính",
    lead: "Xây nhà trọn gói, sửa chữa nhà, cải tạo – nâng cấp, thi công nhà phố biệt thự, và hoàn thiện công trình dân dụng.",
  },
  pricing: {
    kicker: "Báo giá",
    title: "Bảng báo giá và tính giá xây dựng",
    lead: "Đơn giá theo m² xây dựng, dùng để tham khảo nhanh. Để có báo giá chính xác, đội ngũ sẽ khảo sát hiện trạng và gửi bảng chi tiết.",
  },
  contact: {
    kicker: "Liên hệ",
    title: "Đặt lịch hẹn tư vấn",
    lead: "Gửi yêu cầu bên dưới hoặc gọi 0767 135 189 – 0767 418 144. Văn phòng: 27/5 An Bình, phường Dĩ An, TP.HCM.",
  },
  loban: {
    kicker: "Phong thủy",
    title: "Thước Lỗ Ban online",
    lead: "Tra kích thước tốt — xấu theo ba loại thước phổ biến: 52.2cm cho khoảng thông thủy, 42.9cm cho khối xây dựng và 38.8cm cho đồ nội thất, bàn thờ. Kết quả mang tính tham khảo phong thủy dân gian.",
  },
  faq: {
    kicker: "Hỏi đáp",
    title: "Hỏi đáp xây nhà",
    lead: "Giải đáp nhanh về giá xây nhà, khảo sát, khu vực thi công và cách liên hệ Xây Dựng Trung Nguyễn.",
  },
  keywords: { ...defaultKeywordPage },
};

const emptyOverlay = () => ({
  site: {},
  home: {},
  stats: null,
  pages: {},
  listsMeta: {},
  coreServices: null,
  reviews: null,
  pricePacks: null,
  studio: null,
  nav: null,
  faqs: null,
  showcase: null,
  priceBoard: {},
  consult: {},
  calc: {},
  chat: {},
  faqBlock: {},
  lobanGuide: {},
  videos: null,
  posts: { overrides: {}, deleted: [], added: { projects: [], products: [], services: [], news: [], extras: [] } },
  bookings: [],
  media: [],
});

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

let overlay = typeof localStorage !== "undefined" ? { ...emptyOverlay(), ...readJson(STORAGE, {}) } : emptyOverlay();
const listeners = new Set();
let snapshot = null;

function emit() {
  snapshot = null;
  listeners.forEach((fn) => fn());
}

function isAuthedLocal() {
  try {
    return sessionStorage.getItem(AUTH) === "1";
  } catch {
    return false;
  }
}

function persistLocal() {
  try {
    localStorage.setItem(STORAGE, JSON.stringify(overlay));
  } catch (err) {
    console.warn("CMS cache local thất bại", err);
  }
}

function persist() {
  persistLocal();
  queueRemoteSave();
}

let saveTimer = 0;
async function persistRemote() {
  const res = await fetch("/api/adminbp/cms", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(overlay),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.ok === false) {
    throw new Error(data.error || `CMS save HTTP ${res.status}`);
  }
}

function queueRemoteSave() {
  if (typeof fetch === "undefined" || !isAuthedLocal()) return;
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    persistRemote().catch((err) => {
      console.warn("CMS save remote thất bại", err);
    });
  }, 400);
}

export async function flushCms() {
  if (typeof fetch === "undefined" || !isAuthedLocal()) return;
  clearTimeout(saveTimer);
  await persistRemote();
}

export async function hydrateCms() {
  try {
    const res = await fetch(`/api/cms?t=${Date.now()}`, { credentials: "include", cache: "no-store" });
    const data = await res.json();
    if (res.ok && data.ok && data.data && typeof data.data === "object" && Object.keys(data.data).length) {
      overlay = { ...emptyOverlay(), ...data.data };
      overlay.bookings = (overlay.bookings || []).filter((b) => b && (b.name || b.phone));
      persistLocal();
      snapshot = null;
      emit();
    }
  } catch {
    /* keep local cache */
  }
}

if (typeof window !== "undefined") {
  hydrateCms();
  const refreshPublic = () => {
    if (document.visibilityState === "visible" && !isAuthedLocal()) hydrateCms();
  };
  window.addEventListener("focus", refreshPublic);
  document.addEventListener("visibilitychange", refreshPublic);
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE || !event.newValue) return;
    try {
      overlay = { ...emptyOverlay(), ...JSON.parse(event.newValue) };
      overlay.bookings = (overlay.bookings || []).filter((b) => b && (b.name || b.phone));
      snapshot = null;
      emit();
    } catch {
      /* ignore broken cache */
    }
  });
}

function isLegacyShowcase(list) {
  if (!list?.length) return true;
  return list.every((item) => {
    const match = String(item?.src || "").match(/\/cong-trinh\/tn-(\d+)\.jpg$/);
    return match && Number(match[1]) <= 36;
  });
}

function mergePosts(kind) {
  const posts = overlay.posts || emptyOverlay().posts;
  const deleted = new Set(posts.deleted || []);
  const overrides = posts.overrides || {};
  const added = posts.added?.[kind] || [];
  const addedSlugs = new Set(added.map((p) => p.slug));
  const base = (data[kind] || [])
    .filter((p) => !deleted.has(p.slug) && !addedSlugs.has(p.slug))
    .map((p) => (overrides[p.slug] ? { ...p, ...overrides[p.slug] } : p));
  const extras = added
    .filter((p) => !deleted.has(p.slug))
    .map((p) => (overrides[p.slug] ? { ...p, ...overrides[p.slug] } : p));
  const generated =
    kind === "news"
      ? (keywordNews || [])
          .filter((p) => p?.slug && !deleted.has(p.slug) && !addedSlugs.has(p.slug) && !base.some((b) => b.slug === p.slug))
          .map((p) => (overrides[p.slug] ? { ...p, ...overrides[p.slug] } : p))
      : [];
  return [...extras, ...generated, ...base];
}

export function getAccount() {
  return { ...defaultAccount, ...readJson(ACCOUNT, {}) };
}

export function setAccount(next) {
  localStorage.setItem(ACCOUNT, JSON.stringify({ ...getAccount(), ...next }));
}

export function isAuthed() {
  return sessionStorage.getItem(AUTH) === "1";
}

export async function login(email, password) {
  try {
    const res = await fetch("/api/adminbp/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) return false;
    sessionStorage.setItem(AUTH, "1");
    await hydrateCms();
    return true;
  } catch {
    return false;
  }
}

export async function checkAuth() {
  try {
    const res = await fetch("/api/adminbp/me", { credentials: "include" });
    const data = await res.json().catch(() => ({}));
    const ok = Boolean(res.ok && data.ok);
    if (ok) sessionStorage.setItem(AUTH, "1");
    else sessionStorage.removeItem(AUTH);
    return ok;
  } catch {
    return sessionStorage.getItem(AUTH) === "1";
  }
}

export async function logoutRemote() {
  try {
    await fetch("/api/adminbp/logout", { method: "POST", credentials: "include" });
  } catch {
    /* ignore */
  }
  sessionStorage.removeItem(AUTH);
}

export function getCms() {
  if (snapshot) return snapshot;
  const site = { ...defaultSite, ...(overlay.site || {}) };
  const swapOldPhone = (value) =>
    String(value || "")
      .replace(/0977\s*359\s*439/g, "0767 418 144")
      .replace(/0977359439/g, "0767418144");
  site.phone2 = swapOldPhone(site.phone2) || defaultSite.phone2;
  site.hotline = swapOldPhone(site.hotline) || defaultSite.hotline;
  site.aboutHtml = swapOldPhone(site.aboutHtml);
  const deadPdf = !site.profilePdf || /\/upload\/files\/ho-so-nang-luc/i.test(String(site.profilePdf));
  if (deadPdf) site.profilePdf = "";
  const logo = String(site.logo || "");
  if (!logo || /upload\/hinhanh\/logo/i.test(logo) || /logo-3495/i.test(logo)) site.logo = "/logo.png";
  const aboutImage = String(site.aboutImage || "");
  if (!aboutImage || /upload\/hinhanh\/about/i.test(aboutImage) || /about-8486/i.test(aboutImage) || /\/villas\//.test(aboutImage)) {
    site.aboutImage = "/cong-trinh/tn-73.jpg";
  }
  if (!site.footerImage || /\/cong-trinh\/tn-03\.jpg/.test(String(site.footerImage))) {
    site.footerImage = "/cong-trinh/tn-73.jpg";
  }
  const projects = withHouseCovers(mergePosts("projects"));
  const products = withProductCovers(mergePosts("products"));
  const services = mergePosts("services");
  const news = withNewsCovers(mergePosts("news"));
  const extras = mergePosts("extras");
  const listsMeta = overlay.listsMeta || {};
  const home = { ...defaultHome, ...(overlay.home || {}) };
  if (!home.serviceCards?.length) home.serviceCards = defaultHome.serviceCards;
  if (!home.aboutPoints?.length) home.aboutPoints = defaultHome.aboutPoints;
  if (!home.aboutImages?.length) home.aboutImages = defaultHome.aboutImages;
  if (!home.video || /\/hero\.mp4/i.test(String(home.video))) home.video = defaultHome.video;
  if (/kiến tạo không gian/i.test(String(home.title1 || ""))) {
    home.title1 = defaultHome.title1;
    home.title2 = defaultHome.title2;
    if (!home.kicker || /thiết kế · xây dựng/i.test(String(home.kicker))) home.kicker = defaultHome.kicker;
  }
  if ((home.aboutImages || []).some((src) => /\/studio\/|\/villas\//.test(String(src)))) {
    home.aboutImages = defaultHome.aboutImages;
  }
  const oldAbout = ["/cong-trinh/tn-07.jpg", "/cong-trinh/tn-10.jpg", "/cong-trinh/tn-02.jpg"].join("|");
  if ((home.aboutImages || []).join("|") === oldAbout) home.aboutImages = defaultHome.aboutImages;
  const oldCards = (home.serviceCards || []).map((item) => item.image).join("|");
  if (oldCards === "/cong-trinh/tn-08.jpg|/cong-trinh/tn-09.jpg|/cong-trinh/tn-01.jpg") {
    home.serviceCards = defaultHome.serviceCards;
  }
  if (/\/studio\/|\/villas\/neo-05/.test(String(home.bookingImage || ""))) home.bookingImage = defaultHome.bookingImage;
  const studioList = overlay.studio || [];
  const studioSeen = new Set();
  const studio = [];
  for (const item of [...defaultStudio, ...studioList]) {
    const src = item.src || item.image;
    if (!src || studioSeen.has(src) || /\/studio\/\d+\.jpg/.test(src)) continue;
    studioSeen.add(src);
    studio.push({ src, title: item.title || "Biệt thự tân cổ điển" });
  }
  snapshot = {
    site,
    projects,
    products,
    services,
    news,
    extras,
    coreServices: withServicePhotos(overlay.coreServices || defaultCoreServices),
    reviews: overlay.reviews || defaultReviews,
    pricePacks: withPricePhotos(overlay.pricePacks || defaultPricePacks),
    studio,
    home,
    stats: overlay.stats || defaultStats,
    pages: {
      about: {
        ...defaultPages.about,
        ...(overlay.pages?.about || {}),
        image:
          !overlay.pages?.about?.image || /\/villas\/|\/studio\//.test(String(overlay.pages.about.image))
            ? defaultPages.about.image
            : overlay.pages.about.image,
      },
      services: { ...defaultPages.services, ...(overlay.pages?.services || {}) },
      pricing: { ...defaultPages.pricing, ...(overlay.pages?.pricing || {}) },
      contact: {
        ...defaultPages.contact,
        ...(overlay.pages?.contact || {}),
        lead: swapOldPhone((overlay.pages?.contact || {}).lead || defaultPages.contact.lead),
      },
      loban: { ...defaultPages.loban, ...(overlay.pages?.loban || {}) },
      faq: { ...defaultPages.faq, ...(overlay.pages?.faq || {}) },
      keywords: { ...defaultPages.keywords, ...(overlay.pages?.keywords || {}) },
    },
    lists: {
      projects: { ...defaultLists.projects, ...(listsMeta.projects || {}), items: projects },
      products: { ...defaultLists.products, ...(listsMeta.products || {}), items: products },
      services: { ...defaultLists.services, ...(listsMeta.services || {}), items: services },
      news: { ...defaultLists.news, ...(listsMeta.news || {}), items: news },
    },
    bookings: (overlay.bookings || []).filter((b) => b && (b.name || b.phone)),
    media: overlay.media || [],
    nav: overlay.nav?.length ? overlay.nav : defaultNav,
    faqs: overlay.faqs?.length ? overlay.faqs : defaultFaqs,
    showcase: isLegacyShowcase(overlay.showcase) ? defaultShowcase : overlay.showcase,
    album: defaultAlbum,
    priceBoard: { ...defaultPriceBoard, ...(overlay.priceBoard || {}) },
    consult: {
      ...defaultConsult,
      ...(overlay.consult || {}),
      image:
        !overlay.consult?.image || /\/home\/y-tuong-hoan-thien|\/villas\/|\/studio\//.test(String(overlay.consult.image))
          ? defaultConsult.image
          : overlay.consult.image,
      needs: overlay.consult?.needs?.length ? overlay.consult.needs : defaultConsult.needs,
      slots: overlay.consult?.slots?.length ? overlay.consult.slots : defaultConsult.slots,
    },
    calc: {
      ...defaultCalc,
      ...(overlay.calc || {}),
      units: {
        tho: { ...defaultCalc.units.tho, ...(overlay.calc?.units?.tho || {}) },
        tron: { ...defaultCalc.units.tron, ...(overlay.calc?.units?.tron || {}) },
      },
    },
    chat: { ...defaultChat, ...(overlay.chat || {}) },
    faqBlock: { ...defaultFaqBlock, ...(overlay.faqBlock || {}) },
    lobanGuide: {
      ...defaultLobanGuide,
      ...(overlay.lobanGuide || {}),
      items: overlay.lobanGuide?.items?.length ? overlay.lobanGuide.items : defaultLobanGuide.items,
    },
    videos: overlay.videos?.length ? overlay.videos : defaultVideos,
    counts: {
      projects: projects.length,
      products: products.length,
      services: services.length,
      news: news.length,
      bookings: (overlay.bookings || []).filter((b) => b && (b.name || b.phone)).length,
      media: (overlay.media || []).length,
    },
  };
  return snapshot;
}

export function patchCms(partial) {
  overlay = {
    ...overlay,
    ...partial,
    site: partial.site ? { ...(overlay.site || {}), ...partial.site } : overlay.site,
    home: partial.home ? { ...(overlay.home || {}), ...partial.home } : overlay.home,
    pages: partial.pages ? { ...(overlay.pages || {}), ...partial.pages } : overlay.pages,
    listsMeta: partial.listsMeta ? { ...(overlay.listsMeta || {}), ...partial.listsMeta } : overlay.listsMeta,
    priceBoard: partial.priceBoard ? { ...(overlay.priceBoard || {}), ...partial.priceBoard } : overlay.priceBoard,
    consult: partial.consult ? { ...(overlay.consult || {}), ...partial.consult } : overlay.consult,
    calc: partial.calc
      ? {
          ...(overlay.calc || {}),
          ...partial.calc,
          units: partial.calc.units
            ? { ...(overlay.calc?.units || {}), ...partial.calc.units }
            : overlay.calc?.units,
        }
      : overlay.calc,
    chat: partial.chat ? { ...(overlay.chat || {}), ...partial.chat } : overlay.chat,
    faqBlock: partial.faqBlock ? { ...(overlay.faqBlock || {}), ...partial.faqBlock } : overlay.faqBlock,
    lobanGuide: partial.lobanGuide ? { ...(overlay.lobanGuide || {}), ...partial.lobanGuide } : overlay.lobanGuide,
    posts: partial.posts ? { ...emptyOverlay().posts, ...(overlay.posts || {}), ...partial.posts } : overlay.posts,
  };
  persist();
  emit();
}

export function replaceCms(next) {
  overlay = { ...emptyOverlay(), ...next };
  persist();
  emit();
}

export function resetCms() {
  overlay = emptyOverlay();
  persist();
  emit();
}

export function savePost(kind, post) {
  const posts = overlay.posts || emptyOverlay().posts;
  const added = { projects: [], products: [], services: [], news: [], extras: [], ...(posts.added || {}) };
  const inJson = (data[kind] || []).some((p) => p.slug === post.slug);
  const inAdded = (added[kind] || []).some((p) => p.slug === post.slug);
  if (!inJson && !inAdded) added[kind] = [{ ...post }, ...(added[kind] || [])];
  else if (inAdded) added[kind] = added[kind].map((p) => (p.slug === post.slug ? { ...p, ...post } : p));
  overlay = {
    ...overlay,
    posts: {
      ...posts,
      added,
      deleted: (posts.deleted || []).filter((s) => s !== post.slug),
      overrides: { ...(posts.overrides || {}), [post.slug]: post },
    },
  };
  persist();
  emit();
}

export function removePost(kind, slug) {
  const posts = overlay.posts || emptyOverlay().posts;
  const added = { ...(posts.added || {}) };
  const wasAdded = (added[kind] || []).some((p) => p.slug === slug);
  if (wasAdded) added[kind] = (added[kind] || []).filter((p) => p.slug !== slug);
  const overrides = { ...(posts.overrides || {}) };
  delete overrides[slug];
  overlay = {
    ...overlay,
    posts: {
      ...posts,
      added,
      overrides,
      deleted: wasAdded ? posts.deleted || [] : [...new Set([...(posts.deleted || []), slug])],
    },
  };
  persist();
  emit();
}

export async function addBooking(entry) {
  const local = { id: Date.now(), createdAt: new Date().toISOString(), ...entry };
  overlay = { ...overlay, bookings: [local, ...(overlay.bookings || [])] };
  snapshot = null;
  persistLocal();
  emit();
  const res = await fetch("/api/booking", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Không gửi được đặt lịch");
  }
  await hydrateCms();
}

export function removeBooking(id) {
  overlay = { ...overlay, bookings: (overlay.bookings || []).filter((b) => b.id !== id) };
  persist();
  emit();
}

export function addMedia(item) {
  overlay = { ...overlay, media: [item, ...(overlay.media || [])] };
  persist();
  emit();
}

export function removeMedia(id) {
  overlay = { ...overlay, media: (overlay.media || []).filter((m) => m.id !== id) };
  persist();
  emit();
}

export function exportCms() {
  return JSON.stringify(overlay, null, 2);
}

export function importCms(json) {
  replaceCms(JSON.parse(json));
}

export function findPost(slug, cms = getCms()) {
  return [...cms.projects, ...cms.products, ...cms.services, ...cms.news, ...cms.extras].find((p) => p.slug === slug);
}

export function kindOf(slug, cms = getCms()) {
  if (cms.projects.some((p) => p.slug === slug)) return { kind: "projects", label: "Mẫu nhà", path: "/mau-nha" };
  if (cms.products.some((p) => p.slug === slug)) return { kind: "products", label: "Sản phẩm", path: "/san-pham" };
  if (cms.services.some((p) => p.slug === slug)) return { kind: "services", label: "Dịch vụ", path: "/dich-vu" };
  if (cms.news.some((p) => p.slug === slug)) return { kind: "news", label: "Tin tức", path: "/tin-tuc" };
  if (cms.extras.some((p) => p.slug === slug)) return { kind: "extras", label: "Bài viết", path: "/" };
  return { kind: "projects", label: "Bài viết", path: "/mau-nha" };
}

export function slugify(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useCms() {
  return useSyncExternalStore(subscribe, getCms, getCms);
}

export function sitePhones(site = {}) {
  const phone = String(site.phone || "").trim();
  const phone2 = String(site.phone2 || "").trim();
  return { phone, phone2, tel: phone.replace(/\D/g, ""), tel2: phone2.replace(/\D/g, "") };
}

export { KINDS };
