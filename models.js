/* Small 3D teaching scenes. Model coordinates are projected into Canvas 2D. */
(() => {
  const colors = {
    violet: ["#ba9cf4", "#6543a2", "#8865cb"],
    mint: ["#82e5c8", "#2a796e", "#499c89"],
    gold: ["#ffd693", "#a65d36", "#c17c4e"],
    muted: ["#6b6688", "#37334b", "#49415f"],
    rose: ["#f7a8be", "#8b466a", "#ae5984"],
  };

  const info = {
    matrix: [
      "A sheared coordinate grid",
      "Violet grid = transformed plane. Gold point = image of (1, 2).",
      "Move the shear slider and compare how the image of the vector moves along the grid.",
    ],
    descent: [
      "A two-weight loss landscape",
      "Height = loss. Gold point and trail = current weights and previous optimizer steps.",
      "Change the learning rate and step the optimizer. Rotate to see where the path crosses the slope.",
    ],
    xor: [
      "A two-input ReLU response surface",
      "Height = network score. Four marked points are the binary input corners.",
      "Change the second hidden unit’s weight and try to lower the (1, 1) corner while keeping the other positive corners high.",
    ],
    pool: [
      "A pooled feature map",
      "Violet column = input activation 9. Mint column = 9 in the pooled window.",
      "Tap an input tile or use the row and column controls. Move the feature within one window, then across its boundary.",
    ],
    causal: [
      "The attention visibility grid",
      "Rows are queries. Columns are keys. A raised tile allows that key to be seen.",
      "Tap a tile to select its query row. Switch masking on and off to inspect what a token can see.",
    ],
    cost: [
      "Two routes across a weighted graph",
      "The highlighted route has minimum cost. The raised direct edge shows the toll on the one-edge route.",
      "Increase the direct toll until the two-edge path becomes cheaper. Orbit to compare both routes.",
    ],
    bellman: [
      "A Bellman backup in two columns",
      "Left column = exit reward. Right column stacks the immediate reward and discounted next value.",
      "Change the discount until both choices have the same height. The immediate reward is the gold section.",
    ],
    threshold: [
      "Scores and a moving classification threshold",
      "The rows labeled Actual − and Actual + show the true classes. Mint columns are classified positive.",
      "Move the threshold plane across the columns and track which actual positives are missed and which negatives are flagged.",
    ],
  };

  const scenes = {
    matrix(d, { s }) {
      const at = (x, y, z = 0) => [x + s * y, y, z];
      d.floor(-5, 5, -2, 2);
      for (let i = -2; i <= 2; i++) {
        d.line([at(i, -2, 0.05), at(i, 2, 0.05)], "#a88de8", 1.5);
        d.line([at(-2, i, 0.05), at(2, i, 0.05)], "#a88de8", 1.5);
      }
      d.line(
        [
          [0, 0, 0.16],
          [1, 2, 0.16],
        ],
        "#82e5c8",
        2,
      );
      d.line([at(0, 0, 0.23), at(1, 2, 0.23)], "#ffd693", 4);
      d.point(at(1, 2, 0.26), "#ffd693", 6);
      d.label(at(1, 2, 0.59), `(${1 + 2 * s}, 2)`);
      d.label([1, 2, 0.16], s === 0 ? "" : "Input (1, 2)", "#94e2cd");
      d.label([0, -2.7, 0], "x′ = x + shear × y");
    },
    xor(d, { w }) {
      d.floor(-0.15, 2.15, -0.15, 2.15, 0.5);
      const score = (x, y) => x + y - w * Math.max(0, x + y - 1);
      const pos = (x, y) => [2 * x, 2 * y, score(x, y)];
      for (let i = 0; i < 12; i++)
        for (let j = 0; j < 12; j++) {
          const x = i / 12,
            y = j / 12,
            n = 1 / 12;
          const corners = [
            pos(x, y),
            pos(x + n, y),
            pos(x + n, y + n),
            pos(x, y + n),
          ];
          d.face(
            corners,
            score(x + n / 2, y + n / 2) >= 0.5 ? "#875ec5" : "#473c72",
            "#bca9e3",
          );
        }
      for (const x of [0, 1])
        for (const y of [0, 1]) {
          const p = pos(x, y);
          d.point(
            [p[0], p[1], p[2] + 0.04],
            x === y ? "#ffd693" : "#82e5c8",
            5,
          );
          d.label(
            [p[0], p[1], p[2] + 0.18],
            `${x},${y} → ${Number(score(x, y).toFixed(2))}`,
          );
        }
      d.label([1, -0.48, 0], "Input x₁");
      d.label([-0.55, 1, 0], "Input x₂");
    },
    pool(d, { row, col }) {
      d.floor(-3.2, 4.4, -2.35, 2.3);
      for (let r = 1; r <= 4; r++)
        for (let c = 1; c <= 4; c++) {
          const selected = r === row && c === col;
          const x = c - 3.94 + Math.floor((c - 1) / 2) * 0.18,
            y = r - 2.5 + Math.floor((r - 1) / 2) * 0.18;
          d.block(
            x,
            y,
            0.79,
            0.79,
            selected ? 1.72 : 0.12,
            selected ? "violet" : (r + c) % 2 ? "muted" : "violet",
            { row: r, col: c },
          );
          if (selected) d.label([x, y, 1.94], "9");
        }
      for (let r = 0; r < 2; r++)
        for (let c = 0; c < 2; c++) {
          const selected =
            r === Math.floor((row - 1) / 2) && c === Math.floor((col - 1) / 2);
          const x = 2.25 + c * 1.05,
            y = r * 1.05 - 0.45;
          d.block(
            x,
            y,
            0.9,
            0.9,
            selected ? 1.72 : 0.12,
            selected ? "mint" : "muted",
          );
          if (selected) d.label([x, y, 1.94], "9");
        }
      d.label([-1.3, -2.3, 0], "Input 4 × 4");
      d.label([2.7, -1.5, 0], "Max pooled 2 × 2");
    },
    causal(d, { q, mask }) {
      d.floor(-2.55, 2.55, -2.55, 2.55);
      for (let r = 1; r <= 4; r++)
        for (let c = 1; c <= 4; c++) {
          const visible = mask === "Off" || c <= r,
            x = c - 2.5,
            y = r - 2.5;
          d.block(
            x,
            y,
            0.82,
            0.82,
            visible ? 0.88 : 0.12,
            visible
              ? r === q
                ? "mint"
                : "violet"
              : r === q
                ? "rose"
                : "muted",
            { q: r },
          );
          if (r === q)
            d.label([x, y, visible ? 1.05 : 0.28], visible ? `K${c}` : "×");
        }
      d.label([0, -2.55, 0], "Keys 1–4");
      d.label([-2.55, 0.2, 0], `Selected query Q${q}`);
    },
    cost(d, { toll }) {
      d.floor(-3, 3, -2, 2);
      const s = [-2, 0, 0.15],
        a = [0, 1.8, 0.15],
        g = [2, 0, 0.15];
      const low = toll <= 5 ? "#82e5c8" : "#79718f",
        detour = toll >= 5 ? "#82e5c8" : "#79718f";
      const directHeight = toll * 0.21;
      d.line([s, [-1.45, 0, directHeight], [1.45, 0, directHeight], g], low, 5);
      d.line([s, [-1, 0.9, 0.42], a, [1, 0.9, 0.63], g], detour, 5);
      d.line(
        [
          [0, 0, 0.03],
          [0, 0, directHeight],
        ],
        "#ffd693",
        2,
      );
      d.label([0, 0, directHeight + 0.23], `Toll ${toll}`);
      d.label([-1, 0.9, 0.67], "2");
      d.label([1, 0.9, 0.88], "3");
      for (const [p, n] of [
        [s, "Start"],
        [a, "Via A"],
        [g, "Goal"],
      ]) {
        d.block(p[0], p[1], 0.4, 0.4, 0.15, "violet");
        d.label([p[0], p[1], 0.39], n);
      }
    },
    bellman(d, { g }) {
      d.floor(-2.6, 2.6, -1.65, 1.65);
      d.block(-1.15, 0, 1.25, 1.25, 1.68, "violet");
      d.block(1.15, 0, 1.25, 1.25, 0.24, "gold");
      if (g > 0) d.block(1.15, 0, 1.25, 1.25, 1.92 * g, "mint", null, 0.24);
      d.label([-1.15, 0, 1.95], "Exit · 7");
      d.label(
        [1.15, 0, 0.49 + 1.92 * g],
        `Move · ${Number((1 + 8 * g).toFixed(2))}`,
      );
      d.label([1.15, -1.15, 0], "1 + γ × 8");
    },
    threshold(d, { t }) {
      d.floor(-1.6, 1.6, -2.95, 2.95);
      const cases = labs.threshold.cases;
      cases.forEach(([score, positive]) => {
        const x = positive ? 0.73 : -0.73,
          y = (score - 0.5) * 5,
          z = score * 2.3;
        d.block(x, y, 0.6, 0.33, z, score >= t ? "mint" : "muted");
        d.label([x, y, z + 0.21], String(score));
      });
      const y = (t - 0.5) * 5;
      d.face(
        [
          [-1.42, y, 0],
          [1.42, y, 0],
          [1.42, y, 2.42],
          [-1.42, y, 2.42],
        ],
        "#ebad6540",
        "#ffd693",
      );
      d.label([0, y, 2.65], `Threshold ${t}`, "#ffd693");
      d.label([-0.77, -2.75, 0], "Actual −");
      d.label([0.77, -2.75, 0], "Actual +");
    },
  };

  function drawScene(canvas, scene, values, view) {
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    const scaleFactor = Math.min(2, devicePixelRatio || 1);
    if (!width || !height) return [];
    const pixelWidth = Math.round(width * scaleFactor),
      pixelHeight = Math.round(height * scaleFactor);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    const context = canvas.getContext("2d");
    if (!context) return [];
    context.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    context.clearRect(0, 0, width, height);
    const angle = (view.angle * Math.PI) / 180,
      pitch = (view.pitch * Math.PI) / 180;
    const cos = Math.cos(angle),
      sin = Math.sin(angle),
      tilt = Math.sin(pitch),
      up = Math.cos(pitch);
    const project = ([x, y, z]) => {
      const depth = x * sin + y * cos;
      return {
        x: x * cos - y * sin,
        y: depth * tilt - z * up,
        depth: depth * up + z * tilt,
      };
    };
    const queue = [],
      labels = [];
    const add = (points, item) =>
      queue.push({ points: points.map(project), ...item });
    const face = (points, fill, stroke, action) =>
      add(points, { type: "face", fill, stroke, action });
    const line = (points, stroke, width = 1) =>
      add(points, { type: "line", stroke, width });
    const d = {
      face,
      line,
      point: (point, fill, radius) =>
        add([point], { type: "point", fill, radius }),
      label: (point, text, color = "#f5ecff") =>
        labels.push({ point: project(point), text, color }),
      block(x, y, width, depth, height, color, action, bottom = 0) {
        const cx = width / 2,
          cy = depth / 2;
        const low = [
          [x - cx, y - cy, bottom],
          [x + cx, y - cy, bottom],
          [x + cx, y + cy, bottom],
          [x - cx, y + cy, bottom],
        ];
        const top = low.map(([x, y]) => [x, y, bottom + height]);
        for (let i = 0; i < 4; i++) {
          const j = (i + 1) % 4;
          face(
            [low[i], low[j], top[j], top[i]],
            colors[color][1 + (i % 2)],
            "#262033",
          );
        }
        face(top, colors[color][0], "#423654", action);
      },
      floor(x0, x1, y0, y1, grid = 1) {
        const corner = [
          [x0, y0, -0.025],
          [x1, y0, -0.025],
          [x1, y1, -0.025],
          [x0, y1, -0.025],
        ];
        add(corner, { type: "floor", fill: "#30283f", stroke: "#615276" });
        for (let x = Math.ceil(x0 / grid) * grid; x <= x1; x += grid)
          add(
            [
              [x, y0, 0],
              [x, y1, 0],
            ],
            { type: "floorLine", stroke: "#544665" },
          );
        for (let y = Math.ceil(y0 / grid) * grid; y <= y1; y += grid)
          add(
            [
              [x0, y, 0],
              [x1, y, 0],
            ],
            { type: "floorLine", stroke: "#544665" },
          );
      },
    };
    scene(d, values);
    const bounds = [
      ...queue.flatMap((item) => item.points),
      ...labels.map((item) => item.point),
    ];
    const xs = bounds.map((p) => p.x),
      ys = bounds.map((p) => p.y);
    const minX = Math.min(...xs),
      maxX = Math.max(...xs),
      minY = Math.min(...ys),
      maxY = Math.max(...ys);
    const scale =
      Math.min(
        (width - 48) / Math.max(1, maxX - minX),
        (height - 47) / Math.max(1, maxY - minY),
      ) * view.zoom;
    const place = (p) => [
      width / 2 + (p.x - (minX + maxX) / 2) * scale,
      height / 2 + (p.y - (minY + maxY) / 2) * scale,
    ];
    const depth = (item) =>
      item.points.reduce((sum, p) => sum + p.depth, 0) / item.points.length;
    const floor = (item) => item.type.startsWith("floor");
    queue.sort(
      (a, b) => Number(floor(b)) - Number(floor(a)) || depth(a) - depth(b),
    );
    const hit = [];
    for (const item of queue) {
      const path = item.points.map(place);
      if (item.type === "point") {
        context.beginPath();
        context.arc(...path[0], item.radius, 0, 2 * Math.PI);
      } else {
        context.beginPath();
        context.moveTo(...path[0]);
        for (const p of path.slice(1)) context.lineTo(...p);
        if (item.type === "face" || item.type === "floor") context.closePath();
      }
      if (item.fill) {
        context.fillStyle = item.fill;
        context.fill();
      }
      if (item.stroke) {
        context.strokeStyle = item.stroke;
        context.lineWidth = item.width || 0.85;
        context.stroke();
      }
      if (item.action) hit.push({ path, action: item.action });
    }
    context.font = "600 12px system-ui";
    context.textBaseline = "middle";
    context.textAlign = "center";
    for (const { point, text, color } of labels) {
      const [x, y] = place(point);
      context.strokeStyle = "#272034";
      context.lineWidth = 4;
      context.lineJoin = "round";
      context.strokeText(text, x, y);
      context.fillStyle = color;
      context.fillText(text, x, y);
    }
    return hit.reverse();
  }

  function inside([x, y], polygon) {
    let hits = 0;
    for (let i = 0; i < polygon.length; i++) {
      const [ax, ay] = polygon[i],
        [bx, by] = polygon[(i + 1) % polygon.length];
      if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax)
        hits++;
    }
    return hits % 2 === 1;
  }

  function mountModel(canvas, id, getValues, onPick) {
    const root = canvas.closest(".model-viewer");
    const sliders = [...root.querySelectorAll("[data-camera]")];
    const defaultView =
      id === "xor"
        ? { angle: 24, pitch: 65, zoom: 1 }
        : { angle: 32, pitch: 34, zoom: 1 };
    let view = { ...defaultView },
      frame,
      hit = [],
      gesture = null;
    function draw() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (id === "descent")
          drawLossSurface(canvas, { ...getValues(), ...view });
        else hit = drawScene(canvas, scenes[id], getValues(), view);
      });
    }
    function sync() {
      sliders.forEach((slider) => {
        slider.value = view[slider.dataset.camera];
      });
      draw();
    }
    function rotate(dx, dy) {
      view.angle = ((view.angle + dx + 540) % 360) - 180;
      view.pitch = Math.max(12, Math.min(82, view.pitch + dy));
      sync();
    }
    sliders.forEach((slider) =>
      slider.addEventListener("input", () => {
        view[slider.dataset.camera] = Number(slider.value);
        draw();
      }),
    );
    root.querySelector("[data-reset-view]").onclick = () => {
      view = { ...defaultView };
      sync();
    };
    canvas.onpointerdown = (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      gesture = {
        x: event.clientX,
        y: event.clientY,
        px: event.clientX,
        py: event.clientY,
        moved: false,
      };
      canvas.setPointerCapture(event.pointerId);
    };
    canvas.onpointermove = (event) => {
      if (!gesture || !event.isPrimary) return;
      if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 5)
        gesture.moved = true;
      if (!gesture.moved) return;
      rotate(
        (event.clientX - gesture.px) * 0.55,
        (event.clientY - gesture.py) * 0.38,
      );
      gesture.px = event.clientX;
      gesture.py = event.clientY;
    };
    canvas.onpointerup = (event) => {
      if (gesture && !gesture.moved && event.isPrimary) {
        const bounds = canvas.getBoundingClientRect();
        const picked = hit.find((item) =>
          inside(
            [event.clientX - bounds.left, event.clientY - bounds.top],
            item.path,
          ),
        );
        if (picked) onPick(picked.action);
      }
      gesture = null;
    };
    canvas.onpointercancel = () => {
      gesture = null;
    };
    canvas.onkeydown = (event) => {
      const directions = {
        ArrowLeft: [-12, 0],
        ArrowRight: [12, 0],
        ArrowUp: [0, 6],
        ArrowDown: [0, -6],
      };
      if (!Object.hasOwn(directions, event.key)) return;
      event.preventDefault();
      rotate(...directions[event.key]);
    };
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    sync();
    return {
      draw,
      destroy() {
        observer.disconnect();
        cancelAnimationFrame(frame);
      },
    };
  }

  function registerLessonModel(id, description, render) {
    info[id] = description;
    scenes[id] = render;
  }
  Object.assign(window, { modelInfo: info, mountModel, registerLessonModel });
})();
