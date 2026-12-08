// Original activities keyed to the printed chapter and section numbers of AIMA 3e.
(() => {
  const source = "https://aima.cs.berkeley.edu/3rd-ed/";
  const pick = (key, label, options) => ({
    key,
    label,
    options,
    value: options[0],
  });
  const range = (key, label, min, max, step, value) => ({
    key,
    label,
    min,
    max,
    step,
    value,
  });
  const format = (n) => Number(n.toFixed(3));
  const report = (ok, metric, rows) => ({
    ok,
    metric,
    html: `<dl class="book-readout">${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>`,
  });
  const added = [];
  function add(
    id,
    placement,
    citation,
    copy,
    recall,
    prediction,
    controls,
    calculate,
    judge,
    rows,
  ) {
    lesson(id, ...copy);
    const [branch, index, before] = placement;
    const stage = paths.find((path) => path.id === branch).stages[index];
    const at = before ? stage.lessons.indexOf(before) : stage.lessons.length;
    stage.lessons.splice(at < 0 ? stage.lessons.length : at, 0, id);
    lessons[id].level = stage.name;
    lessons[id].book = citation;
    studyRecall[id] = recall;
    studyPredictions[id] = prediction;
    labs[id] = {
      controls,
      calculate,
      run(values) {
        const data = calculate(values);
        return report(judge(values, data), data.metric, rows(data));
      },
    };
    added.push(id);
  }

  add(
    "agent-policy",
    ["foundations", 0, "vectors"],
    "§2.2–2.4",
    [
      "Choose an agent policy",
      "Compare how two policies act in a changing environment.",
      "An agent senses its environment and takes actions. A policy maps what the agent observes to a choice. Rational action depends on what the agent can observe, what it knows, and how performance is measured. A fixed action can work in one state yet waste effort in another.",
      "A greenhouse cart gets two points for clearing an obstruction and pays one point for each clearing attempt. Acting three times on two obstructions scores 4 − 3 = 1. Acting only on the two obstructed tiles scores 4 − 2 = 2.",
      "Select a policy that clears both obstructions with a score of 2 on the default lane.",
      "If a sensor falsely reports an obstruction on an empty tile, what cost can the reactive policy incur?",
      [
        "An unnecessary clearing attempt",
        "A penalty for looking ahead",
        "A change to the performance measure",
      ],
      0,
      "The policy conditions on the observation. A false positive can trigger an unnecessary action.",
    ],
    [
      "Does the same policy need to take the same action in every state?",
      "No. A policy maps each observation to an action, so choices can differ across observations.",
    ],
    "Which policy would score best if clearing an empty tile costs a point?",
    [
      pick("policy", "Policy", [
        "Always clear",
        "Clear only if blocked",
        "Never clear",
      ]),
      pick("lane", "Lane", [
        "Two obstructions",
        "Clear lane",
        "Three obstructions",
      ]),
    ],
    ({ policy, lane }) => {
      const blocked = {
        "Two obstructions": [true, false, true],
        "Clear lane": [false, false, false],
        "Three obstructions": [true, true, true],
      }[lane];
      const actions = blocked.map(
        (value) =>
          policy === "Always clear" ||
          (policy === "Clear only if blocked" && value),
      );
      const cleared = actions.filter(
        (action, i) => action && blocked[i],
      ).length;
      const spent = actions.filter(Boolean).length;
      const score = 2 * cleared - spent;
      return {
        blocked,
        actions,
        cleared,
        spent,
        score,
        metric: `Cleared ${cleared} · Attempts ${spent} · Score ${score}`,
      };
    },
    ({ lane }, d) =>
      lane === "Two obstructions" && d.cleared === 2 && d.score === 2,
    (d) =>
      d.blocked.map((blocked, i) => [
        `Tile ${i + 1}`,
        `${blocked ? "Obstruction" : "Clear"} · ${d.actions[i] ? "attempt" : "skip"}`,
      ]),
  );

  const heights = [1, 3, 5, 4, 3, 5, 7, 9, 7];
  add(
    "local-peaks",
    ["symbolic", 1, "constraints"],
    "§4.1.1",
    [
      "Escape a local maximum",
      "Choose a starting point and watch hill climbing settle.",
      "Hill climbing moves to a higher neighboring state, without keeping a frontier of alternatives. It stops when no neighbor improves the score. That makes it cheap per step, but the result depends on the starting state. Comparing runs from different starts can expose better solutions.",
      "On a ridge with heights [1, 4, 2, 6], a strict uphill walk starting at the first position stops at height 4. It cannot cross the drop to 2 to reach 6.",
      "Change the start so the greedy walk reaches height 9.",
      "A position is higher than both adjacent states. What does this establish?",
      [
        "It is globally best",
        "It is a local maximum for those moves",
        "Every starting point reaches it",
      ],
      1,
      "The claim is local to the allowed neighbors. A higher, disconnected hill can still exist.",
    ],
    [
      "Why can random restarts help a greedy ascent?",
      "Different starts sample different basins and can end at different peaks.",
    ],
    "Can the walk from position 1 reach the taller peak without ever stepping downhill?",
    [range("start", "Starting position", 1, 9, 1, 1)],
    ({ start }) => {
      let at = start - 1;
      const route = [at];
      while (true) {
        const neighbors = [at - 1, at + 1].filter(
          (i) => heights[i] > heights[at],
        );
        if (!neighbors.length) break;
        at = neighbors.reduce((a, b) => (heights[a] >= heights[b] ? a : b));
        route.push(at);
      }
      return {
        heights,
        route,
        at,
        metric: `Path ${route.map((i) => i + 1).join(" → ")} · Final height ${heights[at]}`,
      };
    },
    (_, d) => d.heights[d.at] === 9,
    (d) =>
      d.heights.map((v, i) => [
        `Position ${i + 1}`,
        `Height ${v}${d.route.includes(i) ? " · visited" : ""}`,
      ]),
  );

  add(
    "logic-models",
    ["symbolic", 0, "cost"],
    "§7.3–7.4",
    [
      "Test a logical consequence",
      "Look for a possible world that disproves a claim.",
      "A model assigns truth values to propositions. A conclusion is entailed when it is true in every model where all premises hold. One model that satisfies the premises and makes the conclusion false is enough to refute entailment.",
      "Suppose motion implies a recording, and no recording exists. Any consistent world has no motion. Switching the second premise to ‘a recording exists’ allows worlds both with motion and without it.",
      "Keep a recording present and find a countermodel to the claim that motion occurred.",
      "If A implies B and B is true, can you infer A from those statements alone?",
      ["Always", "Only if B is false", "No, A could be false while B is true"],
      2,
      "The implication rules out A true and B false. It does not prohibit B from occurring for another reason.",
    ],
    [
      "What must be true in a countermodel to entailment?",
      "All premises hold, and the conclusion is false.",
    ],
    "Could the device record even if it detected no motion?",
    [
      pick("recording", "Observed recording", ["Absent", "Present"]),
      pick("motion", "Candidate world: motion", ["Yes", "No"]),
    ],
    ({ recording, motion }) => {
      const a = motion === "Yes",
        b = recording === "Present",
        valid = !a || b;
      return {
        a,
        b,
        valid,
        counter: valid && !a,
        metric: `${valid ? "Premises hold" : "Premises conflict"} · Claim ‘motion occurred’ is ${a ? "true" : "false"}`,
      };
    },
    ({ recording }, d) => recording === "Present" && d.counter,
    (d) => [
      ["Premise", "Motion implies recording"],
      ["Motion", String(d.a)],
      ["Recording", String(d.b)],
      ["Countermodel", d.counter ? "Yes" : "No"],
    ],
  );

  const planStart = { depot: false, parcel: "store", open: false };
  const planActions = [
    {
      name: "Pick up parcel",
      valid: (s) => !s.depot && s.parcel === "store",
      change: { parcel: "held" },
      need: "Be at the store with the parcel still on the ground.",
    },
    {
      name: "Open door",
      valid: (s) => !s.depot && !s.open,
      change: { open: true },
      need: "Be on the store side with the door closed.",
    },
    {
      name: "Drive to depot",
      valid: (s) => !s.depot && s.open,
      change: { depot: true },
      need: "Start on the store side and open the door first.",
    },
    {
      name: "Release parcel",
      valid: (s) => s.depot && s.parcel === "held",
      change: { parcel: "depot" },
      need: "Reach the depot while holding the parcel.",
    },
  ];
  add(
    "action-plans",
    ["symbolic", 2],
    "§10.1–10.2",
    [
      "Trace a plan through changing states",
      "Find which action makes the next action possible.",
      "A classical planning action has preconditions and effects. Preconditions decide if an action may run. Its effects produce a new state where some facts are added and some cease to hold. A goal is a condition on the final state. A plan works only when each action is applicable in order.",
      "A cart cannot drive through a closed door. Opening the door adds the fact ‘door open’. It does not move the cart. The following drive action can move the cart when the door is open.",
      "Set up a prefix that enables ‘Release parcel’, then test that action to deliver the parcel. Try a failed attempt first.",
      "Which fact is removed by picking up a parcel?",
      [
        "The depot exists",
        "The parcel is at its previous location",
        "The destination is allowed",
      ],
      1,
      "After pickup the parcel is held, so it is no longer at the old location.",
    ],
    [
      "Why does switching ‘open door’ and ‘drive’ fail here?",
      "Driving requires the open-door fact, which has to be established before driving.",
    ],
    "What changes when you open the door? What still has to happen before delivery?",
    [
      range("step", "Prefix length (pickup → open → drive)", 0, 3, 1, 0),
      pick(
        "action",
        "Next action to test",
        planActions.map((action) => action.name),
      ),
    ],
    ({ step, action }) => {
      const before = Object.assign(
        {},
        planStart,
        ...planActions.slice(0, step).map((action) => action.change),
      );
      const attempt = planActions.find(
        (candidate) => candidate.name === action,
      );
      const valid = attempt.valid(before);
      const after = valid ? { ...before, ...attempt.change } : before;
      const parcel = {
        store: "At the store",
        held: "Held by the cart",
        depot: "Delivered",
      }[after.parcel];
      return {
        after,
        parcel,
        metric: valid
          ? `${attempt.name} applied · Parcel: ${parcel}`
          : `Action blocked · ${attempt.need}`,
      };
    },
    (_, d) => d.after.parcel === "depot",
    (d) => [
      ["Cart", d.after.depot ? "At depot" : "At store"],
      ["Parcel", d.parcel],
      ["Door", d.after.open ? "Open" : "Closed"],
    ],
  );

  add(
    "bayes-network",
    ["foundations", 1],
    "§14.2, §14.4",
    [
      "Infer from two sensor readings",
      "Update a hidden state using a small Bayesian network.",
      "A Bayesian network factors a joint distribution into conditional probabilities. Here a fault can affect two sensors. Assuming their reports are independent given fault status, the likelihood of two reports is the product of their separate likelihoods for each fault state. Normalize the two weighted likelihoods to obtain the posterior.",
      "With prior 0.1 and both sensors alerting, the fault branch weighs 0.1 × 0.8 × 0.9 = 0.072. The normal branch weighs 0.9 × 0.2 × 0.1 = 0.018. The fault posterior is 0.8.",
      "Set the prior fault rate to 35%, then alert exactly one sensor so a fault is more likely than normal.",
      "What justifies multiplying the two report likelihoods within the fault branch?",
      [
        "The readings have equal rates",
        "Conditional independence given the fault state",
        "Every alert proves a fault",
      ],
      1,
      "The model assumes independence separately within each fault state. The reports can still be dependent overall.",
    ],
    [
      "Can sensors be dependent overall even if they are independent given the fault state?",
      "Yes. The shared fault changes both sensors’ probabilities, coupling the reports when fault status is unknown.",
    ],
    "Is an alert from sensor B stronger evidence than an alert from A? Compare the true and false alert rates.",
    [
      range("prior", "Prior fault rate (%)", 10, 50, 5, 10),
      pick("a", "Sensor A (80% true, 20% false)", ["Quiet", "Alert"]),
      pick("b", "Sensor B (90% true, 10% false)", ["Quiet", "Alert"]),
    ],
    ({ prior, a, b }) => {
      const fault =
        (prior / 100) *
        (a === "Alert" ? 0.8 : 0.2) *
        (b === "Alert" ? 0.9 : 0.1);
      const normal =
        (1 - prior / 100) *
        (a === "Alert" ? 0.2 : 0.8) *
        (b === "Alert" ? 0.1 : 0.9);
      const posterior = fault / (fault + normal);
      return {
        a,
        b,
        fault,
        normal,
        posterior,
        metric: `P(fault | reports) = ${format(100 * posterior)}%`,
      };
    },
    ({ prior, a, b }, d) => prior === 35 && a !== b && d.posterior > 0.5,
    (d) => [
      ["Fault × evidence", format(d.fault)],
      ["Normal × evidence", format(d.normal)],
      ["Posterior", format(d.posterior)],
    ],
  );

  add(
    "hidden-state",
    ["rl", 1, "bellman"],
    "§15.2–15.3",
    [
      "Track a hidden state over time",
      "Predict, then correct a belief as readings arrive.",
      "Filtering estimates the current hidden state from observations so far. First propagate the last belief through a transition model. Then multiply the predicted probabilities by how likely the new reading is in each state. Normalize the weights so the new probabilities sum to one.",
      "A room is occupied with probability 0.5. It stays occupied with probability 0.8, and an empty room becomes occupied with probability 0.2. The predicted occupancy is still 0.5. A motion reading with likelihoods 0.9 and 0.1 raises the filtered probability to 0.9.",
      "Choose the two sensor readings so the first raises occupancy above 0.8 and the second takes it below 0.5.",
      "Why apply the transition before conditioning on a new reading?",
      [
        "The reading describes the new state",
        "It removes the need to normalize",
        "Transitions always divide both probabilities by two",
      ],
      0,
      "Predict where the system could be now, then use the reading to update that prediction.",
    ],
    [
      "What does a reading equally likely in both hidden states do to the predicted probability?",
      "It leaves it unchanged. Both hypotheses receive the same likelihood factor.",
    ],
    "After one motion reading, could a quiet reading make empty more likely again?",
    [
      pick("first", "First reading", ["Quiet", "Motion"]),
      pick("second", "Second reading", ["Quiet", "Motion"]),
    ],
    ({ first, second }) => {
      let posterior = 0.5;
      const trace = [first, second].map((reading) => {
        const predicted = 0.8 * posterior + 0.2 * (1 - posterior);
        const weight = reading === "Motion" ? 0.9 : 0.1;
        posterior =
          (predicted * weight) /
          (predicted * weight + (1 - predicted) * (1 - weight));
        return { reading, predicted, posterior };
      });
      return {
        trace,
        metric: `Belief 50% → ${format(100 * trace[0].posterior)}% → ${format(100 * trace[1].posterior)}%`,
      };
    },
    (_, d) => d.trace[0].posterior > 0.8 && d.trace[1].posterior < 0.5,
    (d) =>
      d.trace.flatMap((x, i) => [
        [`Step ${i + 1} · predicted`, format(x.predicted)],
        [`Step ${i + 1} · after ${x.reading}`, format(x.posterior)],
      ]),
  );

  add(
    "decision-utility",
    ["foundations", 2, "standardize"],
    "§16.1, §16.3",
    [
      "Compare expected utility",
      "Distinguish average outcomes from the value of those outcomes.",
      "A utility function maps outcomes to a scale of preference. Maximizing expected utility means averaging that utility across possible outcomes. When utility is concave, a safe prospect can have greater expected utility than a risky prospect with higher expected payoff.",
      "A safe outcome of 36 has utility √36 = 6. A fair gamble returning 100 or 0 averages 50 in payout, but its expected square-root utility is (10 + 0)/2 = 5.",
      "Make the gamble win on average payout while the safe option wins on square-root utility.",
      "Which expression is expected utility for outcomes x with probabilities p?",
      [
        "Utility of the biggest payoff",
        "Sum of p × utility(x)",
        "Utility of the average payoff in every case",
      ],
      1,
      "The function is applied to each outcome before weighting. A nonlinear function cannot generally be moved outside the average.",
    ],
    [
      "If the utility function is u(x) = x, what is expected utility?",
      "It equals the expected payout, because the utility leaves each outcome unchanged.",
    ],
    "For a fair gamble that pays either 100 or 0, which option would square-root utility prefer?",
    [range("chance", "Chance of payout (%)", 0, 100, 5, 25)],
    ({ chance }) => ({
      payout: chance,
      utility: chance / 10,
      metric: `Expected payout ${chance} · Expected utility ${chance / 10} vs. safe utility 6`,
    }),
    (_, d) => d.payout > 36 && d.utility < 6,
    (d) => [
      ["Safe payout", 36],
      ["Expected gamble payout", d.payout],
      ["Safe utility", 6],
      ["Expected gamble utility", d.utility],
    ],
  );

  const seedlings = [
    [1, 0],
    [2, 0],
    [3, 0],
    [5, 1],
    [6, 1],
    [7, 1],
  ];
  const entropy = (labels) => {
    if (!labels.length) return 0;
    const p = labels.filter(Boolean).length / labels.length;
    return p === 0 || p === 1
      ? 0
      : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
  };
  add(
    "decision-split",
    ["ml", 1, "generalization"],
    "§18.3",
    [
      "Split a decision tree node",
      "Move a cutoff and measure the uncertainty it removes.",
      "A decision tree routes examples through tests. Information gain is the parent label entropy minus the weighted child entropy. A pure child has zero entropy. A split that looks perfect on a small training sample still needs validation.",
      "A parent with three cases of each class has one bit of entropy. Splitting it into two pure children leaves zero weighted entropy, so the gain is one bit.",
      "Choose the height cutoff that maximizes information gain. Heights at the cutoff go to the left child.",
      "Why weight each child’s entropy by its fraction of the training rows?",
      [
        "A child with more rows represents more of the split's examples",
        "Entropy has no units",
        "It forces equal-sized children",
      ],
      0,
      "A split’s remaining uncertainty averages over examples, so the larger child contributes more.",
    ],
    [
      "Can a split reduce impurity on training data and still predict badly on new data?",
      "Yes. A deep tree or small sample can fit noise. Check performance on a held-out split.",
    ],
    "Where would a cutoff have to sit to leave both child groups pure?",
    [range("cut", "Seedling height cutoff (cm)", 1, 7, 1, 2)],
    ({ cut }) => {
      const left = seedlings.filter(([x]) => x <= cut),
        right = seedlings.filter(([x]) => x > cut);
      const remaining =
        (left.length * entropy(left.map(([, y]) => y)) +
          right.length * entropy(right.map(([, y]) => y))) /
        seedlings.length;
      const gain = 1 - remaining;
      return {
        cut,
        seedlings,
        left,
        right,
        gain,
        metric: `Left ${left.length} · Right ${right.length} · Gain ${format(gain)} bits`,
      };
    },
    (_, d) => d.gain === 1,
    (d) => [
      ["Left labels", d.left.map(([, y]) => y).join(", ") || "Empty"],
      ["Right labels", d.right.map(([, y]) => y).join(", ") || "Empty"],
      ["Gain (bits)", format(d.gain)],
    ],
  );

  add(
    "stereo-depth",
    ["vision", 2, "iou"],
    "§24.4",
    [
      "Recover depth from stereo disparity",
      "Move a point in space and compare two camera projections.",
      "For rectified pinhole cameras, corresponding image points differ horizontally. Disparity d = fB/Z, where f is focal length in pixels, B is baseline distance, and Z is depth. Larger disparity usually means a nearer point when calibration is fixed. Finding the correspondence is a separate problem.",
      "With focal length 100 px, baseline 0.2 m, and depth 2 m, the same point is separated by 10 px across the two images. At 4 m the separation becomes 5 px.",
      "Keep the baseline at 0.2 m and position the point so disparity is 5 pixels.",
      "At a fixed depth, what happens to disparity if you double the baseline?",
      ["It halves", "It stays fixed", "It doubles"],
      2,
      "A wider baseline makes the two viewpoints more separated, and the formula scales linearly with baseline.",
    ],
    [
      "With the same camera calibration, which of two matched points with disparities 3 px and 12 px is closer?",
      "The 12 px point. Depth is inversely proportional to disparity.",
    ],
    "If you double the depth and keep the baseline fixed, how much will disparity change?",
    [
      range("depth", "Point depth (m)", 1, 6, 0.5, 2),
      range("baseline", "Camera baseline (m)", 0.1, 0.4, 0.1, 0.2),
    ],
    ({ depth, baseline }) => ({
      depth,
      baseline,
      disparity: (100 * baseline) / depth,
      metric: `Depth ${depth} m · Baseline ${baseline} m · Disparity ${format((100 * baseline) / depth)} px`,
    }),
    ({ baseline }, d) => baseline === 0.2 && d.disparity === 5,
    (d) => [
      ["Focal length", "100 px"],
      ["Depth", d.depth + " m"],
      ["Baseline", d.baseline + " m"],
      ["Horizontal disparity", format(d.disparity) + " px"],
    ],
  );

  function distanceToSegment([x, y], [a, b], [c, d]) {
    const dx = c - a,
      dy = d - b;
    const t = Math.max(
      0,
      Math.min(1, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy)),
    );
    return Math.hypot(x - a - t * dx, y - b - t * dy);
  }
  const obstacle = [1.25, 0.12];
  const radius = 0.37;
  add(
    "robot-arm",
    ["vision", 2],
    "§25.4",
    [
      "Test a robot arm configuration",
      "Move two joints and test the whole arm for collision.",
      "Configuration space describes the robot using its joint coordinates. Here one pair of angles defines the positions of two rigid links. Each pose is collision-free only if every link clears the obstacle. A path through joint coordinates must avoid collisions along the entire motion, including between endpoints.",
      "With both angles at zero, the links extend along the positive x axis. Raising the shoulder can clear a barrier near that line. Turning only the elbow cannot fix a collision on the first link.",
      "Place the tool tip above y = 1.4 m while avoiding the obstacle with both links.",
      "Does checking two safe endpoint poses prove that moving between them is safe?",
      [
        "Yes, for rigid links",
        "No, intermediate configurations may collide",
        "Yes, if both tool tips are outside the obstacle",
      ],
      1,
      "The arm sweeps through intermediate configurations. A link can hit the obstacle even when both endpoints clear it.",
    ],
    [
      "What does a point in this arm’s configuration space represent?",
      "A pair of joint angles that fixes the positions of both links.",
    ],
    "Will bending just the elbow clear a collision between the obstacle and the first link?",
    [
      range("shoulder", "Shoulder angle (°)", -60, 90, 5, 0),
      range("elbow", "Elbow angle relative to link 1 (°)", -90, 90, 5, 0),
    ],
    ({ shoulder, elbow }) => {
      const a = (shoulder * Math.PI) / 180,
        b = ((shoulder + elbow) * Math.PI) / 180;
      const joint = [1.5 * Math.cos(a), 1.5 * Math.sin(a)];
      const end = [joint[0] + 1.2 * Math.cos(b), joint[1] + 1.2 * Math.sin(b)];
      const clearance =
        Math.min(
          distanceToSegment(obstacle, [0, 0], joint),
          distanceToSegment(obstacle, joint, end),
        ) - radius;
      return {
        joint,
        end,
        obstacle,
        radius,
        clearance,
        metric: `Tip (${format(end[0])}, ${format(end[1])}) m · ${clearance > 0 ? "Clear" : "Collision"} · clearance ${format(clearance)} m`,
      };
    },
    (_, d) => d.clearance > 0 && d.end[1] > 1.4,
    (d) => [
      ["Shoulder", "(0, 0)"],
      ["Elbow position", d.joint.map(format).join(", ")],
      ["Tip position", d.end.map(format).join(", ")],
      ["Signed clearance", format(d.clearance) + " m"],
    ],
  );

  for (const path of paths)
    path.lessons = path.stages.flatMap((stage) => stage.lessons);

  const panels = {
    "logic-models": (d) => {
      const cells = [
        [false, false],
        [false, true],
        [true, false],
        [true, true],
      ];
      return `<svg viewBox="0 0 480 205" class="plot" aria-hidden="true">
        ${cells
          .map(([motion, recording], i) => {
            const x = 15 + i * 116,
              active = d.a === motion && d.b === recording,
              valid = !motion || recording;
            return `<rect x="${x}" y="45" width="103" height="108" rx="9" fill="${active ? "#dfcbfa" : "#ede8f2"}" stroke="${active ? "#784bb5" : "#d4c6e4"}" stroke-width="${active ? 3 : 1}"/>
            <g font-size="12" text-anchor="middle" fill="#4b3979"><text x="${x + 51}" y="74">Motion: ${motion ? "yes" : "no"}</text><text x="${x + 51}" y="95">Recording: ${recording ? "yes" : "no"}</text>
              <text x="${x + 51}" y="127">${valid ? "Possible" : "Impossible"}</text></g>`;
          })
          .join("")}
        <text x="240" y="182" text-anchor="middle" fill="#4b3979" font-size="13">Possible worlds given the rule: motion implies recording</text></svg>`;
    },
    "decision-utility": (d) => {
      const labels = [
        ["Safe payout", 36, 100],
        ["Gamble payout", d.payout, 100],
        ["Safe utility", 6, 10],
        ["Gamble utility", d.utility, 10],
      ];
      return `<svg viewBox="0 0 480 210" class="plot" aria-hidden="true">${labels
        .map(([label, v, max], i) => {
          const y = 29 + i * 45;
          return `<text x="130" y="${y + 13}" text-anchor="end" fill="#4b3979" font-size="13">${label}</text>
          <rect x="144" y="${y}" width="245" height="16" rx="5" fill="#e9e2f0"/>
          <rect x="144" y="${y}" width="${(245 * v) / max}" height="16" rx="5" fill="${i % 2 ? "#7854b3" : "#258171"}"/>
          <text x="406" y="${y + 13}" fill="#4b3979" font-size="13">${v} / ${max}</text>`;
        })
        .join("")}</svg>`;
    },
  };
  for (const [id, render] of Object.entries(panels)) {
    const lab = labs[id],
      run = lab.run;
    lab.run = (values) => {
      const result = run(values);
      result.html = render(lab.calculate(values)) + result.html;
      return result;
    };
  }

  // A reference map for the entire edition, including reading-only chapters.
  const parts = [
    [
      "Agents and objectives",
      [
        [1, "Ways to study AI", ["agent-policy"]],
        [2, "Agent behavior and performance", ["agent-policy"]],
      ],
    ],
    [
      "Problem solving",
      [
        [3, "Frontiers, costs, and heuristics", ["search", "cost", "astar"]],
        [4, "Local search and optimization", ["local-peaks"]],
        [5, "Decisions against an opponent", ["minimax"]],
        [6, "Variables, domains, and constraints", ["constraints"]],
      ],
    ],
    [
      "Knowledge and planning",
      [
        [7, "Knowledge bases and entailment", ["logic-models"]],
        [8, "Objects, relations, and quantifiers", []],
        [9, "Unification and first-order inference", []],
        [10, "Preconditions, effects, and plans", ["action-plans"]],
        [11, "Planning with time and uncertainty", []],
        [12, "Representing objects and categories", []],
      ],
    ],
    [
      "Uncertainty and decision-making",
      [
        [
          13,
          "Probabilities, evidence, and Bayes’ rule",
          ["probability", "bayes"],
        ],
        [
          14,
          "Conditional independence and Bayesian networks",
          ["bayes-network"],
        ],
        [15, "Filtering a hidden state", ["hidden-state"]],
        [16, "Risk, preferences, and utility", ["decision-utility"]],
        [
          17,
          "Sequential decisions and Bellman updates",
          ["reward", "bellman", "stochastic"],
        ],
      ],
    ],
    [
      "Learning",
      [
        [
          18,
          "Decision trees and held-out evaluation",
          ["decision-split", "generalization", "selection"],
        ],
        [19, "Prior knowledge in learning", []],
        [20, "Fitting probabilistic models", []],
        [21, "Learning from experience", ["explore", "qlearning"]],
      ],
    ],
    [
      "Language, vision, and robots",
      [
        [22, "Probability models for text", ["tokens"]],
        [23, "Language structure and communication", []],
        [24, "Image formation, filters, and depth", ["edges", "stereo-depth"]],
        [25, "Robot configurations and motion", ["robot-arm"]],
      ],
    ],
    [
      "What AI can and should do",
      [
        [26, "Foundational and ethical questions", []],
        [27, "Directions for the field", []],
      ],
    ],
  ];
  window.schoolTextbook = { source, added, parts };
})();
