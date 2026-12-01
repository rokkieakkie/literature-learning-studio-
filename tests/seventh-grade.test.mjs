import assert from "node:assert/strict";
import test from "node:test";

const { default: worker } = await import("../dist/server/index.js");

for (const [path, resource] of [
  ["/seventh-grade", "Seventh Grade Reading"],
  ["/seventh-grade.html", "Seventh Grade Reading"],
  ["/seventh-grade-exercises", "Seventh Grade Exercises"],
  ["/seventh-grade-exercises.html", "Seventh Grade Exercises"],
  ["/seventh-grade-vocabulary", "Seventh Grade Vocabulary"],
  ["/seventh-grade-vocabulary.html", "Seventh Grade Vocabulary"],
]) {
  test(`opens the Studio material from the old ${path} address`, async () => {
    const response = await worker.fetch(new Request(`https://example.test${path}?print=1`), {}, {});
    assert.equal(response.status, 307);
    const location = new URL(response.headers.get("location"));
    assert.equal(location.origin, "https://example.test");
    assert.equal(location.pathname, "/");
    assert.equal(location.searchParams.get("resource"), resource);
    assert.equal(location.searchParams.get("print"), "1");
  });
}
