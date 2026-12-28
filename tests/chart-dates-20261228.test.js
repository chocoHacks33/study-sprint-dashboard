import test from "node:test";
import assert from "node:assert/strict";
import { renderDashboard } from "../src/dashboard.js";

test("Distinguish chart bars for repeated weekdays", () => {
  const nodes = {};
  const root = { querySelector: key => nodes[key] ??= {} };
  renderDashboard(["2026-11-02", "2026-11-09"].map(date => ({ date, minutes: 15 })), root);
  const chart = nodes["#study-chart"].innerHTML;
  assert.match(chart, /Mon<br>2 Nov/);
  assert.match(chart, /Mon<br>9 Nov/);
});
