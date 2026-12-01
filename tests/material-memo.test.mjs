import assert from "node:assert/strict";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
const { default: worker } = await import("../dist/server/index.js");

function fixture() {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(readFileSync(new URL("../drizzle/0000_light_masque.sql", import.meta.url), "utf8"));
  const env = { DB: { prepare(sql) { return { bind(...args) {
    const statement = sqlite.prepare(sql);
    return { async first() { return statement.get(...args) ?? null; }, async run() { return statement.run(...args); } };
  } }; } } };
  const request = (body, extra = {}) => worker.fetch(new Request("https://example.test/api/material-memos/seventh-grade", body === undefined ? undefined : {
    method: "PUT", headers: { "Content-Type": "application/json", ...extra }, body: JSON.stringify(body),
  }), env, {});
  return { request };
}

test("starts with an empty memo and persists edits across independent opens", async () => {
  const { request } = fixture();
  const first = await request();
  assert.equal(first.headers.get("cache-control"), "no-store");
  const recovered = await first.json();
  assert.equal(recovered.content, "");
  const saved = await request({ content: recovered.content + "\n추가 수업 메모", revision: recovered.revision });
  assert.equal(saved.status, 200);
  const reopened = await (await request()).json();
  assert.ok(reopened.content.endsWith("추가 수업 메모"));
  assert.equal(reopened.revision, 2);
});

test("an old tab cannot silently overwrite newer notes", async () => {
  const { request } = fixture();
  await request();
  await request({ content: "새 메모", revision: 1 });
  const stale = await request({ content: "오래된 메모", revision: 1 });
  assert.equal(stale.status, 409);
  assert.equal((await stale.json()).memo.content, "새 메모");
  assert.equal((await (await request()).json()).content, "새 메모");
});

test("intentional deletion stays empty instead of restoring screenshot notes again", async () => {
  const { request } = fixture();
  await request();
  assert.equal((await request({ content: "", revision: 1 })).status, 200);
  assert.equal((await (await request()).json()).content, "");
});

test("rejects invalid input and writes from another origin", async () => {
  const { request } = fixture();
  await request();
  assert.equal((await request({ content: 1, revision: 1 })).status, 400);
  assert.equal((await request({ content: "x", revision: -1 })).status, 400);
  assert.equal((await request({ content: "x", revision: 1 }, { Origin: "https://other.test" })).status, 403);
  assert.equal((await (await request()).json()).revision, 1);
});
