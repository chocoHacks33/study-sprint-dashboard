import test from "node:test";
import assert from "node:assert/strict";
import { renderDashboard } from "../src/dashboard.js";

test("Include years in session history and compact date ranges", () => {
  const nodes = {};
  const root = { querySelector: key => nodes[key] ??= {} };
  renderDashboard(["2025-11-01", "2026-11-01"].map(date => ({ date, minutes: 5 })), root);
  assert.match(nodes["#session-rows"].innerHTML, /2026.*2025/s);
  assert.match(nodes["#week-label"].textContent, /2025.*2026/);
});
