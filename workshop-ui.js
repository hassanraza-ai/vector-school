(() => {
  const maxCode = 20000;

  function freshWorkshop(project) {
    return {
      code: project.starter,
      step: 0,
      verified: project.steps.map(() => false),
    };
  }

  function restoreWorkshop(project, draft) {
    const initial = freshWorkshop(project);
    if (!draft || typeof draft.code !== "string") return initial;
    const truncated = draft.code.length > maxCode;
    return {
      code: draft.code.slice(0, maxCode),
      step:
        Number.isInteger(draft.step) && project.steps[draft.step]
          ? draft.step
          : 0,
      verified: project.steps.map(
        (_, i) => !truncated && draft.verified?.[i] === true,
      ),
    };
  }

  function run(code, steps, dataset) {
    return new Promise((resolve) => {
      const frame = document.createElement("iframe");
      frame.hidden = true;
      frame.title = "Isolated JavaScript runner";
      frame.setAttribute("sandbox", "allow-scripts");
      frame.src = "./workshop-runner.html";
      const timer = setTimeout(
        () =>
          finish({
            error: "The runner did not start. Reload this page and try again.",
          }),
        6500,
      );
      function finish(result) {
        clearTimeout(timer);
        window.removeEventListener("message", receive);
        frame.remove();
        resolve(result);
      }
      function receive(event) {
        if (
          event.source === frame.contentWindow &&
          event.origin === "null" &&
          event.data?.type === "vector-result"
        )
          finish(event.data);
      }
      window.addEventListener("message", receive);
      frame.addEventListener(
        "load",
        () => {
          frame.contentWindow.postMessage(
            { type: "vector-run", code, steps, dataset },
            "*",
          );
        },
        { once: true },
      );
      document.body.append(frame);
    });
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function mountWorkshop(root, project, restored, onChange, initialStep) {
    const work = restoreWorkshop(project, restored);
    if (project.steps[initialStep]) work.step = initialStep;
    root.innerHTML = `
      <div class="workshop-heading"><h2>Project workspace</h2><span id="workshop-count" class="pill"></span></div>
      <div class="workshop-layout">
        <section class="workshop-guide" aria-label="Project instructions">
          <nav id="workshop-steps" class="workshop-steps" aria-label="Project steps"></nav>
          <div id="workshop-guide"></div>
        </section>
        <div class="workshop-editor">
          <label for="project-code">project.js <span>JavaScript</span></label>
          <textarea id="project-code" aria-describedby="code-help" maxlength="${maxCode}" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" rows="15"></textarea>
          <p class="metadata" id="code-help">Edit the starter functions and run checks. Use console.log() to inspect values. Tab moves focus out of the editor.</p>
          <div class="action-row">
            <button type="button" class="primary" id="workshop-check">Check this step</button>
            <button type="button" class="outline" id="workshop-all">Run all checks</button>
          </div>
          <p id="workshop-status" class="check-status" role="status"></p>
          <div id="workshop-output"></div>
        </div>
      </div>`;

    const find = (selector) => root.querySelector(selector);
    const editor = find("#project-code"),
      guide = find("#workshop-guide"),
      steps = find("#workshop-steps"),
      output = find("#workshop-output"),
      status = find("#workshop-status"),
      check = find("#workshop-check"),
      all = find("#workshop-all");
    let busy = false;
    editor.value = work.code;

    function save() {
      onChange({ ...work, verified: work.verified.slice() });
    }

    function renderSteps() {
      find("#workshop-count").textContent =
        `${work.verified.filter(Boolean).length}/${project.steps.length} verified`;
      steps.replaceChildren(
        ...project.steps.map((step, i) => {
          const button = element(
            "button",
            `${work.verified[i] ? "✓" : i + 1 + "."} ${step.title}`,
          );
          button.type = "button";
          button.dataset.workshopStep = i;
          if (i === work.step) button.setAttribute("aria-current", "step");
          if (work.verified[i])
            button.setAttribute("aria-label", step.title + ", verified");
          return button;
        }),
      );
    }

    function renderGuide() {
      const step = project.steps[work.step];
      const hint = element("details", "", "workshop-hint");
      hint.append(element("summary", "Show a hint"), element("p", step.hint));
      const tasks = element("ol", "", "workshop-tasks");
      tasks.append(...step.guide.map((task) => element("li", task)));
      const signature = element("code", step.signature, "workshop-signature");
      guide.replaceChildren(
        element("h3", step.title),
        signature,
        element("p", step.returns),
        tasks,
        hint,
      );
    }

    function selectStep(index) {
      work.step = index;
      save();
      renderSteps();
      renderGuide();
      const definition = editor.value.indexOf(
        "function " + project.steps[index].name + "(",
      );
      if (definition >= 0) {
        const line = editor.value.slice(0, definition).split("\n").length - 1;
        editor.scrollTop =
          Math.max(0, line - 1) *
          parseFloat(getComputedStyle(editor).lineHeight);
      }
      steps.querySelector('[aria-current="step"]').focus();
    }

    function renderResult(result) {
      output.replaceChildren();
      if (result.error)
        output.append(element("pre", result.error, "workshop-error"));
      for (const checked of result.results || []) {
        if (!project.steps[checked.index] || !Array.isArray(checked.cases))
          continue;
        const section = element("section", "", "workshop-result");
        section.append(element("h4", project.steps[checked.index].title));
        for (const item of checked.cases) {
          const detail = element("details");
          detail.open = !item.passed;
          detail.append(
            element(
              "summary",
              `${item.passed ? "Passed" : "Check failed"} · ${item.label}`,
              item.passed ? "success" : "workshop-failed",
            ),
          );
          const lines = [
            "Input: " + item.input,
            "Expected: " + item.expected,
            item.error ? "Error: " + item.error : "Returned: " + item.actual,
          ];
          detail.append(element("pre", lines.join("\n")));
          section.append(detail);
        }
        output.append(section);
      }
      if (result.logs?.length) {
        const logs = element("details", "", "workshop-result");
        logs.append(
          element("summary", "Console output"),
          element("pre", result.logs.join("\n")),
        );
        output.append(logs);
      }
    }

    async function execute(indices) {
      if (busy) return;
      busy = true;
      check.disabled = all.disabled = true;
      const source = editor.value;
      status.textContent = "Running checks…";
      output.replaceChildren();
      const selected = indices.map((index) => ({
        ...project.steps[index],
        index,
      }));
      const result = await run(source, selected, project.data);
      if (!root.isConnected) return;
      busy = false;
      check.disabled = all.disabled = false;
      if (source !== editor.value) {
        status.textContent =
          "Code changed during the run. Check the new version.";
        return;
      }

      let passed = 0;
      for (const index of indices) {
        const checked = result.results?.find((entry) => entry.index === index);
        const expectedCount = project.steps[index].cases.length;
        const verified =
          checked?.cases?.length === expectedCount &&
          checked.cases.every((item) => item.passed === true);
        work.verified[index] = verified;
        if (verified) passed++;
      }
      status.textContent = result.error
        ? "The run stopped before checks finished."
        : work.verified.every(Boolean)
          ? "Capstone complete. All steps verified."
          : `${passed} of ${indices.length} selected steps passed. See the feedback below.`;
      save();
      renderSteps();
      renderResult(result);
    }

    steps.addEventListener("click", (event) => {
      const button = event.target.closest("[data-workshop-step]");
      if (button) selectStep(Number(button.dataset.workshopStep));
    });
    editor.addEventListener("input", () => {
      work.code = editor.value;
      work.verified.fill(false);
      save();
      renderSteps();
      output.replaceChildren();
      status.textContent = "Code edited. Run checks to verify this version.";
    });
    check.addEventListener("click", () => execute([work.step]));
    all.addEventListener("click", () =>
      execute(project.steps.map((_, i) => i)),
    );
    renderSteps();
    renderGuide();
  }

  Object.assign(window, { restoreWorkshop, mountWorkshop });
})();
