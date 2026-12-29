import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { getDoc, isCmsStoreConfigured, setDoc, storeKind } from "./cms-store.js";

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
  if (!isCmsStoreConfigured() || storeKind() === "local") return null;
  const store = await getDoc(CHAT_KEY, emptyStore());
  if (!store || typeof store !== "object") return emptyStore();
  return { threads: Array.isArray(store.threads) ? store.threads : [] };
}

async function writeRemote(store) {
  if (!isCmsStoreConfigured() || storeKind() === "local") return false;
  await setDoc(CHAT_KEY, store);
  return true;
}

export async function readChatStore() {
  if (storeKind() === "supabase" || storeKind() === "blob") {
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
  if (storeKind() === "supabase" || storeKind() === "blob") {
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
