import test from "node:test";
import assert from "node:assert/strict";
import { renderDashboard } from "../src/dashboard.js";

test("Clear stale dates and explain empty session history", () => {
  const nodes = {};
  const root = { querySelector: key => nodes[key] ??= {} };
  renderDashboard([{ date: "2026-10-02", minutes: 30 }], root);
  renderDashboard([], root);
  assert.equal(nodes["#week-label"].textContent, "No dates recorded");
  assert.match(nodes["#session-rows"].innerHTML, /No study sessions/);
});
