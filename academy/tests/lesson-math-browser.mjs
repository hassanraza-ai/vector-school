import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

// Keep each lesson's main operation in the native MathML tree, including
// both terms of each fraction and the limits on the sums.
const formulas = {
  "classifier-generalization": ["Accuracy=(c)/(n)"],
  "forward-pass": ["s=h_1−2×h_2"],
  convolution: ["r=∑[i=1..4]p_i×w_i"],
  "embedding-space": ["d=√(∑[i=1..4](a_i−b_i)^2)"],
  "attention-context": ["y=w_1×v_1+w_2×v_2"],
  "frame-a-prediction": ["C=4×m+1×f"],
  "fit-a-first-model": ["hat(y)=1+2×x", "MAE=(1)/(n)∑[i=1..n]|y_i−hat(y)_i|"],
  "gradient-descent": ["x_{t+1}=x_t−η×L′(x_t)"],
  "estimate-generalization": ["bar(s)=(s_1+s_2+s_3)/(3)"],
  "evaluate-classifier": ["Precision=(TP)/(TP+FP)", "Recall=(TP)/(TP+FN)"],
  "build-a-pipeline": ["z=(x−μ)/(σ)"],
  "compare-tree-ensemble": ["d_i=f_i−b_i"],
  "evaluate-clusters": ["s=(b−a)/(max(a,b))"],
  "plan-for-deployment-failures": ["r=(m)/(n)"],
  "build-an-ml-service": ["Recall=(0+3)/(3+5)=0.375"],
};

export async function verifyLessonMath(browser, home) {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
  page.setDefaultTimeout(10000);
  let checked = 0;
  try {
    for (const [lesson, expected] of Object.entries(formulas)) {
      const response = await page.goto(new URL(`lessons/${lesson}/`, home).href);
      assert.ok(response?.ok(), lesson);
      await page.evaluate(() => { document.documentElement.dataset.readingSize = "200"; });
      const disclosures = page.locator("details.equation");
      assert.equal(await disclosures.count(), expected.length, lesson);
      for (const [index, tokens] of expected.entries()) {
        const details = disclosures.nth(index);
        assert.equal(await details.getAttribute("open"), null, lesson);
        const summary = details.locator("summary");
        await summary.press("Enter");
        const math = details.locator("math");
        await math.waitFor();
        const expression = await math.evaluate(root => {
          function read(node) {
            if (node.namespaceURI !== "http://www.w3.org/1998/Math/MathML") throw Error("Expected MathML");
            const children = [...node.children].map(read);
            const [a, b, c] = children;
            switch (node.localName) {
              case "mfrac": return `(${a})/(${b})`;
              case "msqrt": return `√(${children.join("")})`;
              case "mover": return `${b === "^" ? "hat" : b === "¯" ? "bar" : b}(${a})`;
              case "msub": return b.length === 1 ? `${a}_${b}` : `${a}_{${b}}`;
              case "msup": return b === "′" ? `${a}′` : `${a}^${b}`;
              case "munderover": return `${a}[${b}..${c}]`;
              default: return children.length ? children.join("") : node.textContent.trim();
            }
          }
          return read(root);
        });
        assert.equal(expression, tokens, lesson);
        const paragraphs = await details.locator("p").evaluateAll(nodes =>
          nodes.map(p => Boolean(p.innerText.trim()) && p.scrollWidth <= p.clientWidth));
        assert.deepEqual(paragraphs, [true, true], `${lesson} explanation and worked steps`);
        assert.ok(await details.evaluate(node => node.getBoundingClientRect().right <= innerWidth), lesson);
        await page.keyboard.press("Tab");
        const region = details.getByRole("group", { name: "Formula" });
        assert.ok(await region.evaluate(node => node === document.activeElement), lesson);
        if (await region.evaluate(node => node.scrollWidth > node.clientWidth)) {
          await region.scrollIntoViewIfNeeded();
          await region.press("ArrowRight", { delay: 100 });
          await page.waitForFunction(() => document.activeElement.scrollLeft > 0);
        }
        await summary.press("Space");
        assert.equal(await details.getAttribute("open"), null, lesson);
        checked++;
      }
    }
    console.log(`Checked ${checked} native formulas at 320px and 200% text with JavaScript disabled.`);
  } finally {
    await page.close();
  }
}

if (import.meta.main) {
  const preview = await servePreview();
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
    await verifyLessonMath(browser, preview.home);
  } finally {
    await browser?.close();
    await preview.close();
  }
}
