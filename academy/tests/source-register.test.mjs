import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { getSource, isSourceId, sourceRegister } from "../src/lib/source-register.ts";

test("every path and lesson points to registered sources with an explanation", () => {
  const used = new Set();
  for (const collection of ["paths", "lessons"]) {
    const directory = new URL(`../src/content/${collection}/`, import.meta.url);
    for (const file of readdirSync(directory).filter(name => /\.mdx?$/.test(name))) {
      const text = readFileSync(new URL(file, directory), "utf8");
      const citations = text.match(/^sources:\n([\s\S]*?)(?=^\S)/m)?.[1] ?? "";
      const ids = [...citations.matchAll(/^  - id: (\S+)\n    use: \S/gm)].map(match => match[1]);
      assert.ok(ids.length, `${file} needs a citation with its use`);
      assert.equal(ids.length, [...citations.matchAll(/^  - /gm)].length, file);
      for (const id of ids) {
        assert.ok(isSourceId(id), `${file} cites unknown source ${id}`);
        used.add(id);
      }
      if (collection === "lessons") {
        const inline = [...text.matchAll(/\S +<SourceCitation id="([^"]+)" label="[^"]+" \/>/g)].map(match => match[1]);
        assert.deepEqual(inline.sort(), ids.sort(), `${file} needs one inline citation per registered source`);
      }
    }
  }
  assert.deepEqual(used, new Set(Object.keys(sourceRegister)));
});

test("each source has a distinct HTTPS address and a review date after the access check", () => {
  const urls = new Set();
  for (const id of Object.keys(sourceRegister)) {
    const source = getSource(id);
    assert.equal(new URL(source.url).protocol, "https:");
    assert.ok(!urls.has(source.url), `${id} repeats ${source.url}`);
    urls.add(source.url);
    for (const date of [source.accessed, source.nextReview]) {
      assert.equal(new Date(date).toISOString().slice(0, 10), date);
    }
    assert.ok(source.nextReview > source.accessed, id);
  }
});
