import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";
import { base, previewDirectory } from "../scripts/site-paths.mjs";
import { sourceRegister } from "../src/lib/source-register.ts";
import { claimLimits } from "../src/lib/claim-limits.ts";
import { supportingLinks } from "../scripts/report-source-links.mjs";

const directory = join(previewDirectory, base);
const inventory = JSON.parse(await readFile(join(directory, "content-review.json"), "utf8"));
const lessons = inventory.paths.flatMap(path => path.lessons);
const byPage = new Map(lessons.map(lesson => [lesson.page, lesson]));
const paths = (await readdir(directory, { recursive: true })).filter(path => path.endsWith(".html"));
const references = new Set([...Object.values(sourceRegister).map(record => record.url),
  ...Object.values(supportingLinks)].map(value => value.split("#")[0]));
const browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
const failures = [];
let visited = 0;
try {
  // Inspect the packaged HTML without hydration, external requests or a running server.
  const page = await browser.newPage({ offline: true });
  for (const path of paths) {
    const route = base + path.replace(/index\.html$/, "");
    const lesson = byPage.get(route);
    const launch = Boolean(lesson && Object.hasOwn(claimLimits, lesson.id));
    const html = await readFile(join(directory, path), "utf8");
    const messages = await page.evaluate(({ html, route, lesson, launch, references }) => {
      const document = new DOMParser().parseFromString(html, "text/html");
      const errors = [];
      const check = (ok, label) => { if (!ok) errors.push(label); };
      const url = new URL(route, "https://academy.invalid");
      for (const node of document.querySelectorAll("[href],[src],[action],[component-url],[renderer-url]")) {
        for (const attr of ["href", "src", "action", "component-url", "renderer-url"]) {
          if (!node.hasAttribute(attr)) continue;
          const target = new URL(node.getAttribute(attr), url);
          check(!target.username && !target.password, "credentials in address");
          if (target.origin === url.origin) continue;
          if (node.localName === "img" && target.protocol === "data:") continue;
          check(node.localName === "a" && attr === "href" && target.protocol === "https:",
            "unexpected external resource or protocol");
          // Learner URLs on validated public listings and configured discussion links
          // are separate from the static curriculum reference inventory.
          if (lesson && !references.includes(target.href.split("#")[0])) {
            check(target.origin === "https://github.com" &&
              target.pathname === "/hassanraza-ai/vector-school/issues/new", "unregistered lesson link");
          }
        }
      }
      check(!document.querySelector("[srcdoc],base,object,embed"), "embedded document or base URL");
      if (!lesson) return errors;
      const article = document.querySelector("article[data-study-lesson]");
      check(article?.dataset.studyLesson === lesson.id, "lesson identity");
      const nodes = lesson.instruction.map(({ href }) => document.getElementById(new URL(href, url).hash.slice(1)));
      check(nodes.length === 6 && nodes.every(node => article.contains(node)), "instruction sections");
      if (nodes.some(node => !node) || nodes.length !== 6) return errors;
      const [quick, hook, worked, partial, reflection, next] = nodes;
      const before = (a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING;
      const between = (a, b) => {
        const range = document.createRange();
        range.setStartAfter(a);
        range.setEndBefore(b);
        return range.cloneContents();
      };
      for (const [a, b] of [[quick, hook], [hook, worked], [worked, partial], [partial, reflection], [reflection, next]]) {
        check(before(a, b), "section order");
      }
      const questions = [...between(quick, hook).querySelectorAll("details")];
      check(questions.length >= 2 && questions.length <= 4 && questions.every(item =>
        item.querySelector("summary")?.textContent.trim() && item.querySelector("p")?.textContent.trim()), "prerequisite checks");
      check(between(hook, worked).textContent.trim(), "opening problem");
      check(between(worked, partial).textContent.trim(), "guided example");
      const practice = article.querySelector("#practice");
      check(practice && before(partial, practice) && between(partial, practice).querySelector("details summary"), "faded exercise with feedback");
      check(article.querySelector("#reflection label")?.textContent.trim(), "reflection");
      check(article.querySelector("#application legend")?.textContent.trim(), "application question");
      check(next.querySelector("a[href]"), "next step");
      if (launch) {
        check(article.querySelector("#reasoning-check > p")?.textContent.trim(), "mistaken inference");
        check(article.querySelector("#claim-limits p")?.textContent.trim(), "worked correction");
      }
      for (const source of lesson.sources) {
        const link = document.getElementById("cite-" + source.id);
        check(link?.getAttribute("href") === source.reference, "point-of-use citation " + source.id);
      }
      return errors;
    }, { html, route, lesson, launch, references: [...references] });
    if (lesson) visited++;
    if (messages.length) failures.push([route, [...new Set(messages)]]);
  }
} finally {
  await browser.close();
}
assert.equal(visited, lessons.length);
assert.deepEqual(failures, []);
console.log("Checked static links and resources on %d pages, guided practice on %d lessons and %d launch corrections.",
  paths.length, visited, Object.keys(claimLimits).length);
