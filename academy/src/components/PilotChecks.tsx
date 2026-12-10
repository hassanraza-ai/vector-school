import { useEffect, useState, type SubmitEvent } from "react";
import { academyUrl } from "../lib/routes";
import { downloadJson } from "../lib/download";
import { pilotInventories, pilotReport, type PilotPath, type PilotRun, type PilotStage } from "../lib/pilot-inventory";

const storageKey = "vector-school.academy.pilot";

function loadResults(): PilotRun {
  const raw = localStorage.getItem(storageKey);
  if (!raw) return {};
  const candidate = JSON.parse(raw);
  const result: PilotRun = {};
  for (const path of Object.keys(pilotInventories) as PilotPath[]) {
    const record = candidate?.[path];
    if (!record) continue;
    const stages: Partial<Record<PilotStage, number>> = {};
    for (const stage of ["before", "after"] as const) {
      const score = record[stage];
      const limit = pilotInventories[path][stage].length;
      if (Number.isInteger(score) && score >= 0 && score <= limit) stages[stage] = score;
    }
    result[path] = stages;
  }
  return result;
}

export default function PilotChecks() {
  const [path, setPath] = useState<PilotPath>("foundations");
  const [results, setResults] = useState<PilotRun>({});
  const [stage, setStage] = useState<PilotStage>();
  const [selected, setSelected] = useState<Record<number, string>>({});
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const forms = pilotInventories[path];
  const report = pilotReport(results, path);

  useEffect(() => {
    try { setResults(loadResults()); }
    catch { setMessage("Pilot progress is unavailable in this browser. You can complete both checks in this tab."); }
    setReady(true);
  }, []);

  function start(nextStage: PilotStage) {
    setStage(nextStage);
    setSelected({});
    setMessage("");
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!stage) return;
    const items = forms[stage];
    const score = items.filter((item, index) => selected[index] === String(item.correct)).length;
    const updated = { ...results, [path]: { ...results[path], [stage]: score } };
    setResults(updated);
    setStage(undefined);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
      setMessage(stage === "before" ? "First check saved. Study the three lessons before returning." : "Second check saved. You can download the paired scores below.");
    } catch {
      setMessage("Could not save across visits. The scores are available in this tab.");
    }
  }

  function clear() {
    try {
      localStorage.removeItem(storageKey);
      setResults({});
      setStage(undefined);
      setMessage("Pilot scores cleared.");
    } catch {
      setMessage("Could not clear saved pilot scores.");
    }
  }

  return (
    <>
      <label htmlFor="pilot-path">Pilot path</label>
      <select id="pilot-path" value={path} disabled={Boolean(stage)} onChange={event => {
        setPath(event.currentTarget.value === "engineer" ? "engineer" : "foundations");
        setMessage("");
      }}>
        {Object.entries(pilotInventories).map(([id, inventory]) => <option value={id} key={id}>{inventory.title}</option>)}
      </select>
      <div className="button-row">
        <button type="button" disabled={!ready || Boolean(stage) || results[path]?.before !== undefined} onClick={() => start("before")}>Start the pre-check</button>
        <button type="button" disabled={!ready || Boolean(stage) || results[path]?.before === undefined || Boolean(report)} onClick={() => start("after")}>Start the post-check</button>
      </div>
      {!stage && (
        <details>
          <summary>Lessons for this pilot</summary>
          <ol>{forms.lessons.map(([id, title]) => <li key={id}><a href={academyUrl(`lessons/${id}`)}>{title}</a></li>)}</ol>
        </details>
      )}
      {stage && (
        <form className="knowledge-check module-questions" onSubmit={submit}>
          <h2>{stage === "before" ? "Pre-check" : "Post-check"}</h2>
          {forms[stage].map((item, index) => (
            <fieldset className="card" key={item.prompt}>
              <legend>{item.prompt}</legend>
              {item.options.map((option, optionIndex) => (
                <label className="answer-choice" key={option}>
                  <input type="radio" name={`pilot-item-${index}`} value={optionIndex} required checked={selected[index] === String(optionIndex)}
                    onChange={() => setSelected(previous => ({ ...previous, [index]: String(optionIndex) }))} />
                  {option}
                </label>
              ))}
            </fieldset>
          ))}
          <div className="button-row">
            <button type="submit">Save {stage === "before" ? "pre-check" : "post-check"}</button>
            <button type="button" onClick={() => setStage(undefined)}>Cancel this check</button>
          </div>
        </form>
      )}
      <p role="status">{message}</p>
      {report && (
        <section className="card">
          <h2>Paired scores</h2>
          <p>Before {report.before} of {report.possible} · After {report.after} of {report.possible}</p>
          <button type="button" onClick={() => downloadJson(JSON.stringify(report, null, 2), "vector-school-pilot-scores.json")}>Download paired scores</button>
        </section>
      )}
      {Object.keys(results).length > 0 && !stage && (
        <details className="pilot-clear">
          <summary>Clear saved pilot scores</summary>
          <button type="button" onClick={clear}>Clear both paths’ pilot scores</button>
        </details>
      )}
    </>
  );
}
