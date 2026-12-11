import { useEffect, useState, type SubmitEvent } from "react";
import { academyUrl } from "../lib/routes";
import { downloadJson } from "../lib/download";
import { calendarDay } from "../lib/progress-model";
import { pilotFollowups, pilotInventories, pilotReport, readPilotRun, recordPilotScore, type PilotPath, type PilotRun, type PilotStage } from "../lib/pilot-inventory";

const storageKey = "vector-school.academy.pilot";
const checkLabels = { before: "pre-check", after: "post-check", day7: "7-day check", day30: "30-day check" };

function loadResults(): PilotRun {
  const raw = localStorage.getItem(storageKey);
  return raw ? readPilotRun(JSON.parse(raw)) : {};
}

export default function PilotChecks() {
  const [path, setPath] = useState<PilotPath>("foundations");
  const [results, setResults] = useState<PilotRun>({});
  const [stage, setStage] = useState<PilotStage>();
  const [selected, setSelected] = useState<Record<number, string>>({});
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState("");
  const forms = pilotInventories[path];
  const report = pilotReport(results, path);
  const followups = pilotFollowups(results[path], today);

  useEffect(() => {
    function updateDay() { setToday(calendarDay()); }
    updateDay();
    try { setResults(loadResults()); }
    catch { setMessage("Pilot progress is unavailable in this browser. You can complete the pre-check and post-check in this tab."); }
    setReady(true);
    window.addEventListener("focus", updateDay);
    return () => window.removeEventListener("focus", updateDay);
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
    if (items.some((_, index) => selected[index] === undefined)) return;
    const updated = recordPilotScore(results, path, stage, score, calendarDay());
    if (updated === results) {
      setStage(undefined);
      setMessage("This check is outside its collection window or already saved.");
      return;
    }
    setResults(updated);
    setStage(undefined);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
      setMessage(stage === "before" ? "First check saved. Study the three lessons before returning." : "Check saved. You can download your scores below.");
    } catch {
      setMessage("Could not save across visits. The scores are available in this tab.");
    }
  }

  function clear() {
    setResults({});
    setStage(undefined);
    try {
      localStorage.removeItem(storageKey);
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
          <h2>{checkLabels[stage][0].toUpperCase() + checkLabels[stage].slice(1)}</h2>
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
            <button type="submit">Save {checkLabels[stage]}</button>
            <button type="button" onClick={() => setStage(undefined)}>Cancel this check</button>
          </div>
        </form>
      )}
      <p role="status">{message}</p>
      {report && !stage && (
        <section className="card">
          <h2>Paired scores</h2>
          <p>Before {report.before} of {report.possible} · After {report.after} of {report.possible}</p>
          {results[path]?.afterDate ? (
            <ul>
              {followups.map(({ stage, from, to, saved, state }) => (
                <li key={stage}>
                  {saved ? <p>{from}-day check · {saved.score} of {report.possible} on day {saved.elapsedDays}</p> :
                    <p>{from}-day check · {state === "missed" ? "Window closed" : `Available on days ${from}–${to} after your post-check`}</p>}
                  {state === "open" && <button type="button" onClick={() => start(stage)}>Start the {checkLabels[stage]}</button>}
                </li>
              ))}
            </ul>
          ) : <p>This saved pair predates follow-up scheduling.</p>}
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
