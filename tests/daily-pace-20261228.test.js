import test from "node:test";
import assert from "node:assert/strict";
import { dailyPace } from "../src/dashboard.js";

test("Show average focused time per active day", () => {
  assert.equal(dailyPace([]), "No active days");
  assert.equal(dailyPace([
    { date: "2026-10-01", minutes: 30 },
    { date: "2026-10-01", minutes: 40 },
    { date: "2026-10-03", minutes: 51 }
  ]), "1h 1m per active day");
});
