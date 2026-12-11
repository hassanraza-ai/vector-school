import { loadPyodide } from "./python-runtime/pyodide.mjs";

const exercises = {
  framing: {
    script: "frame_inspection.py",
    inputs: { miss_cost: [1, 10], alert_cost: [1, 10] },
    run: "compare_policies(miss_cost, alert_cost)",
  },
  leakage: {
    script: "split_inspection.py",
    inputs: { test_starts_at: [2, 8] },
    data: "synthetic-inspection.csv",
    run: "summarize_split(list(csv.DictReader(dataset.splitlines())), test_starts_at)",
  },
};

async function read(path) {
  const response = await fetch(new URL(path, import.meta.url));
  if (!response.ok) throw new Error("An exercise file could not be loaded.");
  return response.text();
}

let runtime;
self.onmessage = async ({ data: request }) => {
  const exercise = Object.hasOwn(exercises, request?.exercise) ? exercises[request.exercise] : undefined;
  if (!exercise || !request.inputs || Object.entries(exercise.inputs).some(([name, [min, max]]) => {
    const value = request.inputs[name];
    return !Number.isInteger(value) || value < min || value > max;
  })) {
    self.postMessage({ error: "Choose a value in the stated range for each input." });
    return;
  }

  try {
    if (!runtime) {
      runtime = await loadPyodide({
        indexURL: new URL("./python-runtime/", import.meta.url).href,
        stdout: () => {},
        stderr: () => {},
      });
    }
    self.postMessage({ ready: true });
    const code = await read(`./starters/python/${exercise.script}`);
    const fields = Object.fromEntries(Object.keys(exercise.inputs).map(name => [name, request.inputs[name]]));
    if (exercise.data) fields.dataset = await read(`./starters/${exercise.data}`);
    const namespace = runtime.toPy({ __name__: "academy_exercise", ...fields });
    let output = "";
    runtime.setStdout({ batched: line => { output += `${line}\n`; } });
    try {
      runtime.runPython(`${code}\n${exercise.run}`, { globals: namespace });
      self.postMessage({ output: output.trimEnd() });
    } finally {
      namespace.destroy();
    }
  } catch {
    self.postMessage({ error: "The Python exercise could not run. Try again or use the downloaded example." });
  }
};
