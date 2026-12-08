/* Original decorative course diagrams. Each SVG resizes with its course banner. */
(() => {
  "use strict";

  const line = (x1, y1, x2, y2, color, width = 1, extra = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
  const circle = (x, y, r, fill, extra = "") =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const rect = (x, y, w, h, fill, extra = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const path = (d, fill, stroke, width = 1, extra = "") =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;

  function foundations() {
    const ink = "#397c75";
    const cube = (x, y, top, left, right, size = 18) => {
      const half = size / 2;
      return `<g transform="translate(${x},${y})" stroke="${ink}" stroke-width=".95" stroke-linejoin="round">
        <path d="M0 0l${size} -${half} ${size} ${half} -${size} ${half}z" fill="${top}"/>
        <path d="M0 0v${size}l${size} ${half}v-${size}z" fill="${left}"/>
        <path d="M${size} ${half}l${size} -${half}v${size}l-${size} ${half}z" fill="${right}"/>
        </g>`;
    };
    let marks = path(
      "M55 88l78-39m-40 62 100-50m-20 47 57-28M84 57l98 49m-75-62 117 58",
      "none",
      "#7eb5a9",
      0.7,
      'stroke-dasharray="2 3"',
    );
    const heights = [
      [1, 2, 1],
      [2, 3, 2],
      [1, 2, 1],
    ];
    const colors = [
      ["#b8e4d5", "#80bfae", "#5aab9c"],
      ["#a4ddcd", "#6dbda8", "#409e91"],
      ["#c6eddf", "#8acdb7", "#65b3a1"],
    ];
    for (let depth = 0; depth <= 4; depth++) {
      for (let row = 0; row < 3; row++) {
        const col = depth - row;
        if (col < 0 || col > 2) continue;
        for (let k = 0; k < heights[row][col]; k++) {
          const shades = colors[(row + col + k) % colors.length];
          marks += cube(
            135 + (col - row) * 18,
            48 + depth * 9 - k * 18,
            ...shades,
          );
        }
      }
    }
    marks += cube(218, 65, "#d3ecdf", "#abd5c3", "#90c6b4", 7);
    marks += cube(85, 39, "#e2f2e9", "#b7dbca", "#a3d2bf", 6);
    return marks;
  }

  function regression() {
    const ink = "#a44228";
    const transformY = (x) => 111 - 0.34 * x;
    const offsets = [
      -5, 12, -12, 8, 10, -7, 13, -3, 4, -13, 1, -8, 8, -4, -12, 4, 7, -8, 4,
      13,
    ];
    let diagram = path("M60 16v88h207", "none", "#b68c6d", 0.95);
    diagram += path(
      "M69 81L251 19v17L69 98z",
      "#efbc9e",
      "none",
      0,
      'opacity=".5"',
    );
    for (let n = 0; n < offsets.length; n++) {
      const x = 72 + n * 9.1;
      const y = transformY(x) + offsets[n];
      diagram += line(
        x,
        transformY(x),
        x,
        y,
        ink,
        0.8,
        'opacity=".48" stroke-dasharray="2 2"',
      );
      diagram += circle(
        x,
        y,
        n % 4 === 0 ? 3.6 : 2.9,
        n % 3 === 0 ? "#f9e3d3" : "#cb7754",
        `stroke="${ink}" stroke-width=".9"`,
      );
    }
    for (let x = 78; x < 260; x += 18)
      diagram += line(x, 104, x, 107, "#bb9476", 0.7);
    for (let y = 25; y < 104; y += 15)
      diagram += line(57, y, 60, y, "#bb9476", 0.7);
    return diagram + line(65, transformY(65), 255, transformY(255), ink, 1.85);
  }

  function neural() {
    const layers = [
      [36, 64, 92],
      [20, 49, 78, 107],
      [28, 64, 100],
      [48, 80],
    ];
    const xs = [83, 133, 184, 235];
    let edges = "";
    let nodes = "";
    const tints = ["#c6b6e9", "#a78cd4", "#9673ca", "#d4c5eb"];
    layers.forEach((ys, layer) => {
      ys.forEach((y, i) => {
        if (layer) {
          layers[layer - 1].forEach((prev, j) => {
            const strong = (i + j) % 3 === 0;
            edges += line(
              xs[layer - 1],
              prev,
              xs[layer],
              y,
              strong ? "#7d5db4" : "#a894c7",
              strong ? 1.4 : 0.85,
            );
          });
        }
        nodes += circle(
          xs[layer],
          y,
          5.7,
          tints[layer],
          'stroke="#74549f" stroke-width="1.1"',
        );
        nodes += circle(
          xs[layer] - 1.2,
          y - 1.2,
          1.25,
          "#efebfb",
          'opacity=".8"',
        );
      });
    });
    return edges + nodes;
  }

  function vision() {
    const image = [
      "1100000000",
      "1210000000",
      "1110000010",
      "0000010110",
      "0000121121",
      "0001232232",
      "0012333343",
      "0123334444",
    ];
    const tones = ["#cbe8f1", "#a6cfe4", "#82b7d6", "#6396bc", "#477da8"];
    let diagram = "";
    image.forEach((row, y) =>
      [...row].forEach((value, x) => {
        diagram += rect(74 + x * 10.7, 21 + y * 10.7, 10.5, 10.5, tones[value]);
      }),
    );
    diagram += rect(
      74,
      21,
      107,
      85.6,
      "none",
      'stroke="#5988a3" stroke-width=".9"',
    );
    diagram += path(
      "M127.5 42.4L211 45m-83.5 29.5L211 80",
      "none",
      "#476e9c",
      1,
      'stroke-dasharray="3 3"',
    );
    diagram += rect(
      106,
      42.4,
      32.1,
      32.1,
      "none",
      'stroke="#315b83" stroke-width="2.2"',
    );
    [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach((i) => {
      const colors = ["#b7d6e8", "#87afcd", "#5e84aa"];
      diagram += rect(
        210 + (i % 3) * 12,
        44 + Math.floor(i / 3) * 12,
        11.6,
        11.6,
        colors[i % 3],
      );
    });
    return (
      diagram +
      rect(210, 44, 36, 36, "none", 'stroke="#416d91" stroke-width="1.25"')
    );
  }

  function language() {
    const matrix = [
      [5, 0, 0, 0, 0, 0],
      [3, 5, 0, 0, 0, 0],
      [1, 4, 5, 0, 0, 0],
      [2, 1, 4, 4, 0, 0],
      [1, 2, 5, 1, 3, 0],
      [2, 1, 1, 3, 1, 5],
    ];
    const tones = [
      "#f5dfcc",
      "#edc4af",
      "#dfa995",
      "#ca877b",
      "#b76d67",
      "#98535c",
    ];
    let diagram = "";
    matrix.forEach((row, y) => {
      diagram += rect(
        100,
        32 + y * 12.5,
        17,
        4.5,
        tones[2 + (y % 4)],
        'rx="2.25"',
      );
      diagram += rect(
        127 + y * 13.5,
        17,
        4.5,
        6,
        tones[2 + (y % 4)],
        'rx="2.25"',
      );
      row.forEach((strength, x) => {
        diagram += rect(
          123 + x * 13.5,
          28 + y * 12.5,
          12.4,
          11.4,
          tones[strength],
          'rx=".8"',
        );
      });
    });
    diagram += path("M95 28h-5v74h5m113-74h5v74h-5", "none", "#ab7b75", 1.1);
    return diagram;
  }

  function reinforcement() {
    let diagram = "";
    const blocks = new Set([9, 11, 16, 24, 25, 30, 33]);
    const route = [28, 21, 22, 15, 8, 1, 2, 3, 4, 5, 6];
    const cell = (n) => [97 + (n % 7) * 21, 19 + Math.floor(n / 7) * 18];
    for (let n = 0; n < 35; n++) {
      const [x, y] = cell(n);
      diagram += rect(
        x - 8.9,
        y - 7.4,
        17.8,
        14.8,
        blocks.has(n) ? "#abc18a" : "#e4edcb",
        'rx="2" stroke="#aebf8e" stroke-width=".7"',
      );
      if (blocks.has(n)) diagram += line(x - 3, y + 2, x + 3, y - 2, "#7e9969");
    }
    const points = route.map((n) => cell(n).join(",")).join(" ");
    diagram += `<polyline points="${points}" fill="none" stroke="#8a8a4b" stroke-width="1.7" stroke-dasharray="3 2" stroke-linejoin="round"/>`;
    const [sx, sy] = cell(route[0]);
    const [gx, gy] = cell(route[route.length - 1]);
    return (
      diagram +
      circle(sx, sy, 5.2, "#cf834c", 'stroke="#926642" stroke-width="1"') +
      path(`M${gx} ${gy - 6}l6 6-6 6-6-6z`, "#6d8b51", "#526f3c", 1)
    );
  }

  function responsible() {
    const samples = (mean, spread, height) => {
      const points = [];
      for (let x = 67; x <= 253; x += 2) {
        const y = 91 - height * Math.exp(-0.5 * ((x - mean) / spread) ** 2);
        points.push(`${x} ${y.toFixed(2)}`);
      }
      return points.join("L");
    };
    let diagram = "";
    const curves = [
      [139, 25, 62, "#80b1d8", "#527fa8"],
      [178, 27, 52, "#8e98d3", "#646baf"],
    ];
    for (const [mean, spread, height, fill, outline] of curves) {
      const coords = samples(mean, spread, height);
      diagram += path(
        `M67 91L${coords}L253 91Z`,
        fill,
        "none",
        0,
        'opacity=".48"',
      );
      diagram += path(`M${coords}`, "none", outline, 1.65);
    }
    diagram += line(60, 91, 261, 91, "#7994a8", 1);
    diagram += line(163, 18, 163, 99, "#55718d", 1.1, 'stroke-dasharray="3 3"');
    return diagram + path("M159 16h8l-4 5z", "#55718d", "none");
  }

  function symbolic() {
    const layers = [
      [160],
      [111, 209],
      [86, 137, 184, 235],
      [74, 102, 124, 151, 172, 198, 223, 247],
    ];
    let edges = "",
      nodes = "";
    const active = [0, 1, 2, 5];
    layers.forEach((xs, layer) => {
      const y = 20 + layer * 27;
      xs.forEach((x, i) => {
        if (layer) {
          const start = layers[layer - 1][Math.floor(i / 2)];
          edges += line(
            start,
            y - 27,
            x,
            y,
            active[layer] === i ? "#aa587d" : "#ce99af",
            active[layer] === i ? 2 : 1,
          );
        }
        const fill = active[layer] === i ? "#c16f96" : "#efd2df";
        nodes += circle(
          x,
          y,
          layer === 0 ? 6.1 : 4.8,
          fill,
          'stroke="#a56786" stroke-width="1.1"',
        );
      });
    });
    return edges + nodes;
  }

  const covers = {
    foundations: ["#ddf0e8", "#86b3a4", foundations],
    ml: ["#f9e3d4", "#c2a18b", regression],
    neural: ["#eae2f6", "#a998c1", neural],
    vision: ["#e0f0f6", "#8eafc7", vision],
    language: ["#f7e6db", "#c9a79c", language],
    rl: ["#eaf0d8", "#a7b68d", reinforcement],
    responsible: ["#e0eaf6", "#9bafc4", responsible],
    symbolic: ["#f7e4ed", "#c5a0b7", symbolic],
  };

  let nextId = 0;
  window.pathCover = (branch) => {
    const [paper, ink, draw] = Object.hasOwn(covers, branch)
      ? covers[branch]
      : covers.foundations;
    const grid = `course-paper-${++nextId}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"
      viewBox="0 0 320 124" width="100%" height="100%" style="display:block;background:${paper};overflow:hidden">
      <defs><pattern id="${grid}" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M0 16V0H16" fill="none" stroke="${ink}" stroke-width=".65" opacity=".4"/>
        <circle cx=".5" cy=".5" r=".72" fill="${ink}" opacity=".48"/>
      </pattern></defs>
      <rect x="-1000" y="-500" width="2400" height="1200" fill="${paper}"/>
      <rect x="-1000" y="-500" width="2400" height="1200" fill="url(#${grid})"/>
      ${draw()}
    </svg>`;
  };
})();
