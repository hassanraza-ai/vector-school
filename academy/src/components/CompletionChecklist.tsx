import { useEffect, useState } from "react";
import { completionChecklist, type ChecklistPath } from "../lib/completion-checklist";
import { downloadJson } from "../lib/download";
import { readProgress, progressChange } from "../lib/progress";
import type { GuestProgress } from "../lib/progress-model";

export default function CompletionChecklist({ paths }: { paths: ChecklistPath[] }) {
  const [selected, select] = useState(paths[0].id);
  const [progress, setProgress] = useState<GuestProgress>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    const update = () => readProgress().then(data => {
      if (active) setProgress(data);
    }).catch(() => { if (active) setFailed(true); });
    update();
    window.addEventListener(progressChange, update);
    return () => { active = false; window.removeEventListener(progressChange, update); };
  }, []);
  if (failed) return <p>Saved progress could not be read. Use the published criteria below to check your work.</p>;
  if (!progress) return <p>Enable JavaScript to compare your saved work with the path requirements.</p>;
  const path = paths.find(item => item.id === selected)!;
  const report = completionChecklist(path, progress);
  const complete = report.modules.filter(check => check.recall && check.application).length;
  const proficient = report.criteria.filter(item => item.selfRatedProficient).length;
  return (
    <div className="practice-settings">
      <label htmlFor="checklist-path">Choose a path</label>
      <select id="checklist-path" value={selected} onChange={event => select(event.target.value)}>
        {paths.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select>
      <p role="status">{complete} of {report.modules.length} module checks complete · {proficient} of {report.criteria.length} criteria self-rated proficient or higher.</p>
      <ul>{report.modules.map(({ title, recall, application }, i) => (
        <li key={path.modules[i].check.id}>
          <a href={path.modules[i].url}>{title}</a> · {recall ? "Recall passed" : "Recall needed"} · {application ? "Application passed" : "Application needed"}
        </li>
      ))}</ul>
      <h3><a href={path.project.url}>{report.project}</a></h3>
      <ul>{report.criteria.map(row => (
        <li key={row.title}>{row.title} · {row.selfRatedProficient ? "Self-rated proficient or higher" : "Check your evidence"}</li>
      ))}</ul>
      <h3>Evidence for a reviewer</h3>
      <ol>{report.remainingEvidence.map(item => <li key={item}>{item}</li>)}</ol>
      <p>The download includes the checklist and completion indicators. Your notes and individual answers stay out of the file.</p>
      <button type="button" onClick={() => downloadJson(JSON.stringify(report, null, 2), path.id + "-study-checklist.json")}>Download my study checklist</button>
    </div>
  );
}
