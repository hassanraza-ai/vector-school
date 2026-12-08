// Each experiment has initial controls and a pure calculation used for both the
// visual and the exercise check. All numbers shown below come from that state.
(() => {
  const ink = "#4b3979",
    purple = "#7951c7",
    mint = "#268b77",
    peach = "#d07b43";
  const num = (n, digits = 2) => Number(n.toFixed(digits));
  const line = (x, y, x2, y2, color = ink, width = 2, dash = "") =>
    `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
  const dot = (x, y, r = 6, fill = purple) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const txt = (x, y, t, size = 14, color = ink) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="middle" dominant-baseline="middle">${t}</text>`;
  const box = (x, y, w, h, color, rx = 5) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}"/>`;
  const plot = (content) =>
    `<svg viewBox="0 0 480 210" class="plot" aria-hidden="true"><defs><pattern id="labgrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#ddd6e8" stroke-width="0.65"/></pattern></defs>${box(0, 0, 480, 210, "url(#labgrid)", 0)}${content}</svg>`;
  const range = (key, label, min, max, step, value) => ({
    key,
    label,
    min,
    max,
    step,
    value,
  });
  const sel = (key, label, options, value) => ({ key, label, options, value });
  const result = (ok, metric, art) => ({ ok, metric, html: plot(art) });
  const bars = (labels, values, scale, format) =>
    labels
      .map((label, i) => {
        const y = 36 + i * 41;
        return (
          txt(66, y, label) +
          box(118, y - 9, 255, 18, "#e6e0ee") +
          box(
            118,
            y - 9,
            (255 * values[i]) / scale,
            18,
            i % 2 ? mint : purple,
          ) +
          txt(428, y, format(values[i]))
        );
      })
      .join("");
  const network = (labels, values) =>
    [0, 1, 2]
      .map((i) => {
        const x = 86 + i * 154;
        return (
          (i < 2 ? line(x + 33, 107, x + 120, 107, "#b09acd", 4) : "") +
          dot(x, 107, 31, i === 1 ? mint : purple) +
          txt(x, 107, values[i], 17, "white") +
          txt(x, 160, labels[i])
        );
      })
      .join("");
  const labs = {};
  labs.vectors = {
    controls: [
      range("x", "Horizontal coordinate", -4, 4, 1, 1),
      range("y", "Vertical coordinate", -3, 3, 1, 1),
    ],
    run: ({ x, y }) => {
      const px = 240 + x * 39,
        py = 105 - y * 29;
      return result(
        x === 3 && y === 2,
        `Vector (${x}, ${y}) · length ${num(Math.hypot(x, y))}`,
        line(55, 105, 425, 105, "#aaa0ba") +
          line(240, 9, 240, 200, "#aaa0ba") +
          txt(438, 105, "x") +
          txt(251, 13, "y") +
          dot(357, 47, 12, peach) +
          dot(357, 47, 8, "#faf8fc") +
          line(240, 105, px, py, purple, 4) +
          dot(px, py) +
          txt(356, 23, "Target (3, 2)"),
      );
    },
  };
  labs.probability = {
    controls: [range("orange", "Orange counters", 0, 8, 1, 4)],
    run: ({ orange }) => {
      const total = 4 + orange,
        p = 4 / total;
      const counters = Array.from({ length: total }, (_, i) =>
        dot(
          93 + (i % 6) * 59,
          71 + Math.floor(i / 6) * 69,
          19,
          i < 4 ? mint : peach,
        ),
      ).join("");
      return result(
        orange === 1,
        `P(teal) = 4 / ${total} = ${num(p * 100, 1)}%`,
        counters,
      );
    },
  };
  labs.regression = {
    controls: [
      range("w", "Slope w", 0, 3, 0.25, 1),
      range("b", "Intercept b", -1, 3, 0.25, 0),
    ],
    run: ({ w, b }) => {
      const sx = (x) => 65 + x * 86,
        sy = (y) => 184 - y * 15;
      const xs = [0, 1, 2, 3, 4];
      const mse =
        xs.reduce((sum, x) => sum + (2 * x + 1 - (w * x + b)) ** 2, 0) /
        xs.length;
      return result(
        mse === 0,
        `ŷ = ${w}x ${b >= 0 ? "+" : "−"} ${Math.abs(b)} · MSE ${num(mse, 3)}`,
        line(65, 8, 65, 190, "#aaa0ba") +
          line(57, 184, 430, 184, "#aaa0ba") +
          line(sx(0), sy(b), sx(4), sy(4 * w + b), purple, 3) +
          xs
            .map(
              (x) =>
                line(
                  sx(x),
                  sy(w * x + b),
                  sx(x),
                  sy(2 * x + 1),
                  peach,
                  2,
                  "4 3",
                ) +
                dot(sx(x), sy(2 * x + 1), 5, mint) +
                txt(sx(x), 198, x),
            )
            .join("") +
          txt(36, sy(9), 9) +
          txt(36, sy(1), 1),
      );
    },
  };
  labs.descent = {
    controls: [
      range("rate", "Learning rate η", 0.02, 0.4, 0.02, 0.12),
      range("angle", "View angle (degrees)", -140, 180, 1, 32),
    ],
    extra: { x: 1.3, y: -0.85, trail: [], steps: 0 },
    run: ({ x, y, steps }) => {
      const loss = window.lossAt(x, y);
      return {
        ok: loss < window.lossAt(1.3, -0.85) * 0.7,
        metric: `Loss ${num(loss, 3)} · Start ${num(window.lossAt(1.3, -0.85), 3)} · ${steps} steps`,
        html: '<canvas class="lab-surface" aria-label="Rotatable two-weight loss surface"></canvas>',
      };
    },
  };
  labs.activation = {
    controls: [
      range("w", "Weight w", -2, 3, 0.5, 1),
      range("b", "Bias b", -3, 3, 0.5, -3),
    ],
    run: ({ w, b }) => {
      const z = 2 * w + b,
        v = Math.max(0, z);
      return result(
        v === 2,
        `ReLU(2 × ${w} + ${b}) = ${v}`,
        network(["Input", "Weighted sum", "ReLU output"], [2, z, v]),
      );
    },
  };
  labs.chain = {
    controls: [
      range("a", "First layer weight a", 0, 4, 0.5, 1),
      range("b", "Second layer weight b", 0, 4, 0.5, 1),
    ],
    run: ({ a, b }) =>
      result(
        a * b === 6,
        `dy/dx = ${a} × ${b} = ${a * b}`,
        network(
          ["Input x", "Hidden h = ax", "Output y = bh"],
          [2, 2 * a, 2 * a * b],
        ),
      ),
  };
  labs.edges = {
    controls: [range("col", "Kernel center column", 2, 7, 1, 2)],
    run: ({ col }) => {
      let art = "";
      for (let r = 0; r < 3; r++)
        for (let c = 1; c <= 8; c++)
          art += box(
            64 + (c - 1) * 44,
            39 + r * 44,
            42,
            42,
            c <= 4 ? "#3b3453" : "#dcceef",
            3,
          );
      art += `<rect x="${63 + (col - 2) * 44}" y="38" width="132" height="132" rx="5" fill="none" stroke="${peach}" stroke-width="4"/>`;
      const response = (col + 1 > 4 ? 1 : 0) - (col - 1 > 4 ? 1 : 0);
      return result(
        response > 0,
        `Center column ${col} · Filter response ${3 * response}`,
        art + txt(240, 191, "Dark pixel = 0      ·      Bright pixel = 1"),
      );
    },
  };
  labs.pool = {
    controls: [
      range("row", "Feature row", 1, 4, 1, 1),
      range("col", "Feature column", 1, 4, 1, 1),
    ],
    run: ({ row, col }) => {
      let art = "";
      const selected =
        Math.floor((row - 1) / 2) * 2 + Math.floor((col - 1) / 2);
      for (let r = 0; r < 4; r++)
        for (let c = 0; c < 4; c++) {
          const high = r + 1 === row && c + 1 === col;
          const x = 64 + c * 32 + Math.floor(c / 2) * 5,
            y = 32 + r * 32 + Math.floor(r / 2) * 5;
          art +=
            box(x, y, 30, 30, high ? purple : "#e8e0f2") +
            txt(x + 15, y + 15, high ? 9 : 0, 13, high ? "white" : ink);
        }
      for (let i = 0; i < 4; i++) {
        const x = 298 + (i % 2) * 44,
          y = 57 + Math.floor(i / 2) * 44;
        art +=
          box(x, y, 40, 40, i === selected ? mint : "#dfebe5") +
          txt(
            x + 20,
            y + 20,
            i === selected ? 9 : 0,
            16,
            i === selected ? "white" : ink,
          );
      }
      return result(
        selected === 3,
        `Pooled map · [${[0, 1, 2, 3].map((i) => (i === selected ? 9 : 0)).join(", ")}] in row order`,
        art + txt(130, 187, "Input 4 × 4") + txt(340, 187, "Pooled 2 × 2"),
      );
    },
  };
  labs.tokens = {
    controls: [range("alpha", "Added count α", 0, 3, 0.25, 0)],
    run: ({ alpha }) => {
      const ps = [3, 1, 0].map((c) => (c + alpha) / (4 + 3 * alpha));
      return result(
        alpha === 1,
        `P(owl | the) = ${num(ps[2], 3)} · ${num(ps[2] * 100, 1)}%`,
        bars(["cat", "dog", "owl"], ps, 1, (n) => num(n * 100, 1) + "%"),
      );
    },
  };
  labs.attention = {
    controls: [range("t", "Temperature", 0.25, 4, 0.25, 2)],
    run: ({ t }) => {
      const raw = [1, 2, 4, 1].map((s) => Math.exp((s - 4) / t)),
        sum = raw.reduce((a, b) => a + b, 0),
        ps = raw.map((n) => n / sum);
      return result(
        ps[2] > 0.9,
        `Attention on “river” · ${num(ps[2] * 100, 1)}%`,
        bars(
          ["beside", "the", "river", "bank"],
          ps,
          1,
          (n) => num(n * 100, 1) + "%",
        ),
      );
    },
  };
  const tree = { S: ["A", "B"], A: ["C", "D"], B: ["G"], C: [], D: [], G: [] };
  function traversal(mode) {
    const queue = ["S"],
      out = [];
    while (queue.length) {
      const n = queue.shift();
      out.push(n);
      if (n === "G") break;
      if (mode === "Breadth-first") queue.push(...tree[n]);
      else queue.unshift(...tree[n]);
    }
    return out;
  }
  labs.search = {
    controls: [
      sel(
        "mode",
        "Frontier order",
        ["Depth-first", "Breadth-first"],
        "Depth-first",
      ),
      range("visit", "States visited", 1, 6, 1, 1),
    ],
    run: ({ mode, visit }) => {
      const order = traversal(mode).slice(0, visit),
        pos = {
          S: [236, 33],
          A: [154, 100],
          B: [330, 100],
          C: [84, 176],
          D: [210, 176],
          G: [340, 176],
        };
      const edges = Object.entries(tree)
        .flatMap(([parent, kids]) =>
          kids.map((k) => line(...pos[parent], ...pos[k], "#b8a7cf", 2)),
        )
        .join("");
      const nodes = Object.entries(pos)
        .map(
          ([k, p]) =>
            dot(
              ...p,
              19,
              order.includes(k) ? (k === "G" ? mint : purple) : "#ddd4e8",
            ) + txt(...p, k, 15, order.includes(k) ? "white" : ink),
        )
        .join("");
      return result(
        mode === "Breadth-first" && order.includes("G"),
        `Visit order · ${order.join(" → ")}`,
        edges + nodes,
      );
    },
  };
  labs.cost = {
    controls: [range("toll", "Direct edge cost", 1, 10, 1, 2)],
    run: ({ toll }) => {
      const path = toll < 5 ? "Direct path" : toll > 5 ? "Detour" : "Tie";
      const pos = [
        [76, 145],
        [240, 40],
        [404, 145],
      ];
      return result(
        toll > 5,
        `${path} · Minimum cost ${Math.min(5, toll)}`,
        line(...pos[0], ...pos[2], toll <= 5 ? mint : "#c9bdd8", 4) +
          line(...pos[0], ...pos[1], toll >= 5 ? mint : "#c9bdd8", 4) +
          line(...pos[1], ...pos[2], toll >= 5 ? mint : "#c9bdd8", 4) +
          pos
            .map(
              (p, i) =>
                dot(...p, 21, purple) +
                txt(...p, ["S", "A", "G"][i], 16, "white"),
            )
            .join("") +
          txt(145, 78, 2) +
          txt(330, 78, 3) +
          txt(235, 169, toll),
      );
    },
  };
  labs.reward = {
    controls: [range("g", "Discount γ", 0, 1, 0.05, 0.25)],
    run: ({ g }) =>
      result(
        g > 0.5,
        `Immediate return 4 · Delayed return ${num(8 * g)}`,
        bars(["Now", "One step"], [4, 8 * g], 8, (n) => num(n)),
      ),
  };
  labs.explore = {
    controls: [range("e", "Exploration probability ε", 0, 1, 0.05, 0.6)],
    run: ({ e }) => {
      const ps = [1 - e + e / 4, e / 4, e / 4, e / 4];
      return result(
        e === 0.2,
        `Each non-greedy action · ${num(e * 25, 2)}%`,
        bars(
          ["Best", "Action B", "Action C", "Action D"],
          ps,
          1,
          (n) => num(n * 100, 2) + "%",
        ),
      );
    },
  };
  labs.threshold = {
    controls: [range("t", "Positive threshold", 0, 1, 0.05, 0.75)],
    run: ({ t }) => {
      const cases = [
        [0.12, 0],
        [0.3, 0],
        [0.46, 1],
        [0.58, 0],
        [0.72, 1],
        [0.94, 1],
      ];
      const fn = cases.filter(([s, l]) => s < t && l === 1).length,
        fp = cases.filter(([s, l]) => s >= t && l === 0).length;
      return result(
        !fn && fp === 1,
        `False negatives ${fn} · False positives ${fp}`,
        line(43, 110, 435, 110, "#b1a5c0") +
          cases
            .map(
              ([s, l]) =>
                dot(43 + s * 392, 110, 9, l ? mint : peach) +
                txt(43 + s * 392, 142, s, 12),
            )
            .join("") +
          line(43 + t * 392, 46, 43 + t * 392, 127, purple, 3) +
          txt(60 + Math.min(0.92, t) * 365, 29, "Threshold") +
          txt(
            240,
            180,
            "Teal = actual positive   ·   Orange = actual negative",
          ),
      );
    },
  };
  labs.groups = {
    controls: [range("a", "Group A share (%)", 10, 95, 5, 50)],
    run: ({ a }) => {
      const overall = a * 0.95 + (100 - a) * 0.55;
      return result(
        a === 90,
        `Overall accuracy ${num(overall)}% · Group B accuracy 55%`,
        bars(
          ["Group A", "Group B", "Overall"],
          [95, 55, overall],
          100,
          (n) => num(n) + "%",
        ),
      );
    },
  };
  window.labs = labs;
})();
