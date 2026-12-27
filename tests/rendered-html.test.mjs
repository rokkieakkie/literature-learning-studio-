import assert from "node:assert/strict";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

test("renders chapter catalog without development metadata", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  const html = await response.text();
  assert.match(html, /The Westing Game · Chapter 19 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 19 Class Material/);
  assert.match(html, /The Westing Game · Chapter 19 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 20 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 20 Class Material/);
  assert.match(html, /The Westing Game · Chapter 20 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 21 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 21 Class Material/);
  assert.match(html, /The Westing Game · Chapter 21 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 22 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 22 Class Material/);
  assert.match(html, /The Westing Game · Chapter 22 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 23 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 23 Class Material/);
  assert.match(html, /The Westing Game · Chapter 23 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 24 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 24 Class Material/);
  assert.match(html, /The Westing Game · Chapter 24 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 25 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 25 Class Material/);
  assert.match(html, /The Westing Game · Chapter 25 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 26 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 26 Class Material/);
  assert.match(html, /The Westing Game · Chapter 26 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 27 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 27 Class Material/);
  assert.match(html, /The Westing Game · Chapter 27 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 28 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 28 Class Material/);
  assert.match(html, /The Westing Game · Chapter 28 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 29 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 29 Class Material/);
  assert.match(html, /The Westing Game · Chapter 29 Homework &amp; Quiz/);
  assert.doesNotMatch(html, developmentPreviewMeta);
  assert.match(html, /The Westing Game · Chapter 12 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 12 Class Material/);
  assert.match(html, /The Westing Game · Chapter 12 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 14 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 14 Class Material/);
  assert.match(html, /The Westing Game · Chapter 14 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 15 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 15 Class Material/);
  assert.match(html, /The Westing Game · Chapter 15 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 17 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 17 Class Material/);
  assert.match(html, /The Westing Game · Chapter 17 Homework &amp; Quiz/);
  assert.match(html, /The Westing Game · Chapter 18 Vocabulary/);
  assert.match(html, /The Westing Game · Chapter 18 Class Material/);
  assert.match(html, /The Westing Game · Chapter 18 Homework &amp; Quiz/);
});
