import { isAdmin } from "../../lib/api/auth.js";
import { healthCmsStore, healthMediaStore } from "../../lib/api/cms-store.js";
import { methodNotAllowed, send } from "../../lib/api/http.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return methodNotAllowed(res, "GET");
  if (!isAdmin(req)) return send(res, 401, { ok: false, error: "Unauthorized" });
  const [supabase, storage] = await Promise.all([healthCmsStore(), healthMediaStore()]);
  send(res, 200, { ok: true, supabase, storage });
}
