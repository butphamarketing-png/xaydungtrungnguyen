import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { blobDelete, blobGetJson, blobPutFile, blobSetJson, isBlobConfigured } from "./blob-store.js";
import {
  deleteMediaObject,
  deleteMediaRow,
  getAdminClient,
  getMediaRow as getSupabaseMediaRow,
  getOverlay as getSupabaseOverlay,
  isSupabaseConfigured,
  listMedia as listSupabaseMedia,
  setOverlay as setSupabaseOverlay,
  upsertMedia as upsertSupabaseMedia,
} from "./supabase.js";

const OVERLAY_KEY = "vdp-overlay";
const MEDIA_KEY = "tn-media";

function localDir() {
  return process.env.VERCEL ? "/tmp" : path.join(process.cwd(), ".data");
}

function localPath(name) {
  return path.join(localDir(), `${name}.json`);
}

function readLocal(name, fallback) {
  const file = localPath(name);
  if (!existsSync(file)) return fallback;
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeLocal(name, value) {
  mkdirSync(localDir(), { recursive: true });
  writeFileSync(localPath(name), JSON.stringify(value, null, 2));
}

export function storeKind() {
  if (isSupabaseConfigured()) return "supabase";
  if (isBlobConfigured()) return "blob";
  if (process.env.VERCEL) return "none";
  return "local";
}

export function isCmsStoreConfigured() {
  return storeKind() !== "none";
}

async function supabaseDoc(key) {
  const client = getAdminClient();
  if (!client) return null;
  const { data, error } = await client.from("cms_docs").select("data").eq("key", key).maybeSingle();
  if (error) throw new Error(`cms_docs get: ${error.message}`);
  return data?.data ?? null;
}

async function supabaseSetDoc(key, value) {
  const client = getAdminClient();
  if (!client) throw new Error("Supabase chưa cấu hình");
  const { error } = await client
    .from("cms_docs")
    .upsert({ key, data: value, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) throw new Error(`cms_docs set: ${error.message}`);
}

export async function getDoc(key, fallback = null) {
  const kind = storeKind();
  if (kind === "supabase") {
    const data = await supabaseDoc(key);
    return data == null ? fallback : data;
  }
  if (kind === "blob") {
    const data = await blobGetJson(`tn/${key}.json`);
    return data == null ? fallback : data;
  }
  if (kind === "local") return readLocal(key, fallback);
  return fallback;
}

export async function setDoc(key, value) {
  const kind = storeKind();
  if (kind === "supabase") {
    await supabaseSetDoc(key, value);
    return value;
  }
  if (kind === "blob") {
    await blobSetJson(`tn/${key}.json`, value);
    return value;
  }
  if (kind === "local") {
    writeLocal(key, value);
    return value;
  }
  throw new Error("Kho dữ liệu website chưa cấu hình");
}

export async function getOverlay() {
  if (isSupabaseConfigured()) return getSupabaseOverlay();
  const data = await getDoc(OVERLAY_KEY, null);
  return data && typeof data === "object" ? data : null;
}

export async function setOverlay(value) {
  if (isSupabaseConfigured()) return setSupabaseOverlay(value);
  await setDoc(OVERLAY_KEY, value && typeof value === "object" ? value : {});
  return { ok: true };
}

export async function listMedia() {
  if (isSupabaseConfigured()) return listSupabaseMedia();
  const data = await getDoc(MEDIA_KEY, []);
  return Array.isArray(data) ? data : [];
}

export async function upsertMedia(item) {
  if (isSupabaseConfigured()) return upsertSupabaseMedia(item);
  const items = await listMedia();
  const next = [item, ...items.filter((row) => row.id !== item.id)].slice(0, 300);
  await setDoc(MEDIA_KEY, next);
  return { ok: true };
}

export async function getMediaRow(id) {
  if (isSupabaseConfigured()) return getSupabaseMediaRow(id);
  const items = await listMedia();
  return items.find((row) => String(row.id) === String(id)) || null;
}

export async function deleteMediaItem(id, keyHint) {
  const row = await getMediaRow(id);
  const key = row?.key || keyHint;
  const storage = row?.storage || (isBlobConfigured() ? "blob" : "supabase");
  if (isSupabaseConfigured()) {
    if (key) await deleteMediaObject(key);
    await deleteMediaRow(id);
    return { ok: true };
  }
  if (storage === "blob" && key) {
    try {
      await blobDelete(row?.url || key);
    } catch {
      /* keep going so the catalog still drops the row */
    }
  }
  const items = (await listMedia()).filter((item) => String(item.id) !== String(id));
  await setDoc(MEDIA_KEY, items);
  return { ok: true };
}

export async function uploadStoredFile({ key, body, contentType }) {
  if (isSupabaseConfigured()) {
    const { uploadMediaObject } = await import("./supabase.js");
    return uploadMediaObject({ key, body, contentType });
  }
  if (isBlobConfigured()) {
    const uploaded = await blobPutFile({ pathname: key, body, contentType });
    return { ...uploaded, storage: "blob" };
  }
  throw new Error("Kho ảnh chưa cấu hình");
}

export async function healthCmsStore() {
  const kind = storeKind();
  if (kind === "none") {
    return { ok: false, configured: false, store: kind, error: "Chưa có kho lưu CMS" };
  }
  try {
    await getOverlay();
    return {
      ok: true,
      configured: true,
      store: kind,
      label: kind === "blob" ? "Vercel Blob" : kind === "supabase" ? "Supabase" : "Local",
    };
  } catch (error) {
    return { ok: false, configured: true, store: kind, error: error.message };
  }
}

export async function healthMediaStore() {
  const kind = storeKind();
  if (kind === "none") {
    return { ok: false, configured: false, error: "Chưa có kho ảnh / video" };
  }
  try {
    await listMedia();
    return {
      ok: true,
      configured: true,
      bucket: kind === "blob" ? "trungnguyen-cms" : kind === "supabase" ? "media" : "local",
      store: kind,
    };
  } catch (error) {
    return { ok: false, configured: true, error: error.message };
  }
}
