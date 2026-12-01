import { recoveredMemo, type MemoRecord } from "../app/seventh-grade-memo-data";

const id = "seventh-grade";
const select = "SELECT content, revision, updated_at AS updatedAt FROM material_memos WHERE id = ?";
const json = (data: unknown, status = 200) => Response.json(data, {
  status, headers: { "Cache-Control": "no-store" },
});

// This is a shared teaching memo behind this Site's existing owner-only access
// policy. Dispatch protects both embedded and direct visits to this endpoint.
export async function materialMemo(request: Request, db: D1Database): Promise<Response> {
  if (!["GET", "PUT"].includes(request.method)) return json({ error: "Method not allowed" }, 405);
  if (!db) return json({ error: "Memo storage unavailable" }, 503);
  if (request.method === "PUT") {
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) return json({ error: "Invalid origin" }, 403);
    if (!request.headers.get("content-type")?.startsWith("application/json")) return json({ error: "JSON required" }, 415);
    let body: { content?: unknown; revision?: unknown };
    try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
    if (!body || typeof body.content !== "string" || body.content.length > 100000 || !Number.isSafeInteger(body.revision) || Number(body.revision) < 1) {
      return json({ error: "Invalid memo" }, 400);
    }
    // Compare revisions so an older tab cannot silently replace newer notes.
    const result = await db.prepare("UPDATE material_memos SET content = ?, revision = revision + 1, updated_at = ? WHERE id = ? AND revision = ? RETURNING content, revision, updated_at AS updatedAt")
      .bind(body.content, new Date().toISOString(), id, body.revision).first<MemoRecord>();
    if (result) return json(result);
    return json({ conflict: true, memo: await db.prepare(select).bind(id).first<MemoRecord>() }, 409);
  }
  // Recovery is an idempotent data initialization, separate from schema migrations.
  // An intentionally emptied memo remains empty on all subsequent visits.
  await db.prepare("INSERT OR IGNORE INTO material_memos (id, content, revision, updated_at) VALUES (?, ?, 1, ?)")
    .bind(id, recoveredMemo, new Date().toISOString()).run();
  return json(await db.prepare(select).bind(id).first<MemoRecord>());
}
