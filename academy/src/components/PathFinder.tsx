import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { finderQuestions, findPaths, readFinderAnswers, type FinderCatalog } from "../lib/path-finder";
import { academyUrl } from "../lib/routes";
import { recordStudyEvent } from "../lib/study-log";

export default function PathFinder({ catalog }: { catalog: FinderCatalog }) {
  const [ready, setReady] = useState(false);
  const [plan, setPlan] = useState<ReturnType<typeof findPaths>>();
  const [error, setError] = useState("");
  const results = useRef<HTMLHeadingElement>(null);
  const first = useRef<HTMLSelectElement>(null);

  useEffect(() => { setReady(true); }, []);
  useEffect(() => { if (plan) results.current?.focus(); }, [plan]);

  function recommend(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const preferences = readFinderAnswers(new FormData(event.currentTarget));
    if (!preferences) {
      setError("Choose an answer to each question.");
      return;
    }
    setError("");
    setPlan(findPaths(preferences, catalog));
  }

  return (
    <>
      <form className="card path-finder-form" onSubmit={recommend} data-pagefind-ignore>
        <fieldset disabled={!ready}>
          <legend>About your study plans</legend>
          <div className="path-finder-fields">
            {finderQuestions.map(({ id, label, options }, index) => (
              <div key={id}>
                <label htmlFor={id}>{label}</label>
                <select id={id} name={id} ref={index === 0 ? first : null} required defaultValue="">
                  <option value="" disabled>Choose an answer</option>
                  {Object.entries(options).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div className="button-row"><button type="submit">Show my study plan</button></div>
        </fieldset>
        {error && <p role="alert">{error}</p>}
      </form>
      {plan && (
        <section className="path-finder-results" aria-labelledby="finder-results">
          <h2 id="finder-results" ref={results} tabIndex={-1}>Your study plan</h2>
          <div className="path-grid">
            {plan.ranked.map((path, index) => (
              <article className="card" key={path.id}>
                <p className="label">{index === 0 ? "Start here" : "Another option"}</p>
                <h3><a href={academyUrl(`paths/${path.id}`)} onClick={() => recordStudyEvent({ name: "path_selected", pathId: path.id, source: "path-finder" })}>{path.title}</a></h3>
                <p>{path.reason}</p>
                <p>{path.lessons.reduce((total, lesson) => total + lesson.minutes, 0)} min of preview lessons plus {path.project.hours[0]}–{path.project.hours[1]} hours for {path.project.title.toLowerCase()}.</p>
                {path.gaps.length > 0 ? (
                  <>
                    <p>Before starting this path:</p>
                    <ul>{path.gaps.map(gap => <li key={gap}>{gap}</li>)}</ul>
                    <a href={academyUrl("readiness")}>Try the Python and statistics warm-up</a>
                  </>
                ) : (
                  <p>{path.id === "ai-foundations" ? "You can do the lessons and audit without coding." : "Check the path overview for the full prerequisites before starting."}</p>
                )}
              </article>
            ))}
          </div>
          <section className="lesson">
            <h2>Your first seven days</h2>
            <p>Start with {plan.ranked[0].title}. The plan uses part of your {plan.hours} hours, with space for practice, setup, or a break.</p>
            <ol>
              {plan.week.map(row => (
                <li key={row.day}>
                  <strong>Day {row.day} · about {row.minutes} min</strong>
                  {row.lessons.length > 0 && (
                    <ul>{row.lessons.map(lesson => <li key={lesson.id}><a href={academyUrl(`lessons/${lesson.id}`)}>{lesson.title}</a></li>)}</ul>
                  )}
                  <p>{row.task}</p>
                </li>
              ))}
              <li>
                <strong>Day 6 · about {plan.projectMinutes} min</strong>
                <p>{plan.projectTask} <a href={academyUrl(`projects/${plan.ranked[0].project.id}`)}>Open the capstone brief</a>.</p>
              </li>
              <li>
                <strong>Day 7 · about 10 min</strong>
                <p>{plan.wrapUp}</p>
              </li>
            </ol>
            <button type="button" onClick={() => first.current?.focus()}>Edit my answers</button>
          </section>
        </section>
      )}
    </>
  );
}
