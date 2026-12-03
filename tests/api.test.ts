import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createApp } from "../server/app.ts";
import { openDatabase } from "../server/db.ts";
const db = openDatabase(":memory:");
const server = createApp(db).listen(0, "127.0.0.1");
let base = "";
before(async () => {
  if (!server.listening) await once(server, "listening");
  base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
});
after(async () => {
  await new Promise<void>((resolve, reject) =>
    server.close((e) => (e ? reject(e) : resolve())),
  );
  db.close();
});
async function post(path: string, body: unknown) {
  return fetch(base + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
test("content is seeded with linked sources and real-address centers", async () => {
  const r = await fetch(base + "/api/content");
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.topics.length, 4);
  assert.equal(d.centers.length, 4);
  for (const item of [...d.topics, ...d.faqs, ...d.centers])
    assert.ok(d.sources.some((s: { id: number }) => s.id === item.source_id));
  assert.ok(d.events.every((e: { is_demo: number }) => e.is_demo === 1));
});
test("chat gives sourced smoking response and does not persist chat", async () => {
  const r = await post("/api/chat", { message: "Sigarayı bırakmak istiyorum" });
  const d = await r.json();
  assert.match(d.answer, /171/);
  assert.match(d.source.url, /saglik.gov.tr/);
  assert.equal(
    (db.prepare("SELECT COUNT(*) AS n FROM messages").get() as { n: number }).n,
    0,
  );
});
test("chat refuses unsupported questions, prioritizes emergency and validates input", async () => {
  const unknown = await (
    await post("/api/chat", { message: "Bugün hava nasıl?" })
  ).json();
  assert.equal(unknown.source, null);
  assert.match(unknown.answer, /bulamadım/);
  const urgent = await (
    await post("/api/chat", { message: "Acil aşırı doz madde" })
  ).json();
  assert.match(urgent.answer, /112/);
  assert.equal(
    (await post("/api/chat", { message: "x".repeat(601) })).status,
    400,
  );
});
test("quiz hides answer key and scores on server", async () => {
  const questions = await (await fetch(base + "/api/quiz")).json();
  assert.equal(questions.length, 3);
  assert.equal(questions[0].correct, undefined);
  const d = await (await post("/api/quiz", { answers: [0, 1, 1] })).json();
  assert.equal(d.score, 3);
  assert.equal((await post("/api/quiz", { answers: [0] })).status, 400);
});
test("contact validates consent and stores a parameterized message", async () => {
  const body = {
    name: "Test Öğrenci",
    email: "test@example.com",
    message: "Örnek geri bildirim; '); DROP TABLE sources; --",
  };
  assert.equal((await post("/api/contact", body)).status, 400);
  const r = await post("/api/contact", { ...body, consent: true });
  assert.equal(r.status, 201);
  const d = await r.json();
  const row = db.prepare("SELECT * FROM messages WHERE id=?").get(d.id);
  assert.equal(row?.message, body.message);
  assert.equal(
    (db.prepare("SELECT COUNT(*) AS n FROM sources").get() as { n: number }).n,
    6,
  );
});
test("unknown API returns JSON 404 and malformed JSON is rejected", async () => {
  assert.equal((await fetch(base + "/api/nope")).status, 404);
  const r = await fetch(base + "/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{bad",
  });
  assert.equal(r.status, 400);
});
