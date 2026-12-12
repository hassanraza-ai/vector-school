import { useEffect, useId, useState, type SubmitEvent } from "react";
import { downloadJson } from "../lib/download";
import { rubricLevels, type ProjectProgress, type RubricLevel } from "../lib/progress-model";
import { isProgressTemporary, readProgress, writeProgress } from "../lib/progress";
import { recordStudyEvent } from "../lib/study-log";

interface Props {
  id: string;
  criteria: Array<{ id: string; label: string }>;
}

export default function ProjectAssessment({ id, criteria }: Props) {
  const key = useId();
  const [levels, setLevels] = useState<ProjectProgress["levels"]>({});
  const [reflection, setReflection] = useState("");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    let active = true;
    readProgress().then(progress => {
      if (!active) return;
      const saved = progress.projects?.[id];
      if (saved) {
        setLevels(saved.levels);
        setReflection(saved.reflection);
      }
      setReady(true);
    }).catch(() => {
      if (!active) return;
      setReady(true);
      setStatus("Browser storage is unavailable. You can download your work from this tab.");
    });
    return () => { active = false; };
  }, [id]);

  function change(criterion: string, value: string) {
    setLevels(previous => {
      const next = { ...previous };
      if (value === "") delete next[criterion];
      else next[criterion] = value as RubricLevel;
      return next;
    });
  }

  function currentDraft(): ProjectProgress {
    return { levels, reflection: reflection.trim(), updatedAt: new Date().toISOString() };
  }

  async function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus("Saving…");
    const draft = currentDraft();
    try {
      await writeProgress(previous => ({ ...previous, projects: { ...previous.projects, [id]: draft } }));
      recordStudyEvent({ name: "project_self_assessed", projectId: id });
      setStatus(isProgressTemporary() ? "Assessment kept on this page. Download a copy to save it." : "Project self-assessment saved in this browser.");
    } catch {
      setStatus("Could not save the assessment in this browser. Download your work to keep it.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="card self-assessment" data-pagefind-ignore onSubmit={save}>
      <h3>Record a self-assessment</h3>
      <p>Choose levels using the rubric and record the evidence for each judgment. Saving keeps your assessment in this browser. Download a copy for your records.</p>
      <div className="lab-controls">
        {criteria.map(criterion => (
          <div key={criterion.id}>
            <label htmlFor={`${key}-${criterion.id}`}>{criterion.label}</label>
            <select id={`${key}-${criterion.id}`} disabled={!ready || busy}
              value={levels[criterion.id] ?? ""} onChange={event => change(criterion.id, event.currentTarget.value)}>
              <option value="">Choose a level</option>
              {rubricLevels.map(level => (
                <option key={level} value={level}>{level[0].toUpperCase() + level.slice(1)}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <label htmlFor={`${key}-reflection`}>Evidence and remaining limitations</label>
      <textarea id={`${key}-reflection`} value={reflection} maxLength={4000} disabled={!ready || busy}
        onChange={event => setReflection(event.currentTarget.value)} />
      <div className="button-row">
        <button type="submit" disabled={!ready || busy}>Save self-assessment</button>
        <button type="button" disabled={!ready || busy}
          onClick={() => downloadJson(JSON.stringify({ version: 1, project: id, ...currentDraft() }, null, 2), `${id}-self-assessment.json`)}>
          Download self-assessment
        </button>
      </div>
      <p role="status">{status}</p>
    </form>
  );
}
