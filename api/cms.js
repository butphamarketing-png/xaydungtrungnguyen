import { getOverlay } from "../lib/api/cms-store.js";
import { methodNotAllowed, send } from "../lib/api/http.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return methodNotAllowed(res, "GET");
  try {
    const data = await getOverlay();
    send(res, 200, { ok: true, data: data && typeof data === "object" ? data : null });
  } catch (error) {
    send(res, 500, { ok: false, error: error.message });
  }
}
