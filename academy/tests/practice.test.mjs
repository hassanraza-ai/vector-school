import assert from "node:assert/strict";
import { test } from "node:test";
import { buildPracticeDeck } from "../src/lib/practice.ts";

const lessons = [
  ["language", "foundation", "representation"], ["data", "foundation", "sampling"],
  ["baselines", "engineer", "evaluation"], ["sampling", "engineer", "sampling"],
  ["privacy", "foundation", "privacy"], ["serving", "engineer", "deployment"],
].map(([lesson, path, concept]) => ({
  lesson, title: lesson, path, concept,
  retrieval: [{ id: `${lesson}-recall-1` }, { id: `${lesson}-recall-2` }],
  transfer: [{ id: `${lesson}-transfer-1` }, { id: `${lesson}-transfer-2` }],
}));
const writing = lessons.map(item => ({
  ...item, id: `${item.lesson}-written`, prompt: "Explain your judgment.", example: "Name the evidence.", criteria: ["Provides evidence"],
}));

test("mixed sessions interleave paths and distinguish recall from transfer", () => {
  const deck = buildPracticeDeck(lessons, writing, "mixed", "all", 0);
  assert.deepEqual(deck.map(card => card.path), ["foundation", "engineer", "foundation", "engineer", "foundation"]);
  assert.deepEqual(deck.map(card => card.kind), ["recall", "transfer", "recall", "transfer", "recall"]);
  assert.equal(deck[1].question.id, "baselines-transfer-1");
  assert.equal(new Set(deck.map(card => card.lesson)).size, deck.length);
});

test("a new round rotates the cards and filters by the chosen path", () => {
  const first = buildPracticeDeck(lessons, writing, "flashcards", "engineer", 0);
  const second = buildPracticeDeck(lessons, writing, "flashcards", "engineer", 1);
  assert.ok(second.every(card => card.kind === "recall" && card.path === "engineer"));
  assert.notEqual(first[0].lesson, second[0].lesson);
  assert.ok(second.every(card => card.question.id.endsWith("-recall-2")));
});

test("written practice carries rubric criteria and a worked answer", () => {
  const deck = buildPracticeDeck(lessons, writing, "written", "foundation", 0);
  assert.equal(deck.length, 3);
  for (const card of deck) {
    assert.equal(card.kind, "written");
    assert.equal(card.path, "foundation");
    assert.deepEqual(card.item.criteria, ["Provides evidence"]);
    assert.equal(card.item.example, "Name the evidence.");
  }
});
