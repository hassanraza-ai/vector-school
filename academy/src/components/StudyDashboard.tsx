import { useEffect, useRef, useState } from "react";
import { academyUrl } from "../lib/routes";
import { studyDashboard, type DashboardPath } from "../lib/study-dashboard";
import type { GuestProgress } from "../lib/progress-model";

const key = "vector-school.academy.dashboard";
type Preferences = { goal: number; day: string; skipped: string[]; showBadges: boolean };
const initial: Preferences = { goal: 0, day: "", skipped: [], showBadges: false };

export default function StudyDashboard({ data, paths }: { data: GuestProgress; paths: DashboardPath[] }) {
  const [preferences, setPreferences] = useState(initial);
  const [message, setMessage] = useState("");
  const nextHeading = useRef<HTMLHeadingElement>(null);
  const model = studyDashboard(data, paths, { review: academyUrl("review"), explore: academyUrl("paths") });
  const skipped = preferences.day === model.today ? preferences.skipped : [];
  const featured = model.actions.find(action => !skipped.includes(action.id));

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "{}");
      const goal = Number.isInteger(saved.goal) && saved.goal >= 0 && saved.goal <= 7 ? saved.goal : 0;
      const day = typeof saved.day === "string" ? saved.day : "";
      const skipped = Array.isArray(saved.skipped)
        ? saved.skipped.filter((action: unknown): action is string => typeof action === "string").slice(0, 8)
        : [];
      setPreferences({ goal, day, skipped, showBadges: saved.showBadges === true });
    } catch {
      // Browser preferences are optional and study remains available.
    }
  }, []);

  function save(next: Preferences) {
    setPreferences(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setMessage("");
    } catch {
      setMessage("This dashboard choice will stay in this tab.");
    }
  }

  return (
    <>
      <section className="card progress-card">
        <h2 ref={nextHeading} tabIndex={-1}>Suggested next step</h2>
        {model.latestLesson && <p>Last lesson · {model.latestLesson.title}</p>}
        <p>{model.dueCount} {model.dueCount === 1 ? "review due" : "reviews due"}</p>
        {featured ? (
          <>
            <p>{featured.reason}</p>
            <div className="button-row">
              <a className="button" href={featured.url}>{featured.title}</a>
              <button type="button" onClick={() => {
                save({ ...preferences, day: model.today, skipped: [...skipped, featured.id] });
                nextHeading.current?.focus();
              }}>Skip for today</button>
            </div>
          </>
        ) : <p>You’ve skipped today’s suggestions.</p>}
        {skipped.length > 0 && (
          <button type="button" onClick={() => {
            save({ ...preferences, skipped: [] });
            nextHeading.current?.focus();
          }}>Restore skipped suggestions</button>
        )}
        <p role="status">{message}</p>
      </section>
      <section className="card progress-card">
        <h2>Your weekly goal</h2>
        <p>Count lessons you first mastered since Monday. Your goal stays in this browser.</p>
        <label htmlFor="weekly-mastery-goal">Lessons to master per week</label>{" "}
        <select id="weekly-mastery-goal" value={preferences.goal}
          onChange={event => save({ ...preferences, goal: Number(event.currentTarget.value) })}>
          <option value={0}>No goal</option>
          {Array.from({ length: 7 }, (_, index) => index + 1).map(goal => <option key={goal} value={goal}>{goal}</option>)}
        </select>
        <p role="status">
          {preferences.goal ? `${model.weeklyMastered} of ${preferences.goal} lessons mastered this week.`
            : `${model.weeklyMastered} ${model.weeklyMastered === 1 ? "lesson" : "lessons"} mastered this week.`}
        </p>
      </section>
      {model.projects.length > 0 && (
        <section className="card progress-card">
          <h2>Capstone milestones</h2>
          <ul>{model.projects.map(project => (
            <li key={project.id}><a href={project.url}>{project.title}</a> · {project.assessed} of {project.criteria.length} rubric criteria self-assessed</li>
          ))}</ul>
        </section>
      )}
      <section className="card progress-card">
        <h2>Skills</h2>
        <label className="inline-control">
          <input type="checkbox" checked={preferences.showBadges}
            onChange={event => save({ ...preferences, showBadges: event.currentTarget.checked })} />
          Show my mastery badges
        </label>
        {preferences.showBadges && (
          <>
            <h3>Earned badges</h3>
            {model.badges.length ? <ul>{model.badges.map(badge => (
              <li key={badge.name}><strong>{badge.name}</strong><p>{badge.evidence}</p></li>
            ))}</ul> : <p>Your badges will appear as you pass checks or return for scheduled review.</p>}
          </>
        )}
        {model.recent.length > 0 && <>
          <h3>Recently mastered</h3>
          <ul>{model.recent.map(item => <li key={item.id}><a href={item.url}>{item.title}</a></li>)}</ul>
        </>}
        {model.skills.map(path => (
          <details key={path.id}>
            <summary>{path.title} · {path.objectives.filter(item => item.masteredAt).length} of {path.objectives.length} objectives mastered</summary>
            <ul>{path.objectives.map(item => (
              <li key={item.id}><a href={item.url}>{item.title}</a> · {item.masteredAt ? "Mastered" : "Evidence to earn"}</li>
            ))}</ul>
          </details>
        ))}
      </section>
    </>
  );
}
