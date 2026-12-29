import { del, head, put } from "@vercel/blob";
import { env } from "./env.js";

export function isBlobConfigured() {
  return Boolean(env("BLOB_READ_WRITE_TOKEN") || (env("BLOB_STORE_ID") && env("VERCEL_OIDC_TOKEN")));
}

export async function blobGetJson(pathname) {
  if (!isBlobConfigured()) return null;
  let url = "";
  try {
    const meta = await head(pathname);
    url = meta?.url || "";
  } catch {
    return null;
  }
  if (!url) return null;
  const res = await fetch(`${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Không đọc được kho dữ liệu (${res.status})`);
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function blobSetJson(pathname, value) {
  if (!isBlobConfigured()) throw new Error("Kho lưu trữ chưa cấu hình");
  await put(pathname, JSON.stringify(value), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json; charset=utf-8",
    cacheControlMaxAge: 60,
  });
}

export async function blobPutFile({ pathname, body, contentType }) {
  if (!isBlobConfigured()) throw new Error("Kho lưu trữ chưa cấu hình");
  const uploaded = await put(pathname, body, {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: contentType || "application/octet-stream",
    cacheControlMaxAge: 31536000,
    multipart: Buffer.isBuffer(body) ? body.length > 4 * 1024 * 1024 : false,
  });
  return { key: uploaded.pathname || pathname, url: uploaded.url };
}

export async function blobDelete(pathnameOrUrl) {
  if (!isBlobConfigured() || !pathnameOrUrl) return;
  await del(pathnameOrUrl);
}
