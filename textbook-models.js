/* Geometry uses each textbook lab's calculation, just like its text readout. */
(() => {
  const show = (id, description, draw) =>
    registerLessonModel(id, description, (d, values) =>
      draw(d, labs[id].calculate(values), values),
    );
  const pct = (x) => Math.round(100 * x) + "%";

  show(
    "agent-policy",
    [
      "A greenhouse agent and its lane",
      "Rose cubes are obstructions left behind. The green marker shows a successful clearing action.",
      "Try a different policy on the same lane, then change the lane while keeping the policy fixed.",
    ],
    (d, data) => {
      d.floor(-3.3, 3.4, -1.7, 1.7, 0.5);
      d.block(-2.7, 0, 0.48, 0.75, 0.45, "violet");
      d.label([-2.7, 0, 0.63], "Cart");
      d.line(
        [
          [-2.4, 0, 0.2],
          [-1.7, 0, 0.2],
        ],
        "#e2c4ff",
        3,
      );
      data.blocked.forEach((blocked, i) => {
        const x = i * 1.4 - 1.3;
        const cleared = blocked && data.actions[i];
        d.block(x, 0, 1.17, 1.3, 0.15, cleared ? "mint" : "muted");
        if (blocked && !cleared) d.block(x, 0, 0.66, 0.66, 0.74, "rose");
        if (data.actions[i] && !blocked) d.point([x, 0, 0.23], "#ffd693", 6);
        d.label(
          [x, 0, blocked && !cleared ? 0.94 : 0.37],
          cleared
            ? "Cleared"
            : blocked
              ? "Blocked"
              : data.actions[i]
                ? "Attempt"
                : "Skip",
        );
      });
    },
  );

  show(
    "local-peaks",
    [
      "A two-peak terrain",
      "The middle ridge is the set of valid states. Gold shows the uphill route.",
      "Tap a ridge marker or adjust the starting position. Compare which peak each start reaches.",
    ],
    (d, { heights, route, at }) => {
      d.floor(-4.6, 4.6, -1.7, 1.7, 1);
      const ridge = (i, y) => [
        i - 4,
        y,
        heights[i] * 0.29 * Math.exp(-0.5 * y * y),
      ];
      for (let i = 0; i < heights.length - 1; i++)
        for (let row = -3; row < 3; row++) {
          const y = row / 2,
            next = y + 0.5;
          d.face(
            [ridge(i, y), ridge(i + 1, y), ridge(i + 1, next), ridge(i, next)],
            row % 2 ? "#7354ac" : "#644c9d",
            "#ae91dd",
          );
        }
      if (route.length > 1)
        d.line(
          route.map((i) => [i - 4, 0, heights[i] * 0.29 + 0.07]),
          "#ffd693",
          4,
        );
      heights.forEach((h, i) => {
        d.block(
          i - 4,
          0,
          0.35,
          0.42,
          0.065,
          route.includes(i) ? "gold" : "violet",
          { start: i + 1 },
          h * 0.29,
        );
        d.label(
          [i - 4, 0, h * 0.29 + 0.24],
          i === at ? `Stop · ${h}` : String(i + 1),
        );
      });
    },
  );

  show(
    "action-plans",
    [
      "A parcel, a door, and a depot",
      "The violet cart changes position only after driving. The rose door rises while closed.",
      "Build a prefix, then try an action. A blocked action leaves the scene as it was.",
    ],
    (d, { after }) => {
      d.floor(-3.5, 3.5, -2, 2, 0.5);
      d.block(-2.4, 0, 1.3, 1.45, 0.15, "muted");
      d.block(2.4, 0, 1.3, 1.45, 0.15, "mint");
      const cart = after.depot ? 1.55 : -1.55;
      d.block(cart, -0.12, 0.95, 0.86, 0.45, "violet");
      d.block(
        0,
        after.open ? 1.2 : 0,
        0.32,
        1.55,
        1.4,
        after.open ? "muted" : "rose",
      );
      d.block(
        after.parcel === "store" ? -2.4 : after.parcel === "depot" ? 2.4 : cart,
        0,
        0.42,
        0.44,
        0.43,
        "gold",
        null,
        after.parcel === "held" ? 0.45 : 0.16,
      );
      d.label([-2.4, -1.25, 0], "Store");
      d.label([2.4, -1.25, 0], "Depot");
      d.label(
        [0, after.open ? 1.2 : 0, 1.66],
        after.open ? "Door open" : "Door closed",
      );
      d.label([cart, -0.15, after.parcel === "held" ? 1.04 : 0.67], "Cart");
    },
  );

  show(
    "bayes-network",
    [
      "A fault with two sensor children",
      "Block height at the center shows the fault posterior. Violet and gold mark quiet and alert reports.",
      "Change the prior and the reports. Compare the update produced by each sensor.",
    ],
    (d, { a, b, posterior }) => {
      d.floor(-2.8, 2.8, -1.8, 2.2);
      d.line(
        [
          [-1.8, 1.3, 0.1],
          [0, -0.9, 0.1],
          [1.8, 1.3, 0.1],
        ],
        "#c9b6ee",
        3,
      );
      for (const [report, x, name] of [
        [a, -1.8, "A"],
        [b, 1.8, "B"],
      ]) {
        d.block(
          x,
          1.3,
          1.05,
          1.0,
          report === "Alert" ? 1.15 : 0.25,
          report === "Alert" ? "gold" : "violet",
        );
        d.label(
          [x, 1.3, report === "Alert" ? 1.39 : 0.49],
          `${name} · ${report}`,
        );
      }
      const height = 0.12 + posterior * 2;
      d.block(0, -0.9, 1.06, 1.02, height, "mint");
      d.label([0, -0.9, height + 0.22], `Fault · ${pct(posterior)}`);
    },
  );

  show(
    "hidden-state",
    [
      "A belief updated through time",
      "Each pair compares the predicted (violet) and filtered (mint) occupancy probabilities.",
      "Try a motion reading followed by a quiet reading, then keep both readings the same.",
    ],
    (d, { trace }) => {
      d.floor(-2.5, 2.5, -1.9, 2.05, 0.5);
      trace.forEach(({ reading, predicted, posterior }, i) => {
        const x = -1.25 + i * 2.5;
        d.block(x, -0.65, 0.81, 0.85, 2.1 * predicted, "violet");
        d.block(x, 0.65, 0.81, 0.85, 2.1 * posterior, "mint");
        d.label([x, -0.65, 2.1 * predicted + 0.21], pct(predicted));
        d.label([x, 0.65, 2.1 * posterior + 0.21], pct(posterior));
        d.label([x, 1.8, 0], `${i + 1} · ${reading}`);
      });
    },
  );

  show(
    "decision-split",
    [
      "A moving split through the training rows",
      "The gold plane is the height cutoff. Class 0 and class 1 are shown in separate rows.",
      "Move the cutoff until neither child mixes classes. Check its information gain in the readout.",
    ],
    (d, { cut, seedlings }) => {
      d.floor(-3.5, 3.9, -1.8, 1.8, 1);
      seedlings.forEach(([height, label]) => {
        const x = height - 4,
          y = label ? 0.72 : -0.72;
        d.block(x, y, 0.6, 0.6, 0.72, label ? "mint" : "violet");
        d.label([x, y, 0.93], height + " cm");
      });
      const x = cut - 3.58;
      d.face(
        [
          [x, -1.4, 0],
          [x, 1.4, 0],
          [x, 1.4, 1.55],
          [x, -1.4, 1.55],
        ],
        "#edb76e45",
        "#ffd693",
      );
      d.label([x, -1.41, 1.77], `Cutoff ${cut}`);
      d.label([-3.25, -0.72, 0.04], "Class 0");
      d.label([-3.25, 0.72, 0.04], "Class 1");
    },
  );

  show(
    "stereo-depth",
    [
      "Two cameras looking at the same point",
      "Violet and mint rays join the camera centers to the same gold point. The readout gives disparity in pixels.",
      "Change depth at a fixed baseline. One axis is visually widened to make the camera separation legible.",
    ],
    (d, { depth, baseline }) => {
      d.floor(-2, 2, -2.9, 3.7, 1);
      const left = [-baseline * 3.3, -2.15, 0.56],
        right = [baseline * 3.3, -2.15, 0.56];
      const point = [0, -2.15 + depth * 0.89, 1.29];
      for (const [position, name, color, ink] of [
        [left, "Left", "violet", "#d0b4ff"],
        [right, "Right", "mint", "#82e5c8"],
      ]) {
        d.line([position, point], ink, 2);
        d.block(position[0], position[1], 0.37, 0.45, 0.56, color);
        d.label([position[0], position[1] - 0.28, 0.78], name);
      }
      d.point(point, "#ffd693", 7);
      d.label([point[0], point[1], point[2] + 0.24], `Point · ${depth} m`);
      d.line([[point[0], point[1], 0], point], "#f1c889", 1.5);
    },
  );

  show(
    "robot-arm",
    [
      "A two-joint robot above an obstacle",
      "Gold is the tool tip. The ring marks the obstacle boundary. The violet or rose links show the current pose.",
      "Move either joint, then orbit the workspace. Use the signed clearance to tell contact from a safe pose.",
    ],
    (d, { joint, end, obstacle, radius, clearance }) => {
      d.floor(-2.65, 2.95, -2.8, 2.85, 0.5);
      const perimeter = Array.from({ length: 25 }, (_, i) => {
        const angle = (i * Math.PI) / 12;
        return [
          obstacle[0] + Math.cos(angle) * radius,
          obstacle[1] + Math.sin(angle) * radius,
          0.25,
        ];
      });
      d.face(perimeter, "#a65378", "#f4a5bc");
      d.line(perimeter, "#f4a5bc", 2.5);
      const elbow = [...joint, 0.38],
        tip = [...end, 0.38],
        base = [0, 0, 0.38];
      d.line([base, elbow, tip], clearance > 0 ? "#c5a6ff" : "#f193b4", 7);
      d.point(base, "#f1e6ff", 5);
      d.point(elbow, "#f1e6ff", 6);
      d.point(tip, "#ffd693", 7);
      d.label([tip[0], tip[1], 0.59], "Tool tip");
      d.label([obstacle[0], obstacle[1], 0.52], "Obstacle");
    },
  );
})();
