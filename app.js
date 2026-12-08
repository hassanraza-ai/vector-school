(() => {
  "use strict";
  const repo = "https://github.com/hassanraza-ai/vector-school";
  const key = "vector-school.progress.v1";
  const icons = {
    studio:
      '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    paths:
      '<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M5 8.5v2a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-2M12 13.5v2"/>',
    labs: '<path d="M9 3h6m-5 0v6L4.5 18a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3M8 14h8"/>',
    library:
      '<path d="M3 4.5q4-2 9 1 5-3 9-1v15q-4-2-9 1-5-3-9-1zM12 5.5v15"/>',
    progress: '<path d="M4 3v17h17M8 16v-5m5 5V6m5 10V9"/>',
    github:
      '<path fill="currentColor" stroke="none" d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.64-1.24-1.64-1.01-.7.08-.68.08-.68 1.12.08 1.7 1.14 1.7 1.14 1 1.7 2.6 1.21 3.24.93.1-.73.39-1.22.7-1.5-2.48-.29-5.09-1.25-5.09-5.54 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.15-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3.01 0 4.3-2.62 5.25-5.11 5.53.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/>',
    cube: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
    play: '<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
    rotate: '<path d="M20 8a8 8 0 1 0 .3 7M20 3v5h-5"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    external:
      '<path d="M14 4h6v6m0-6-9 9M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20v-1a7 7 0 0 1 14 0v1"/>',
    save: '<path d="M5 19h14a2 2 0 0 0 2-2v-4l-3-8H6l-3 8v4a2 2 0 0 0 2 2ZM3 13h5l1 2h6l1-2h5"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    book: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18m3-13h5"/>',
    layers: '<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  };
  const icon = (n) =>
    `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[n] || ""}</svg>`;
  const names = {
    studio: "Learning studio",
    models: "3D models",
    review: "Review",
    paths: "Learning paths",
    labs: "Interactive labs",
    library: "Resource library",
    textbook: "Textbook companion",
    projects: "Projects",
    progress: "My progress",
  };
  const ids = paths.flatMap((path) => path.lessons);
  const pathOf = (id) => paths.find((p) => p.lessons.includes(id));
  const getPath = (id) => paths.find((p) => p.id === id);
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  let saved = true,
    notice = "",
    restoreFocus = false,
    heroObserver = null,
    drawing = 0,
    heroAngle = 32,
    modelViewer = null;
  const day = 24 * 60 * 60 * 1000;
  const reviewIntervals = [3, 7, 14, 30];
  const empty = () => ({ version: 1, records: {}, projects: {}, last: null });
  function normalize(raw) {
    if (
      !raw ||
      raw.version !== 1 ||
      !raw.records ||
      typeof raw.records !== "object" ||
      Array.isArray(raw.records)
    )
      throw Error("Unsupported progress file.");
    const result = empty();
    for (const id of ids) {
      const r = raw.records[id];
      if (!r || typeof r !== "object") continue;
      const answer =
        Number.isInteger(r.answer) &&
        r.answer >= 0 &&
        r.answer < lessons[id].answers.length
          ? r.answer
          : null;
      result.records[id] = {
        explored: r.explored === true,
        passed: r.passed === true,
        tab: ["theory", "experiment", "checkpoint"].includes(r.tab)
          ? r.tab
          : "theory",
        answer,
        values: cleanValues(id, r.values),
        prediction:
          typeof r.prediction === "string" ? r.prediction.slice(0, 800) : "",
        review:
          r.explored === true && r.passed === true
            ? cleanReview(r.review)
            : null,
      };
    }
    for (const path of paths) {
      const draft = raw.projects?.[path.id];
      if (!draft || typeof draft !== "object") continue;
      const checked = schoolProjects[path.id].criteria.map(
        (_, i) => draft.checked?.[i] === true,
      );
      const notes =
        typeof draft.notes === "string" ? draft.notes.slice(0, 10000) : "";
      result.projects[path.id] = {
        checked,
        notes,
        legacyComplete:
          draft.legacyComplete === true ||
          (draft.legacyComplete === undefined &&
            Boolean(notes.trim()) &&
            checked.every(Boolean)),
        workshop: draft.workshop
          ? restoreWorkshop(schoolProjects[path.id], draft.workshop)
          : null,
      };
    }
    if (ids.includes(raw.last) && result.records[raw.last])
      result.last = raw.last;
    return result;
  }
  function cleanReview(review) {
    const time = (value) => (Number.isFinite(value) && value >= 0 ? value : 0);
    return {
      due: time(review?.due),
      updated: time(review?.updated),
      streak: Number.isInteger(review?.streak)
        ? Math.min(4, Math.max(0, review.streak))
        : 0,
    };
  }
  function ensureReview(id) {
    if (done(id) && !state.records[id].review) {
      const now = Date.now();
      state.records[id].review = { due: now + day, updated: now, streak: 0 };
    }
  }
  function mergeReview(record, other) {
    if (
      other.review &&
      (!record.review || other.review.updated > record.review.updated)
    )
      record.review = other.review;
  }
  function dueReviews() {
    const now = Date.now();
    return ids
      .filter((id) => done(id) && (state.records[id].review?.due ?? 0) <= now)
      .sort(
        (a, b) =>
          (state.records[a].review?.due ?? 0) -
          (state.records[b].review?.due ?? 0),
      );
  }
  function defaults(id) {
    return {
      ...Object.fromEntries(labs[id].controls.map((c) => [c.key, c.value])),
      ...structuredClone(labs[id].extra || {}),
    };
  }
  function cleanValues(id, source) {
    const v = defaults(id);
    if (!source || typeof source !== "object") return v;
    for (const c of labs[id].controls) {
      const n = source[c.key];
      if (c.options) {
        if (c.options.includes(n)) v[c.key] = n;
      } else if (Number.isFinite(n) && n >= c.min && n <= c.max)
        v[c.key] = Number(
          (c.min + Math.round((n - c.min) / c.step) * c.step).toFixed(5),
        );
    }
    if (id === "descent") {
      const point = (p) =>
        p &&
        Number.isFinite(p.x) &&
        Number.isFinite(p.y) &&
        Math.abs(p.x) <= 2 &&
        Math.abs(p.y) <= 2;
      if (point(source)) {
        v.x = source.x;
        v.y = source.y;
        v.steps = Math.max(
          0,
          Math.min(1000000, Math.floor(Number(source.steps) || 0)),
        );
        v.trail = (Array.isArray(source.trail) ? source.trail : [])
          .slice(-100)
          .filter(point)
          .map((p) => ({ x: p.x, y: p.y }));
      }
    }
    return v;
  }
  function read() {
    const raw = localStorage.getItem(key);
    return raw ? normalize(JSON.parse(raw)) : empty();
  }
  let state;
  try {
    state = read();
  } catch {
    state = empty();
    saved = false;
    notice =
      "Local progress could not be read. You can export your work from My progress.";
  }
  function persist(editedProjects = []) {
    try {
      // Keep achievements earned in a second tab between storage events.
      let previous;
      try {
        previous = read();
      } catch {
        previous = empty();
      }
      for (const [id, old] of Object.entries(previous.records)) {
        if (!state.records[id]) state.records[id] = old;
        else {
          state.records[id].explored ||= old.explored;
          state.records[id].passed ||= old.passed;
          mergeReview(state.records[id], old);
          ensureReview(id);
        }
      }
      for (const [id, draft] of Object.entries(previous.projects)) {
        if (!editedProjects.includes(id)) state.projects[id] = draft;
      }
      localStorage.setItem(key, JSON.stringify(state));
      saved = true;
    } catch {
      saved = false;
      notice =
        "Browser storage is unavailable. Export a backup from My progress before closing this page.";
    }
    const status = document.querySelector(".saved");
    if (status)
      status.innerHTML =
        icon("save") + (saved ? "Local progress" : "Session only");
  }
  function visit(id) {
    if (!state.records[id])
      state.records[id] = {
        explored: false,
        passed: false,
        tab: "theory",
        answer: null,
        values: defaults(id),
        prediction: "",
        review: null,
      };
    state.last = id;
    persist();
    return state.records[id];
  }
  function done(id) {
    const r = state.records[id];
    return Boolean(r?.explored && r?.passed);
  }
  const count = (p) => p.lessons.filter(done).length;
  const started = (p) => p.lessons.some((id) => state.records[id]);
  const pct = (p) => Math.round((100 * count(p)) / p.lessons.length);
  function nav(n) {
    return `<a href="#${n}" class="navlink" data-nav="${n}">${icon({ projects: "layers", models: "cube", review: "rotate", textbook: "book" }[n] || n)}${names[n]}</a>`;
  }
  document.querySelector("#shell").innerHTML =
    `<aside class="sidebar" id="sidebar"><a href="#studio" class="brand"><img src="./brand.svg" alt=""><span>Vector<span> School</span></span></a><nav aria-label="Main navigation"><div class="railgroup"><div class="railtitle">Workspace</div>${["studio", "paths", "models", "labs", "projects", "textbook", "library"].map(nav).join("")}</div><div class="railgroup"><div class="railtitle">Personal</div>${nav("review")}${nav("progress")}</div></nav><div class="railfoot"><a class="learner" href="#progress"><span class="avatar">${icon("user")}</span><span><strong>Local learner</strong><small>Personal workspace</small></span></a></div></aside><button class="scrim" aria-label="Close navigation"></button><div class="app"><header class="top"><div class="crumb"><button class="mobile-toggle" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="false">${icon("menu")}</button><a class="homecrumb" href="#studio">Workspace</a><span class="sep first">/</span><b id="crumb"></b></div><div class="topright"><span class="saved">${icon("save")}${saved ? "Local progress" : "Session only"}</span><a class="github" href="${repo}" target="_blank" rel="noopener">${icon("github")} GitHub</a></div></header><main id="main" tabindex="-1"></main></div>`;
  const main = document.querySelector("main");
  const intro = (title, sub) =>
    `<div class="intro"><h1>${title}</h1><p>${sub}</p></div>`;
  function pathCard(p) {
    return `<a class="card" href="#path/${p.id}"><div class="cover">${pathCover(p.id)}</div><div class="card-body"><div class="metadata"><span>Beginner to advanced</span><span>·</span><span>${p.lessons.length} lessons</span></div><h3>${p.name}</h3><p>${p.desc}</p><div class="card-foot"><span class="progress-inline"><span class="track"><span style="width:${pct(p)}%"></span></span>${pct(p)}% complete</span>${icon("chevron")}</div></div></a>`;
  }
  function lessonRow(id, tab = "") {
    const l = lessons[id],
      p = pathOf(id);
    return `<a class="row" href="#lesson/${id}${tab ? "/" + tab : ""}"><span class="ico-tile">${icon(done(id) ? "check" : tab === "experiment" ? "labs" : "book")}</span><span class="row-main"><b>${l.title}</b><span>${p.name} · ${l.level}${Object.hasOwn(modelInfo, id) ? " · 3D model" : ""} · ${done(id) ? "Completed" : l.intro}</span></span>${icon("chevron")}</a>`;
  }
  function studio() {
    return (
      intro(
        "Learning studio",
        "Start with a project, learn the concepts, and apply them in your own code.",
      ) +
      `
    <section class="feature" aria-labelledby="featured"><div class="feature-copy"><div class="eyebrow">${icon("labs")} Featured lab</div><h2 id="featured">Exploring gradient descent</h2><p>Navigate a loss landscape and discover how a model learns, one step at a time.</p><div class="hero-actions"><a class="hero-button" href="#models">${icon("play")} Explore 3D models</a><span class="type-mark">${icon("cube")} 3D simulation</span></div></div><div class="surface-wrap"><canvas id="hero-surface" aria-label="A purple wireframe loss landscape with two hills and a valley"></canvas><button class="rotate" data-act="rotate" aria-label="Rotate loss landscape">${icon("rotate")} Rotate</button></div></section>
    <section class="continue"><div class="section-head"><h2>${state.last ? "Continue learning" : "Start a course"}</h2><a class="text-btn" href="#review">${dueReviews().length ? `${dueReviews().length} due for review` : "Review lessons"}</a></div><div class="row-list">${state.last ? resumeRow() : `<a class="row" href="#path/foundations"><span class="ico-tile">${icon("layers")}</span><span class="row-main"><b>Design a quality-control rule</b><span>AI Foundations · Use data to decide when to inspect a part.</span></span>${icon("chevron")}</a>`}</div></section>
    <section class="block"><div class="section-head"><div><h2>Learning paths</h2><p>Eight paths with beginner, intermediate, and advanced lessons.</p></div><a class="text-btn" href="#paths">${icon("paths")} View roadmap</a></div><div class="cards">${paths.slice(0, 3).map(pathCard).join("")}</div></section>
    <section class="block"><div class="section-head"><div><h2>Textbook companion</h2><p>Practice core ideas from Russell and Norvig’s third edition.</p></div><a class="text-btn" href="#textbook">Open companion ${icon("book")}</a></div></section>
    <section class="block"><div class="section-head"><div><h2>Explore the labs</h2><p>Experiment with a concept in a few minutes.</p></div><a class="text-btn" href="#labs">All labs ${icon("chevron")}</a></div><div class="row-list">${["edges", "attention", "reward"].map((id) => lessonRow(id, "experiment")).join("")}</div></section>`
    );
  }
  function resumeRow() {
    const p = pathOf(state.last);
    const id = done(state.last) ? p.lessons.find((i) => !done(i)) : state.last;
    if (id) return lessonRow(id);
    if (!projectDone(p.id)) return projectRow(p.id);
    const next = paths.find(
      (path) =>
        path.lessons.some((i) => !done(i)) &&
        path.prereq.every((prereq) => getPath(prereq).lessons.every(done)),
    );
    return next
      ? lessonRow(next.lessons.find((i) => !done(i)))
      : projectRow(p.id);
  }
  function roadmap() {
    const groups = [
      ["Start here", ["foundations"]],
      ["Choose a core path", ["ml", "symbolic"]],
      ["Build on a core path", ["neural", "rl", "responsible"]],
      ["Specialize in perception or language", ["vision", "language"]],
    ];
    return (
      intro(
        "Learning paths",
        "Follow the prerequisites between branches. Each path has three stages and a capstone project.",
      ) +
      groups
        .map(
          ([label, branches], i) =>
            `<section class="path-group"><h2 class="stage-title"><span class="stage-num">${i + 1}</span>${label}</h2><div class="cards">${branches.map((id) => pathCard(getPath(id))).join("")}</div></section>`,
        )
        .join("")
    );
  }
  function pathPage(p) {
    const next = p.lessons.find((id) => !done(id));
    const project = schoolProjects[p.id];
    return (
      intro(p.name, p.desc) +
      `
      <section class="panel course-project">
        <div class="cover">${pathCover(p.id)}</div>
        <div class="course-brief"><span class="metadata">Course project · ${count(p)}/${p.lessons.length} lessons completed</span>
          <h2>${project.title}</h2><p>${project.brief}</p>
          ${p.prereq.length ? `<div class="tags"><span class="metadata">Builds on</span>${p.prereq.map((id) => `<a class="tag" href="#path/${id}">${getPath(id).name}</a>`).join("")}</div>` : ""}
          <div class="action-row">${next ? `<a class="primary" href="#lesson/${next}">${started(p) ? "Resume next lesson" : "Start with the first lesson"}</a>` : ""}<a class="${next ? "outline" : "primary"}" href="#project/${p.id}">${projectDone(p.id) ? "Revisit project" : "Open project workspace"}</a></div>
        </div>
      </section>
      <section class="block curriculum-stages" aria-label="Course sequence">
        ${p.stages
          .map(
            (
              stage,
              i,
            ) => `<section class="course-stage"><div class="course-stage-header"><div><h2>${stage.name}</h2><p>${studyProjects[p.id][i]}</p></div><span class="pill">${stage.lessons.filter(done).length}/${stage.lessons.length} lessons</span></div>
          <div class="row-list">${stage.lessons.map((id) => lessonRow(id)).join("")}
            <a class="row" href="#project/${p.id}/${i + 1}"><span class="ico-tile">${icon("layers")}</span><span class="row-main"><b>${project.steps[i].title}</b><span>Project step ${i + 1} of 3</span></span>${icon("chevron")}</a>
          </div></section>`,
          )
          .join("")}
      </section><section class="block"><div class="section-head"><h2>Further study</h2><a class="text-btn" href="#library/${p.id}">Path resources ${icon("chevron")}</a></div><div class="resources">${schoolResources
        .filter((r) => r.branch === p.id)
        .slice(0, 2)
        .map(resource)
        .join("")}</div></section>`
    );
  }
  function newDraft(id) {
    return {
      checked: schoolProjects[id].criteria.map(() => false),
      notes: "",
      workshop: null,
      legacyComplete: false,
    };
  }
  function projectVerified(id) {
    return state.projects[id]?.workshop?.verified.every(Boolean) === true;
  }
  function projectDone(id) {
    return projectVerified(id) || state.projects[id]?.legacyComplete === true;
  }
  function projectStatus(id) {
    if (projectVerified(id)) return "All steps verified";
    if (projectDone(id)) return "Self-assessed complete";
    return state.projects[id] ? "In progress" : "Ready to start";
  }
  function projectRow(id) {
    return `<a href="#project/${id}" class="row"><span class="ico-tile">${icon(projectDone(id) ? "check" : "layers")}</span><span class="row-main"><b>${schoolProjects[id].title}</b><span>${getPath(id).name} · ${projectStatus(id)}</span></span>${icon("chevron")}</a>`;
  }
  function projectPage(id) {
    const project = schoolProjects[id];
    const draft = state.projects[id] || newDraft(id);
    const next = getPath(id).lessons.find((lesson) => !done(lesson));
    return `<div class="capstone-page"><div class="tags project-tags"><a class="tag" href="#path/${id}">${getPath(id).name}</a><span class="pill">Capstone</span></div>${intro(project.title, project.brief)}
      ${next ? `<div class="action-row project-return"><a class="outline" href="#lesson/${next}/theory">Continue course · ${lessons[next].title}</a></div>` : ""}
      <details class="panel project-baseline">
        <summary>Baseline, data, and related labs</summary>
        <p>${project.baseline}</p>
        <div class="project-data"><pre>${esc(csv(project.data))}</pre></div>
        <button class="outline" data-act="dataset">Download starter CSV</button>
        <h3 class="subhead">Related labs</h3><div class="tags">${project.concepts.map((id) => `<a class="tag" href="#lesson/${id}/experiment">${lessons[id].title}</a>`).join("")}</div>
      </details>
      <section class="panel capstone-workshop" id="capstone-workshop"></section>
      <section class="block panel">
        <h2>Results and conclusions</h2>
        <p class="foot-note">Record your results and what they mean. The checks validate your code. Use the reflection criteria to explain your findings.</p>
        <details class="project-reflection"><summary>Reflection criteria</summary>
          <div class="rubric">${project.criteria.map((criterion, index) => `<label><input type="checkbox" data-criterion="${index}" ${draft.checked[index] ? "checked" : ""}> <span>${criterion}</span></label>`).join("")}</div>
        </details>
        <label for="project-notes" class="sr">Results and conclusions</label>
        <textarea id="project-notes" maxlength="10000" rows="7" placeholder="Record baseline results, your comparison, and one limitation.">${esc(draft.notes)}</textarea>
        <div class="action-row"><button class="outline" data-act="report">Download project report</button><button class="outline" data-act="project-code">Download code</button><span id="project-status" role="status" class="metadata">${projectStatus(id)}</span></div>
      </section></div>`;
  }

  function csv(rows) {
    return (
      rows
        .map((row) =>
          row
            .map((cell) => '"' + String(cell).replaceAll('"', '""') + '"')
            .join(","),
        )
        .join("\n") + "\n"
    );
  }
  function resource(r) {
    return `<article class="resource"><span class="eyebrow">${esc(r.provider)}</span><h3>${esc(r.title)}</h3><p>${esc(r.note)}</p><a class="text-btn" target="_blank" rel="noopener" href="${esc(r.url)}" aria-label="Open ${esc(r.title)}">Open resource ${icon("external")}</a></article>`;
  }
  function textbookPage() {
    const { source, added, parts } = schoolTextbook;
    const incomplete = added.find((id) => !done(id));
    const chapters = parts
      .map(
        ([
          title,
          rows,
        ]) => `<section class="panel book-part"><h3>${title}</h3><ul>
      ${rows
        .map(
          ([
            number,
            focus,
            items,
          ]) => `<li><div><strong>Chapter ${number}</strong> · ${focus}</div>
          ${items.length ? `<div class="tags">${items.map((id) => `<a class="tag" href="#lesson/${id}/theory">${lessons[id].title}</a>`).join("")}</div>` : '<p class="metadata">Suggested reading</p>'}</li>`,
        )
        .join("")}
      </ul></section>`,
      )
      .join("");
    return (
      intro(
        "Textbook companion",
        "Artificial Intelligence: A Modern Approach · Stuart Russell and Peter Norvig · Third edition",
      ) +
      `<section class="panel book-intro"><div>
        <h2>From an agent’s first decision to real-world motion</h2>
        <p>Start with an agent and its objective. Add search and plans, reason from imperfect evidence, then learn from examples and test what the model can perceive or do. The activities use original examples and share progress with your courses.</p>
        <div class="action-row"><a class="primary" href="#lesson/${incomplete || added[0]}/theory">${!incomplete ? "Revisit the activities" : added.some(done) ? "Continue textbook activities" : "Start with agent policies"}</a><a class="outline" href="${source}" target="_blank" rel="noopener">Official third-edition reference</a></div></div>
        <div class="book-stats"><strong>${added.filter(done).length}/${added.length}</strong><span>Book activities completed</span></div>
      </section>
      <section class="block"><div class="section-head"><div><h2>Practice the book’s core ideas</h2><p>Predict, experiment, and answer a checkpoint. Each activity adds a spaced review question.</p></div></div><div class="row-list">${added.map((id) => lessonRow(id)).join("")}</div></section>
      <section class="block panel book-synthesis"><h2>Design challenge · A delivery cart with a noisy sensor</h2>
        <p>Design an agent that delivers a parcel without entering a blocked aisle. Work through three decisions, then compare your plan with a cart that drives whenever the lane looks clear.</p>
        <ol>
          <li><a href="#lesson/agent-policy/experiment">Define what earns a good score.</a> Include a cost for unnecessary action.</li>
          <li><a href="#lesson/bayes-network/experiment">Estimate whether the aisle is blocked.</a> Explain why two sensors with different error rates can change your decision.</li>
          <li><a href="#lesson/action-plans/experiment">Test the preconditions before moving.</a> Describe what the agent should do if the door is still closed or the evidence is ambiguous.</li>
        </ol>
        <a class="outline" href="#project/symbolic">Apply the design to the route-planning project</a>
      </section>
      <section class="block"><div class="section-head"><div><h2>Chapter-by-chapter reading map</h2><p>Third-edition chapter numbers, with related school lessons where available.</p></div></div><div class="book-parts">${chapters}</div></section>`
    );
  }
  function catalog(kind, filter) {
    const isLib = kind === "library";
    return (
      intro(
        names[kind],
        isLib
          ? `${schoolResources.length} readings, courses, and tools selected for the roadmap. Each includes a study prompt.`
          : "Manipulate a model, test a prediction, and check your understanding.",
      ) +
      `<div class="toolbar"><input id="search" type="search" aria-label="Search ${isLib ? "resources" : "labs"}" placeholder="Search ${isLib ? "resources" : "labs"}…"><select id="branch-filter" aria-label="Filter by learning path"><option value="">All learning paths</option>${paths.map((p) => `<option value="${p.id}" ${filter === p.id ? "selected" : ""}>${p.name}</option>`).join("")}</select></div><div id="results"></div>${isLib ? `<p class="foot-note"><a class="text-btn" target="_blank" rel="noopener" href="${repo}/blob/main/docs/CURRICULUM.md">Read the curriculum research guide ${icon("external")}</a></p><p class="foot-note"><a class="text-btn" href="#textbook">Russell and Norvig textbook companion</a></p><p class="foot-note"><a class="text-btn" href="${repo}/blob/main/docs/LEARNING-DESIGN.md">How the lessons are designed ${icon("external")}</a></p><p class="foot-note"><a class="text-btn" target="_blank" rel="noopener" href="${repo}/blob/main/docs/ADVANCED-ROADMAP.md">Advanced roadmap and sources ${icon("external")}</a></p>` : ""}`
    );
  }
  function filterCatalog() {
    const q = document.querySelector("#search").value.trim().toLowerCase(),
      branch = document.querySelector("#branch-filter").value,
      lib = route()[0] === "library";
    const items = lib
      ? schoolResources.filter(
          (r) =>
            (!branch || r.branch === branch) &&
            [r.title, r.note, r.provider, getPath(r.branch).name]
              .join(" ")
              .toLowerCase()
              .includes(q),
        )
      : ids.filter(
          (id) =>
            (!branch || pathOf(id).id === branch) &&
            [lessons[id].title, lessons[id].intro, pathOf(id).name]
              .join(" ")
              .toLowerCase()
              .includes(q),
        );
    document.querySelector("#results").innerHTML = items.length
      ? `<div class="${lib ? "resources" : "row-list"}">${items.map((i) => (lib ? resource(i) : lessonRow(i, "experiment"))).join("")}</div>`
      : '<p class="empty">No matches. Try a different search or learning path.</p>';
  }
  function progress() {
    const completed = ids.filter(done).length,
      active = paths.filter((p) => started(p) && count(p) < p.lessons.length);
    return (
      intro(
        "My progress",
        "Your lessons, experiments, and project notes are saved in this browser.",
      ) +
      `<div class="counter-grid">${[
        [completed + "/" + ids.length, "Lessons completed"],
        [
          paths.filter((p) => pct(p) === 100).length + "/" + paths.length,
          "Paths completed",
        ],
        [
          ids.filter((id) => state.records[id]?.explored).length,
          "Lab goals reached",
        ],
        [
          paths.filter((p) => projectDone(p.id)).length + "/" + paths.length,
          "Capstones completed",
        ],
      ]
        .map(
          ([n, label]) => `<div class="panel"><b>${n}</b><p>${label}</p></div>`,
        )
        .join(
          "",
        )}</div><section class="block"><div class="section-head"><h2>In progress</h2></div>${active.length ? `<div class="cards">${active.map(pathCard).join("")}</div>` : '<p class="empty">Open a lesson to start a path. <a class="text-btn" href="#paths">Browse the roadmap</a></p>'}</section>${
        completed
          ? `<section class="block"><div class="section-head"><h2>Completed lessons</h2></div><div class="row-list">${ids
              .filter(done)
              .map((id) => lessonRow(id))
              .join("")}</div></section>`
          : ""
      }${
        paths.some((p) => state.projects[p.id])
          ? `<section class="block"><div class="section-head"><h2>My projects</h2></div><div class="row-list">${paths
              .filter((p) => state.projects[p.id])
              .map((p) => projectRow(p.id))
              .join("")}</div></section>`
          : ""
      }<section class="block panel"><h2>Progress backup</h2><p class="foot-note">Export a file to keep a copy or move to another device. Importing merges your completed work with this browser’s progress.</p><div class="action-row"><button class="outline" data-act="export">Export progress</button><button class="outline" data-act="import">Import progress</button><input type="file" accept=".json,application/json" id="backup" hidden></div><div id="backup-status" role="status" class="foot-note"></div></section>`
    );
  }
  const stages = ["theory", "experiment", "checkpoint"];
  const stageLabels = ["Predict & learn", "Experiment", "Retrieve & apply"];
  function lessonPage(id, tab) {
    const l = lessons[id],
      p = pathOf(id),
      r = visit(id);
    if (stages.includes(tab) && r.tab !== tab) {
      r.tab = tab;
      persist();
    }
    return `<div class="lesson-body"><div class="tags lesson-context"><a class="tag" href="#path/${p.id}">${p.name}</a><span class="pill">${l.level}</span><span class="metadata">Lesson ${p.lessons.indexOf(id) + 1} of ${p.lessons.length}</span></div>${intro(l.title, l.intro)}
      <nav class="lesson-nav" aria-label="Lesson steps">${stages.map((stage, i) => `<button data-stage="${stage}" class="${r.tab === stage ? "active" : ""}" aria-current="${r.tab === stage ? "step" : "false"}">${i + 1}. ${stageLabels[i]}</button>`).join("")}</nav>
      <section class="panel" id="lesson-panel">${lessonPanel(id)}</section>
      ${l.book ? `<p class="foot-note">Reading reference · <a class="text-btn" href="#textbook">Russell &amp; Norvig, AIMA 3e, ${l.book}</a></p>` : ""}</div>`;
  }
  function modelMarkup(id) {
    const [name, legend, tip] = modelInfo[id];
    return `<div class="model-tabs" role="group" aria-label="Model representation"><button type="button" class="outline" data-model-mode="scene" aria-pressed="true">3D model</button><button type="button" class="outline" data-model-mode="data" aria-pressed="false">${id === "descent" || lessons[id].book ? "Data view" : "2D diagram"}</button></div>
      <div class="model-viewer"><canvas id="lesson-model" tabindex="0" role="img" aria-label="${name}" aria-describedby="scene-instructions scene-legend"></canvas>
        <div class="camera-controls" role="group" aria-label="Camera controls">
          <label>Rotate <input data-camera="angle" type="range" min="-180" max="180" value="32"></label>
          <label>Tilt <input data-camera="pitch" type="range" min="12" max="82" value="34"></label>
          <label>Zoom <input data-camera="zoom" type="range" min="0.65" max="1.7" step="0.05" value="1"></label>
          <button type="button" class="outline" data-reset-view>Reset camera</button>
        </div>
        <p id="scene-legend" class="model-legend">${legend}</p><p class="model-legend" id="scene-instructions">Drag or use arrow keys to orbit. ${tip}</p>
      </div><div id="plot" hidden></div>`;
  }
  function experimentPanel(id, l, r) {
    const withModel = Object.hasOwn(modelInfo, id);
    return `<h2>${withModel ? modelInfo[id][0] : "Try it yourself"}</h2><p class="study-task">${l.task}</p>
      <div class="lab-screen">${withModel ? modelMarkup(id) : '<div id="plot"></div>'}<div class="metric" id="metric"></div></div>
      <div class="ctrls">${labs[id].controls.map((c) => `<label class="lab-control">${esc(c.label)}${c.options ? `<select data-control="${c.key}">${c.options.map((v) => `<option ${r.values[c.key] === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>` : `<output for="control-${c.key}" id="out-${c.key}">${r.values[c.key]}</output><input id="control-${c.key}" data-control="${c.key}" type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${r.values[c.key]}">`}</label>`).join("")}</div>
      <div class="action-row">${id === "descent" ? '<button class="primary" data-act="step">Take optimizer step</button>' : ""}<button class="outline" data-act="reset">Reset experiment</button></div>
      <p id="goal-status" class="check-status" role="status"></p>
      ${r.prediction ? `<details class="study-details"><summary>Compare with my prediction</summary><p>${esc(r.prediction)}</p></details>` : ""}
      <div class="action-row"><button class="primary" data-stage="checkpoint">Go to checkpoint</button><button class="text-btn" data-stage="theory">Back to the example</button></div>`;
  }
  function lessonPanel(id) {
    const r = state.records[id],
      l = lessons[id],
      p = pathOf(id);
    const index = p.lessons.indexOf(id),
      stage = p.stages.findIndex((stage) => stage.lessons.includes(id));
    const objective = studyProjects[p.id][stage];
    if (r.tab === "theory") {
      const prediction =
        studyPredictions[id] ||
        `Prediction challenge. ${l.task} What change do you expect will get you there?`;
      return `<div class="lesson-text"><h2>Make a prediction</h2><p>${prediction}</p>
        <label class="sr" for="study-prediction">Your prediction</label><textarea id="study-prediction" rows="2" maxlength="800" placeholder="Write a prediction (optional)">${esc(r.prediction)}</textarea>
        <details class="study-details" ${l.level === "Beginner" ? "open" : ""}><summary>Concept and worked example</summary><p>${l.theory}</p><div class="example"><strong>Worked example</strong><p>${l.example}</p></div></details>
        <div class="study-connection"><strong>Use it in your project</strong><p>${objective}</p></div>
        <div class="action-row"><button class="primary" data-stage="experiment">${Object.hasOwn(modelInfo, id) ? "Explore the 3D model" : "Try the experiment"}</button></div></div>`;
    }
    if (r.tab === "experiment") return experimentPanel(id, l, r);
    const next = p.lessons[index + 1],
      isStageEnd = p.stages[stage].lessons.at(-1) === id;
    const projectLink = `#project/${p.id}/${stage + 1}`;
    const bookSequence = schoolTextbook.added;
    const nextBook = l.book ? bookSequence[bookSequence.indexOf(id) + 1] : null;
    const actions =
      r.explored && r.passed
        ? `<div class="study-connection"><strong class="success">Lesson complete</strong>
      <p>${objective}</p><div class="action-row">
        ${isStageEnd ? `<a class="primary" href="${projectLink}">Try project step ${stage + 1}</a>` : ""}
        ${next ? `<a class="${isStageEnd ? "outline" : "primary"}" href="#lesson/${next}/theory">Next lesson</a>` : ""}
        ${!isStageEnd ? `<a class="text-btn" href="${projectLink}">See the project step</a>` : ""}
        ${l.book ? `<a class="text-btn" href="${nextBook ? "#lesson/" + nextBook + "/theory" : "#textbook"}">${nextBook ? "Next textbook activity" : "Return to the textbook companion"}</a>` : ""}
      </div></div>`
        : r.passed
          ? '<div class="example"><strong>Checkpoint passed</strong><p>Reach the experiment goal to complete this lesson.</p><button class="text-btn" data-stage="experiment">Open experiment</button></div>'
          : "";
    return `<h2>Recall and apply</h2><p class="study-task">${l.question}</p><p class="metadata">Say or write your answer from memory before seeing the choices.</p>
      <details class="study-details" ${r.answer !== null ? "open" : ""}><summary>Show answer choices</summary>
        ${l.answers.map((a, i) => `<button class="choice ${r.answer === i ? (i === l.correct ? "right" : "wrong") : ""}" data-answer="${i}"><span class="answer-symbol">${"ABC"[i]}</span>${a}</button>`).join("")}</details>
      <div role="status" class="feedback">${r.answer === null ? "" : r.answer === l.correct ? `<strong>Correct.</strong> ${l.reason}` : "Try again. Check your reasoning against the worked example."}</div>
      ${r.answer !== null && r.answer !== l.correct ? `<details class="study-details"><summary>Get a worked-example hint</summary><p>${l.example}</p></details>` : ""}${actions}`;
  }
  function updateLab(id, save = false) {
    const r = state.records[id],
      result = labs[id].run(r.values);
    if (result.ok && !r.explored) {
      r.explored = true;
      ensureReview(id);
      save = true;
    }
    document.querySelector("#plot").innerHTML =
      id === "descent"
        ? `<p class="model-legend">Current weights · w₁ = ${r.values.x.toFixed(3)} · w₂ = ${r.values.y.toFixed(3)}</p>`
        : result.html;
    modelViewer?.draw();
    document.querySelector("#metric").textContent = result.metric;
    const status = document.querySelector("#goal-status");
    status.textContent = result.ok
      ? "✓ Experiment goal reached"
      : r.explored
        ? "Goal already earned. Keep exploring this setup."
        : "Experiment goal in progress";
    status.classList.toggle("success", r.explored);
    if (save) persist();
  }
  function reviewsPage(id) {
    const due = dueReviews();
    if (!id || !ids.includes(id) || !done(id)) {
      return (
        intro(
          "Review",
          "Retrieve what you learned after a break. Answer from memory, then compare with the worked answer.",
        ) +
        (due.length
          ? `<section class="panel"><h2>${due.length} ${due.length === 1 ? "review" : "reviews"} due</h2><div class="action-row"><a class="primary" href="#review/${due[0]}">Start review</a></div></section><div class="row-list block">${due.map((lesson) => `<a class="row" href="#review/${lesson}"><span class="ico-tile">${icon("rotate")}</span><span class="row-main"><b>${lessons[lesson].title}</b><span>${pathOf(lesson).name}</span></span></a>`).join("")}</div>`
          : `<p class="empty">${ids.some(done) ? "You’re caught up. Return when your next review is due." : "Complete an experiment and its checkpoint to schedule your first review."}</p><div class="action-row"><a class="outline" href="#paths">Explore learning paths</a></div>`)
      );
    }
    const [question, answer] = studyRecall[id];
    return `<div class="lesson-body">${intro("Review · " + lessons[id].title, "Try answering without opening the lesson.")}
      <section class="panel"><h2>${question}</h2>
      <details class="study-details"><summary>Show the worked answer</summary><p>${answer}</p>
        <div class="action-row" id="review-grade"><button class="primary" data-review-grade="recalled">I recalled it</button><button class="outline" data-review-grade="practice">Needs practice</button></div>
      </details><p id="review-result" class="check-status" role="status"></p><div id="review-next" class="action-row"></div>
      <div class="action-row"><a class="text-btn" href="#lesson/${id}/theory">Revisit this lesson</a></div>
      </section></div>`;
  }
  function gradeReview(id, recalled) {
    const record = state.records[id];
    const review = (record.review ||= cleanReview(null));
    const now = Date.now();
    if (review.due > now) {
      document.querySelector("#review-result").textContent =
        "This review is already scheduled. You can still practice the question.";
      return;
    }
    const wait = recalled
      ? reviewIntervals[Math.min(review.streak, reviewIntervals.length - 1)]
      : 1;
    record.review = {
      due: now + wait * day,
      updated: now,
      streak: recalled ? Math.min(4, review.streak + 1) : 0,
    };
    persist();
    document
      .querySelectorAll("[data-review-grade]")
      .forEach((button) => (button.disabled = true));
    document.querySelector("#review-result").textContent =
      `Saved. Review again in ${wait} ${wait === 1 ? "day" : "days"}.`;
    const next = dueReviews()[0];
    document.querySelector("#review-next").innerHTML =
      `<a class="primary" href="${next ? "#review/" + next : "#review"}">${next ? "Review next lesson" : "Return to review"}</a>`;
    document.querySelector("#review-next a").focus();
  }
  function observeCanvas(canvas, draw) {
    if (!canvas) return;
    const frame = () => {
      cancelAnimationFrame(drawing);
      drawing = requestAnimationFrame(draw);
    };
    heroObserver = new ResizeObserver(frame);
    heroObserver.observe(canvas);
    frame();
  }
  function mountHero() {
    const c = document.querySelector("#hero-surface"),
      draw = () => drawLossSurface(c, { angle: heroAngle, x: 1.3, y: -0.85 });
    observeCanvas(c, draw);
    let start = null;
    c.onpointerdown = (e) => {
      start = { x: e.clientX, angle: heroAngle };
      c.setPointerCapture(e.pointerId);
    };
    c.onpointermove = (e) => {
      if (!start) return;
      heroAngle = start.angle + (e.clientX - start.x) * 0.55;
      cancelAnimationFrame(drawing);
      drawing = requestAnimationFrame(draw);
    };
    c.onpointerup = c.onpointercancel = () => {
      start = null;
    };
  }
  function route() {
    return location.hash.slice(1).split("/").filter(Boolean);
  }
  function render() {
    heroObserver?.disconnect();
    heroObserver = null;
    cancelAnimationFrame(drawing);
    modelViewer?.destroy();
    modelViewer = null;
    let [page = "studio", id, tab] = route();
    let navPage = page,
      title = names[page],
      body;
    if (page === "path" && getPath(id)) {
      navPage = "paths";
      title = getPath(id).name;
      body = pathPage(getPath(id));
    } else if (page === "models") {
      body =
        intro(
          "3D models",
          "Rotate, tilt, and zoom. Change the lesson controls to see what happens to the model.",
        ) +
        `<div class="row-list">${Object.keys(modelInfo)
          .map((id) => lessonRow(id, "experiment"))
          .join("")}</div>`;
    } else if (page === "textbook") {
      body = textbookPage();
    } else if (page === "review") {
      body = reviewsPage(id);
    } else if (page === "projects") {
      body =
        intro(
          names.projects,
          "Write and run JavaScript in your browser. Each capstone includes three guided steps and automatic checks.",
        ) +
        `<div class="row-list">${paths.map((p) => projectRow(p.id)).join("")}</div>`;
    } else if (page === "project" && getPath(id)) {
      navPage = "projects";
      title = schoolProjects[id].title;
      body = projectPage(id);
    } else if (page === "lesson" && ids.includes(id)) {
      navPage = "labs";
      title = lessons[id].title;
      body = lessonPage(id, tab);
    } else if (page === "paths") body = roadmap();
    else if (page === "labs" || page === "library") body = catalog(page, id);
    else if (page === "progress") body = progress();
    else {
      page = navPage = "studio";
      title = names.studio;
      body = studio();
    }
    main.innerHTML =
      (notice ? `<p role="status" class="notice">${esc(notice)}</p>` : "") +
      body;
    document.querySelector("#crumb").textContent = title;
    document.title = title + " · Vector School";
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const on = a.dataset.nav === navPage;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (page === "studio") mountHero();
    if (page === "project" && getPath(id)) {
      mountWorkshop(
        document.querySelector("#capstone-workshop"),
        schoolProjects[id],
        state.projects[id]?.workshop,
        (workshop) => {
          const draft = (state.projects[id] ||= newDraft(id));
          draft.workshop = workshop;
          persist([id]);
          document.querySelector("#project-status").textContent =
            projectStatus(id);
        },
        ["1", "2", "3"].includes(tab) ? Number(tab) - 1 : undefined,
      );
    }
    if (page === "labs" || page === "library") filterCatalog();
    if (page === "lesson" && state.records[id]?.tab === "experiment") {
      const canvas = document.querySelector("#lesson-model");
      if (canvas)
        modelViewer = mountModel(
          canvas,
          id,
          () => state.records[id].values,
          (values) => {
            const stateValues = state.records[id].values;
            for (const [key, value] of Object.entries(values)) {
              const control = document.querySelector(`[data-control="${key}"]`);
              if (control) {
                control.value = value;
                stateValues[key] = value;
                const out = document.querySelector("#out-" + key);
                if (out) out.textContent = value;
              }
            }
            updateLab(id, true);
          },
        );
      updateLab(id);
    }
    if (restoreFocus) {
      main.focus({ preventScroll: true });
      restoreFocus = false;
    }
  }
  function menu(open) {
    document.body.classList.toggle("menu-open", open);
    document
      .querySelector(".mobile-toggle")
      .setAttribute("aria-expanded", String(open));
  }
  function download(filename, type, data) {
    const url = URL.createObjectURL(new Blob([data], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  async function importFile(file) {
    if (!file) return;
    let message;
    try {
      if (file.size > 2000000) throw Error("File exceeds 2 MB.");
      const incoming = normalize(JSON.parse(await file.text()));
      for (const [id, r] of Object.entries(incoming.records)) {
        const old = state.records[id];
        if (!old) state.records[id] = r;
        else {
          old.explored ||= r.explored;
          if (r.passed && !old.passed) {
            old.passed = true;
            old.answer = lessons[id].correct;
          }
          if (!old.prediction) old.prediction = r.prediction;
          mergeReview(old, r);
          ensureReview(id);
        }
      }
      for (const [id, draft] of Object.entries(incoming.projects)) {
        const local = state.projects[id];
        if (!local) state.projects[id] = draft;
        else {
          local.checked = local.checked.map(
            (checked, index) => checked || draft.checked[index],
          );
          local.legacyComplete ||= draft.legacyComplete;
          if (!local.notes.trim()) local.notes = draft.notes;
          if (
            !local.workshop ||
            local.workshop.code === schoolProjects[id].starter
          )
            local.workshop = draft.workshop || local.workshop;
          else if (draft.workshop?.code === local.workshop.code)
            local.workshop.verified = local.workshop.verified.map(
              (passed, i) => passed || draft.workshop.verified[i],
            );
        }
      }
      state.last = state.last || incoming.last;
      persist(Object.keys(incoming.projects));
      render();
      message = "Progress imported.";
    } catch {
      message =
        "Could not import this file. Choose a Vector School version 1 progress backup (up to 2 MB).";
    }
    const status = document.querySelector("#backup-status");
    if (status) status.textContent = message;
  }
  document.addEventListener("click", (e) => {
    const el = e.target.closest("button,a");
    if (!el) return;
    if (el.classList.contains("skip")) {
      e.preventDefault();
      main.focus();
      return;
    }
    if (el.classList.contains("mobile-toggle")) {
      menu(true);
      document.querySelector(".sidebar .navlink").focus();
      return;
    }
    if (el.classList.contains("scrim")) {
      menu(false);
      document.querySelector(".mobile-toggle").focus();
      return;
    }
    if (el.matches("a")) {
      menu(false);
      return;
    }
    const [, id] = route(),
      r = state.records[id];
    if (el.dataset.modelMode) {
      const scene = el.dataset.modelMode === "scene";
      document.querySelector(".model-viewer").hidden = !scene;
      document.querySelector("#plot").hidden = scene;
      document
        .querySelectorAll("[data-model-mode]")
        .forEach((button) =>
          button.setAttribute("aria-pressed", String(button === el)),
        );
      if (scene) modelViewer?.draw();
      return;
    }
    if (el.dataset.reviewGrade && done(id)) {
      gradeReview(id, el.dataset.reviewGrade === "recalled");
      return;
    }
    if (el.dataset.stage && r) {
      const dest = "#lesson/" + id + "/" + el.dataset.stage;
      if (location.hash !== dest) location.hash = dest;
      return;
    }
    if (el.dataset.answer !== undefined && r) {
      r.answer = Number(el.dataset.answer);
      if (r.answer === lessons[id].correct) r.passed = true;
      ensureReview(id);
      persist();
      document.querySelector("#lesson-panel").innerHTML = lessonPanel(id);
      document
        .querySelector(`[data-answer="${r.answer}"]`)
        .focus({ preventScroll: true });
      return;
    }
    switch (el.dataset.act) {
      case "rotate":
        heroAngle += 18;
        drawLossSurface(document.querySelector("#hero-surface"), {
          angle: heroAngle,
          x: 1.3,
          y: -0.85,
        });
        break;
      case "export":
        download(
          "vector-school-progress.json",
          "application/json",
          JSON.stringify(state, null, 2),
        );
        break;
      case "import":
        document.querySelector("#backup").click();
        break;
      case "dataset": {
        const project = schoolProjects[id];
        download(project.filename, "text/csv;charset=utf-8", csv(project.data));
        break;
      }
      case "project-code": {
        download(
          id + "-project.js",
          "text/javascript;charset=utf-8",
          document.querySelector("#project-code").value,
        );
        break;
      }
      case "report": {
        const project = schoolProjects[id];
        const draft = state.projects[id] || newDraft(id);
        const rubric = project.criteria
          .map(
            (criterion, i) =>
              `- [${draft.checked[i] ? "x" : " "}] ${criterion}`,
          )
          .join("\n");
        const checks = project.steps
          .map(
            (step, i) =>
              `- [${draft.workshop?.verified[i] ? "x" : " "}] ${step.title}`,
          )
          .join("\n");
        download(
          id + "-project-report.md",
          "text/markdown;charset=utf-8",
          `# ${project.title}\n\n${project.brief}\n\n## Automatic checks\n\n${checks}\n\n## Reflection criteria\n\n${rubric}\n\n## Results and conclusions\n\n${draft.notes}\n`,
        );
        break;
      }
      case "reset":
        r.values = defaults(id);
        persist();
        render();
        document
          .querySelector('[data-act="reset"]')
          .focus({ preventScroll: true });
        break;
      case "step": {
        const v = r.values,
          g = lossGrad(v.x, v.y);
        v.trail = [...v.trail.slice(-98), { x: v.x, y: v.y }];
        v.x = Math.max(-2, Math.min(2, v.x - v.rate * g.x));
        v.y = Math.max(-2, Math.min(2, v.y - v.rate * g.y));
        v.steps++;
        updateLab(id, true);
        break;
      }
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "search" || e.target.id === "branch-filter") {
      filterCatalog();
      return;
    }
    const [, currentId] = route();
    if (e.target.id === "study-prediction") {
      state.records[currentId].prediction = e.target.value;
      persist();
      return;
    }
    if (
      e.target.id === "project-notes" ||
      e.target.dataset.criterion !== undefined
    ) {
      const draft = (state.projects[currentId] ||= newDraft(currentId));
      if (e.target.id === "project-notes") draft.notes = e.target.value;
      else draft.checked[Number(e.target.dataset.criterion)] = e.target.checked;
      persist([currentId]);
      document.querySelector("#project-status").textContent =
        projectStatus(currentId);
      return;
    }
    const k = e.target.dataset.control;
    if (!k) return;
    const [, id] = route(),
      v = state.records[id].values;
    v[k] = e.target.type === "range" ? Number(e.target.value) : e.target.value;
    const out = document.querySelector("#out-" + k);
    if (out) out.textContent = v[k];
    updateLab(id, true);
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "backup") importFile(e.target.files[0]);
  });
  window.addEventListener("hashchange", () => {
    menu(false);
    restoreFocus = true;
    render();
    window.scrollTo(0, 0);
  });
  window.addEventListener("storage", (e) => {
    if (e.key === key) {
      try {
        state = read();
        if (!["lesson", "project", "review"].includes(route()[0])) render();
      } catch {}
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
      menu(false);
      document.querySelector(".mobile-toggle").focus();
    }
  });
  render();
})();
