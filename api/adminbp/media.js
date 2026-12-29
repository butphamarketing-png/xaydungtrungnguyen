import { isAdmin } from "../../lib/api/auth.js";
import { deleteMediaItem, listMedia } from "../../lib/api/cms-store.js";
import { methodNotAllowed, send } from "../../lib/api/http.js";

export default async function handler(req, res) {
  if (!isAdmin(req)) return send(res, 401, { ok: false, error: "Unauthorized" });
  if (req.method === "GET") {
    try {
      return send(res, 200, { ok: true, data: await listMedia() });
    } catch (error) {
      return send(res, 500, { ok: false, error: error.message });
    }
  }
  if (req.method === "DELETE") {
    const url = new URL(req.url, "http://localhost");
    const id = url.searchParams.get("id");
    const keyHint = url.searchParams.get("key");
    if (!id) return send(res, 400, { ok: false, error: "Thiếu id" });
    try {
      await deleteMediaItem(id, keyHint);
      return send(res, 200, { ok: true });
    } catch (error) {
      return send(res, 500, { ok: false, error: error.message });
    }
  }
  return methodNotAllowed(res, "GET, DELETE");
}
