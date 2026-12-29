import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { getAdminClient, isSupabaseConfigured } from "./supabase.js";

const CHAT_KEY = "tn-chats";
const MAX_THREADS = 300;
const MAX_MESSAGES = 200;

let writeChain = Promise.resolve();

function emptyStore() {
  return { threads: [] };
}

function localFile() {
  const dir = process.env.VERCEL ? "/tmp" : path.join(process.cwd(), ".data");
  return { dir, file: path.join(dir, "tn-chats.json") };
}

function readLocal() {
  const { file } = localFile();
  if (!existsSync(file)) return emptyStore();
  try {
    const data = JSON.parse(readFileSync(file, "utf8"));
    return { threads: Array.isArray(data?.threads) ? data.threads : [] };
  } catch {
    return emptyStore();
  }
}

function writeLocal(store) {
  const { dir, file } = localFile();
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, JSON.stringify(store, null, 2));
}

async function readRemote() {
  const client = getAdminClient();
  if (!client) return null;
  const { data, error } = await client.from("cms_docs").select("data").eq("key", CHAT_KEY).maybeSingle();
  if (error) throw new Error(`cms_docs chats get: ${error.message}`);
  const store = data?.data;
  if (!store || typeof store !== "object") return emptyStore();
  return { threads: Array.isArray(store.threads) ? store.threads : [] };
}

async function writeRemote(store) {
  const client = getAdminClient();
  if (!client) return false;
  const { error } = await client
    .from("cms_docs")
    .upsert({ key: CHAT_KEY, data: store, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) throw new Error(`cms_docs chats set: ${error.message}`);
  return true;
}

export async function readChatStore() {
  if (isSupabaseConfigured()) {
    try {
      const remote = await readRemote();
      if (remote) return remote;
    } catch (error) {
      if (process.env.VERCEL) throw error;
    }
  }
  return readLocal();
}

export async function writeChatStore(store) {
  const next = {
    threads: (store.threads || []).slice(0, MAX_THREADS).map((thread) => ({
      ...thread,
      messages: (thread.messages || []).slice(-MAX_MESSAGES),
    })),
  };
  if (isSupabaseConfigured()) {
    try {
      const saved = await writeRemote(next);
      if (saved) return next;
    } catch (error) {
      if (process.env.VERCEL) throw error;
    }
  }
  writeLocal(next);
  return next;
}

export function withChatLock(task) {
  const run = writeChain.then(task, task);
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export function newThreadId() {
  return `c_${Date.now().toString(36)}_${randomBytes(4).toString("hex")}`;
}

export function newToken() {
  return randomBytes(18).toString("hex");
}

export function newMessageId() {
  return `m_${Date.now().toString(36)}_${randomBytes(3).toString("hex")}`;
}

export function publicThread(thread) {
  if (!thread) return null;
  return {
    id: thread.id,
    name: thread.name || "",
    phone: thread.phone || "",
    createdAt: thread.createdAt,
    updatedAt: thread.updatedAt,
    messages: (thread.messages || []).map((item) => ({
      id: item.id,
      from: item.from,
      text: item.text,
      at: item.at,
    })),
  };
}

export function adminThread(thread) {
  if (!thread) return null;
  return {
    ...publicThread(thread),
    unread: Boolean(thread.unread),
    lastNotify: thread.lastNotify || null,
    preview: [...(thread.messages || [])].reverse().find((item) => item.from === "user")?.text || "",
  };
}

export function findThread(store, id) {
  return (store.threads || []).find((item) => item.id === id) || null;
}
