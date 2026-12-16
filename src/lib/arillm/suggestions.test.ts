import assert from "node:assert/strict";
import { test } from "node:test";
import { getFollowups } from "./followups";
import { getStarters } from "./starters";

test("Home and Work offer portfolio discovery questions", () => {
  assert.ok(getStarters("/").includes("Where should I start with your work?"));
  assert.ok(getStarters("/work/").includes("Which projects use local AI?"));
  assert.deepEqual(getStarters("/unknown"), getStarters(null));
});

test("Piano Pal and Pico offer questions about how the projects work", () => {
  assert.ok(getStarters("/work/piano-pal").includes("How does Piano Pal decide when you can move on?"));
  assert.ok(getStarters("/experiments/pico-game-jam-vr-flight-game").includes("How did you turn arm flaps into flight?"));
});

test("a Piano Pal calibration reply suggests Piano Pal rather than helmet questions", () => {
  const followups = getFollowups(
    "I scan ArUco markers to align Piano Pal. It runs on Android XR glasses.",
    ["How does Piano Pal decide when you can move on?"]
  );
  assert.ok(followups.includes("What can Piano Pal recognize in Free Play?"));
  assert.ok(followups.every((question) => !/helmet|Aura Desk|unreleased hardware|decide when/i.test(question)));
  assert.ok(getFollowups("I built a scan-to-fitment pipeline.", []).includes("What did you try with the Android head scanner?"));
});

test("Agent-to-3DUI, Daybook and Trove each suggest a project-specific follow-up", () => {
  assert.ok(getFollowups("Agent-to-3DUI showed a floor chart.", []).includes("Why make the chart stand on the floor?"));
  assert.ok(getFollowups("Daybook uses return notes.", []).includes("Why do you approve the plan yourself?"));
  assert.ok(getFollowups("Trove uses EmbeddingGemma.", []).includes("What runs locally in Trove?"));
});
