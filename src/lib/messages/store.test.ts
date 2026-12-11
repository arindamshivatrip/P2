import { execFileSync } from "node:child_process";
import { test } from "node:test";

// Each scenario gets a fresh store and the server-only package condition.
// Strip real Redis credentials even if they are present in the test runner.
function runStoreTest(mode: "production" | "test", scenario: string) {
  const script = `
    const assert = require("node:assert/strict");
    const store = require("./src/lib/messages/store.ts");
    const { pinnedNotes } = require("./src/data/messages.ts");
    (async () => { ${scenario} })().catch(error => {
      console.error(error);
      process.exitCode = 1;
    });
  `;
  execFileSync(process.execPath, ["--conditions=react-server", "--import", "tsx", "-e", script], {
    env: { ...process.env, NODE_ENV: mode, UPSTASH_REDIS_REST_URL: "", UPSTASH_REDIS_REST_TOKEN: "" }
  });
}

test("missing production storage and failed reads keep pinned notes without reporting an empty wall", () => {
  runStoreTest("production", `
    assert.deepEqual(await store.listNotes(), { available: false, notes: pinnedNotes });
  `);
  runStoreTest("production", `
    process.env.UPSTASH_REDIS_REST_URL = "https://example.invalid";
    process.env.UPSTASH_REDIS_REST_TOKEN = "test";
    const redis = store.getMessagesRedis();
    redis.lrange = async () => { throw new Error("offline"); };
    redis.smembers = async () => [];
    console.error = () => {};
    assert.deepEqual(await store.listNotes(), { available: false, notes: pinnedNotes });
    redis.lrange = async () => [];
    assert.deepEqual(await store.listNotes(), { available: true, notes: pinnedNotes });
  `);
});

test("existing drawings bypass immutable URLs and the same request returns 404 after removal", () => {
  runStoreTest("test", `
    const { GET } = require("./src/app/api/messages/image/[id]/route.ts");
    const id = crypto.randomUUID();
    const oldUrl = "/api/messages/image/" + id;
    await store.addNote({ id, kind: "polaroid", image: oldUrl }, "data:image/png;base64,iVBORw0KGgo=");
    const { notes } = await store.listNotes();
    assert.equal(notes.at(-1).image, store.noteImageUrl(id));
    assert.notEqual(notes.at(-1).image, oldUrl);
    const req = new Request("https://example.com" + notes.at(-1).image);
    const params = Promise.resolve({ id });
    const before = await GET(req, { params });
    assert.equal(before.status, 200);
    assert.match(before.headers.get("cache-control"), /no-store/);
    await store.hideNote(id);
    const after = await GET(req, { params });
    assert.equal(after.status, 404);
    assert.match(after.headers.get("cache-control"), /no-store/);
    assert.deepEqual(await store.listNotes(), { available: true, notes: pinnedNotes });
  `);
});
