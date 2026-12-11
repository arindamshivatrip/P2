import assert from "node:assert/strict";
import { test } from "node:test";
import type { UIMessage } from "ai";
import { recentChatMessages } from "./arillm/chat-history";
import { chatRequest } from "./arillm/chat-request";
import { noteRequest } from "./messages/note-request";
import { readJson } from "./read-json";

const turn = (text: string, role: "user" | "assistant" = "user"): UIMessage => ({
  id: "test", role, parts: [{ type: "text", text }]
});
const request = (value: unknown) => new Request("https://example.com", {
  method: "POST", body: JSON.stringify(value)
});

test("chat and notes reject malformed payloads before any service calls", async () => {
  for (const body of [
    null, { messages: [{ role: "user" }] }, { messages: [null] },
    { messages: [turn("   ")] }, { messages: [turn("reply", "assistant")] },
    { messages: [{ ...turn("hi"), role: "system" }, turn("hello")] },
    { messages: [{ role: "user", parts: [{ type: "file", url: "https://example.com" }] }, turn("hi")] },
    { messages: [turn("hi")], pageContext: { path: "https://example.com" } }
  ]) {
    const result = await readJson(request(body), 65536, chatRequest);
    assert.ok(result instanceof Response && result.status === 400);
  }
  for (const body of [null, [], { kind: "sticky", text: " " }, { kind: "sticky", text: "hi", name: 7 },
    { kind: "polaroid", image: "data:image/png;base64,bm90YW5pbWFnZQ==" }]) {
    const result = await readJson(request(body), 82048, noteRequest);
    assert.ok(result instanceof Response && result.status === 400);
  }
});

test("the byte limit applies even when Content-Length is missing or incorrect", async () => {
  const body = request({ kind: "sticky", text: "🍎" });
  body.headers.set("content-length", "1");
  const size = (await body.clone().arrayBuffer()).byteLength;
  const result = await readJson(body, size - 1, noteRequest);
  assert.ok(result instanceof Response && result.status === 413);
  const oversized = await readJson(request("a".repeat(100)), 100, chatRequest);
  assert.ok(oversized instanceof Response && oversized.status === 413);
});

test("chat caps older user turns, assistant output, count and total text", async () => {
  for (const messages of [
    [turn("x".repeat(1001)), turn("hi")],
    [turn("x".repeat(4001), "assistant"), turn("hi")],
    Array(13).fill(turn("hi")),
    [...Array(3).fill(turn("x".repeat(4000), "assistant")), turn("hi")]
  ]) {
    const result = await readJson(request({ messages }), 65536, chatRequest);
    assert.ok(result instanceof Response && result.status === 413);
  }
});

test("a long chat sends recent text only and uses a server-owned page title", () => {
  const reply = turn("answer", "assistant");
  reply.parts.unshift({ type: "step-start" });
  const messages = recentChatMessages([...Array(30).fill(turn("prior")), reply, turn("latest")]);
  const parsed = chatRequest.parse({ messages, pageContext: { path: "/work", title: "untrusted" } });
  assert.equal(parsed.messages.length, 12);
  assert.deepEqual(parsed.messages.slice(-2), [
    { role: "assistant", content: "answer" }, { role: "user", content: "latest" }
  ]);
  assert.deepEqual(parsed.pageContext, { path: "/work", title: "Work" });
});

test("guestbook accepts normalized sticky notes and PNG drawings", () => {
  assert.deepEqual(noteRequest.parse({ kind: "sticky", text: " hi  there\n again " }), {
    kind: "sticky", text: "hi there\nagain", name: "", color: "butter"
  });
  const image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=";
  assert.equal(noteRequest.parse({ kind: "polaroid", image, name: "Ari", color: "sky" }).kind, "polaroid");
});
