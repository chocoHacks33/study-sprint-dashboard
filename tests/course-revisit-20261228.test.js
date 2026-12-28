import test from "node:test";
import assert from "node:assert/strict";
import { revisitCount } from "../src/dashboard.js";

test("Count courses revisited on separate study days", () => {
  assert.equal(revisitCount([]), 0);
  const sessions = [
    { course: "A", date: "2026-10-01" },
    { course: "A", date: "2026-10-01" },
    { course: "B", date: "2026-10-02" }
  ];
  assert.equal(revisitCount(sessions), 0);
  assert.equal(revisitCount([...sessions, { course: "A", date: "2026-10-02" }]), 1);
});
