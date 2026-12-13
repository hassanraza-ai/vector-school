import assert from "node:assert/strict";
import { test } from "node:test";
import { observeLessonHealth, readStudySummary, setStudyCounting } from "../src/lib/study-log.ts";
import { observeLabControls, recordLabApplication } from "../src/components/lab-events.ts";

const consent = "vector-school.academy.study-consent";
const counts = "vector-school.academy.study-counts";
const labId = "gradient-descent";

function setup(t) {
  const store = new Map();
  class Control extends EventTarget {
    closest() { return null; }
    matches() { return false; }
  }
  const globals = {
    Element: Control,
    window: new EventTarget(),
    localStorage: {
      getItem: key => store.get(key) ?? null,
      setItem: (key, value) => store.set(key, value),
      removeItem: key => store.delete(key),
    },
  };
  const previous = Object.getOwnPropertyDescriptors(globalThis);
  for (const [key, value] of Object.entries(globals)) {
    Object.defineProperty(globalThis, key, { configurable: true, value });
  }
  const frame = new Control();
  const stop = observeLabControls(frame, labId);
  t.after(() => {
    stop();
    for (const key of Object.keys(globals)) {
      if (previous[key]) Object.defineProperty(globalThis, key, previous[key]);
      else delete globalThis[key];
    }
  });
  return { store, frame };
}

for (const key of [consent, null]) {
  test(`another tab's ${key ? "consent change" : "storage clear"} discards pending lab and lesson observations`, t => {
    const { store, frame } = setup(t);
    setStudyCounting(true);
    observeLessonHealth();
    frame.dispatchEvent(new Event("change"));
    assert.equal(readStudySummary().totals.length, 2);

    // The other tab already opted back in by the time this tab receives the event.
    store.delete(counts);
    window.dispatchEvent(Object.assign(new Event("storage"), { key, newValue: null }));
    window.dispatchEvent(new Event("pagehide"));
    recordLabApplication(labId, true);
    assert.deepEqual(readStudySummary().totals, [
      { event: { name: "lab_application_attempted", labId, success: true }, count: 1 },
    ]);

    frame.dispatchEvent(new Event("change"));
    window.dispatchEvent(Object.assign(new Event("storage"), { key: counts }));
    recordLabApplication(labId, true);
    assert.deepEqual(readStudySummary().totals.map(({ event }) => event.name), [
      "lab_application_attempted", "interactive_started", "interactive_interaction", "interactive_completed",
    ]);
  });
}

test("legacy consent retains lesson lab events without completions or preview labs", t => {
  const { store, frame } = setup(t);
  store.set(consent, "enabled");
  const stopPreview = observeLabControls(frame, "tensor-explorer");
  frame.dispatchEvent(new Event("change"));
  recordLabApplication(labId, false);
  recordLabApplication("tensor-explorer", true);
  assert.deepEqual(readStudySummary(), { version: 1, daysRecorded: 1, totals: [
    { event: { name: "interactive_started", labId }, count: 1 },
    { event: { name: "interactive_interaction", labId, control: "experiment" }, count: 1 },
    { event: { name: "lab_application_attempted", labId, success: false }, count: 1 },
  ] });
  stopPreview();
});
