import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { academyUrl } from "../lib/routes";
import { calendarDay } from "../lib/progress-model";
import { downloadJson } from "../lib/download";
import { assignLabPresentation, labStudyFollowup, labStudyItems, labStudyReport, readLabStudy, recordLabStudy, studyPresentations, type LabStudyRun } from "../lib/lab-study";

const storageKey = "vector-school.academy.lab-study";
const load = () => readLabStudy(JSON.parse(localStorage.getItem(storageKey) ?? "null"));

export default function LabStudy() {
  const [run, setRun] = useState<LabStudyRun>();
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState("");
  const [message, setMessage] = useState("");
  const status = useRef<HTMLParagraphElement>(null);
  const followup = run && labStudyFollowup(run, today);
  const stage = !run?.immediate ? "immediate" : followup === "open" ? "delayed" : undefined;

  useEffect(() => {
    function refresh() {
      try {
        setRun(load());
        setToday(calendarDay());
        setReady(true);
      } catch {
        setMessage("The study needs browser storage to keep your assignment and follow-up. You can still use the lesson.");
      }
    }
    refresh();
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  function save(next: LabStudyRun, confirmation: string) {
    localStorage.setItem(storageKey, JSON.stringify(next));
    setRun(next);
    setMessage(confirmation);
    status.current?.focus();
  }

  function begin() {
    try {
      const value = crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
      const next = load() ?? { assigned: assignLabPresentation(value) };
      save(next, `Assigned to ${next.assigned} first.`);
    } catch {
      setMessage("Could not save an assignment. Use the lesson directly or contact your facilitator.");
    }
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!stage) return;
    const values = new FormData(event.currentTarget);
    const choices = labStudyItems[stage].map((_, index) => values.get(`question-${index}`));
    if (choices.some(value => value === null)) return;
    const score = labStudyItems[stage].filter((item, index) => choices[index] === String(item.correct)).length;
    const used = studyPresentations.find(mode => mode === values.get("presentation"));
    try {
      const previous = load();
      if (!previous) return;
      const next = recordLabStudy(previous, stage, score, calendarDay(), used);
      if (next === previous) {
        setRun(previous);
        setToday(calendarDay());
        setMessage("This check is already saved or outside its follow-up window.");
        return;
      }
      save(next, "Check saved in this browser.");
    } catch {
      setMessage("The check could not be saved. Keep this page open and try again.");
    }
  }

  function clear() {
    try {
      localStorage.removeItem(storageKey);
      setRun(undefined);
      setMessage("Lab study data cleared from this browser.");
    } catch {
      setMessage("Could not remove the lab study from browser storage.");
    }
  }

  return (
    <>
      {!run ? <button type="button" disabled={!ready} onClick={begin}>Join and receive an assignment</button> : (
        <>
          <h2>Your starting presentation</h2>
          <p><strong>{run.assigned}</strong> first. Both views and the text and table remain available. Use the presentation you need.</p>
          {!run.immediate && (
            <ol>
              <li><a href={`${academyUrl("lessons/gradient-descent")}#lesson-lab`} target="_blank" rel="noopener">Open Gradient Descent in a new tab</a>. {run.assigned === "3D" ? "Select Open the 3D view." : "Start in the 2D map."}</li>
              <li>Keep the convex bowl, default starting position, and zero momentum. Predict what will happen at a learning rate of 0.25. Step twice and read the losses.</li>
              <li>Change only the rate to 1.25. Step twice again and compare the losses and crossings. Return here when you can explain the difference.</li>
            </ol>
          )}
          {stage && (
            <form key={stage} className="knowledge-check module-questions" onSubmit={submit}>
              <h2>{stage === "immediate" ? "Transfer check" : "Seven-day transfer check"}</h2>
              {stage === "immediate" && (
                <p>
                  <label htmlFor="used-presentation">Which presentation did you use?</label>{" "}
                  <select id="used-presentation" name="presentation" required defaultValue="">
                    <option value="" disabled>Choose a presentation</option>
                    {studyPresentations.map(mode => <option key={mode}>{mode}</option>)}
                  </select>
                </p>
              )}
              {labStudyItems[stage].map((item, index) => (
                <fieldset className="card" key={item.prompt}>
                  <legend>{item.prompt}</legend>
                  {item.options.map((choice, optionIndex) => (
                    <label className="answer-choice" key={choice}>
                      <input type="radio" name={`question-${index}`} value={optionIndex} required />
                      {choice}
                    </label>
                  ))}
                </fieldset>
              ))}
              <button type="submit">{stage === "immediate" ? "Save transfer check" : "Save seven-day check"}</button>
            </form>
          )}
          {run.immediate && followup === "waiting" && <p>Return on days 7–13 after saving the first check.</p>}
          {followup === "closed" && <p>The follow-up window has closed.</p>}
          {followup === "saved" && <p>Seven-day check saved.</p>}
          <div className="button-row">
            <button type="button" onClick={() => downloadJson(JSON.stringify(labStudyReport(run), null, 2), "vector-school-lab-study.json")}>Download lab study report</button>
          </div>
          <details>
            <summary>Remove this browser’s lab study data</summary>
            <button type="button" onClick={clear}>Clear lab study data</button>
          </details>
        </>
      )}
      <p ref={status} role="status" tabIndex={-1}>{message}</p>
    </>
  );
}
