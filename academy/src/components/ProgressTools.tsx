import { useEffect, useState, type ChangeEvent } from "react";
import { readProgress, resetProgress, writeProgress } from "../lib/progress";
import { emptyProgress, mergeProgress, parseProgress, type GuestProgress } from "../lib/progress-model";
import { academyUrl } from "../lib/routes";

interface Props {
  lessonTitles: Record<string, string>;
}

export default function ProgressTools({ lessonTitles }: Props) {
  const [data, setData] = useState(emptyProgress);
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [busy, setBusy] = useState(false);
  const records = Object.entries(data.lessons)
    .filter(([id]) => Object.hasOwn(lessonTitles, id))
    .sort(([, a], [, b]) => b.lastAccessed.localeCompare(a.lastAccessed));

  useEffect(() => {
    let active = true;
    readProgress().then(progress => {
      if (!active) return;
      setData(progress);
      setReady(true);
    }).catch(() => {
      if (active) setStatus("This browser did not let the academy read local progress.");
    });
    return () => { active = false; };
  }, []);

  async function exportBackup() {
    try {
      const current = await readProgress();
      const url = URL.createObjectURL(new Blob([JSON.stringify(current, null, 2)], { type: "application/json" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "vector-school-academy-progress.json";
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("Backup downloaded.");
    } catch {
      setStatus("Could not read browser storage to export a backup.");
    }
  }

  async function importBackup(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    setBusy(true);
    try {
      if (file.size > 2_000_000) throw new Error("Choose a backup smaller than 2 MB.");
      const incoming: GuestProgress = parseProgress(JSON.parse(await file.text()));
      const merged = await writeProgress(current => mergeProgress(current, incoming));
      setData(merged);
      setStatus("Backup imported. Existing notes were preserved.");
    } catch (error) {
      setStatus(error instanceof SyntaxError ? "The file is not valid JSON." : error instanceof Error ? error.message : "Could not import this backup.");
    } finally {
      setBusy(false);
    }
  }

  async function clear() {
    setBusy(true);
    try {
      await resetProgress();
      setData(emptyProgress());
      setConfirmReset(false);
      setStatus("Academy preview progress was cleared.");
    } catch {
      setStatus("Could not clear your local progress.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="card">
        <h2>Continue learning</h2>
        {ready && records.length === 0 && <p>Your saved lessons will appear here.</p>}
        <ul>
          {records.map(([id, lesson]) => (
            <li key={id}>
              <a href={`${academyUrl(`lessons/${id}`)}${lesson.lastSection ? `#${lesson.lastSection}` : ""}`}>{lessonTitles[id]}</a>
              {lesson.reviewDue && <span> · First review due {lesson.reviewDue}</span>}
            </li>
          ))}
        </ul>
      </section>
      <section className="card progress-card">
        <h2>Back up your work</h2>
        <p>Progress is stored in this browser. Use a backup to move academy progress to another browser or device.</p>
        <div className="button-row">
          <button type="button" onClick={() => void exportBackup()} disabled={!ready || busy}>Export progress</button>
        </div>
        <label className="file-control">
          Import an academy backup
          <input type="file" accept=".json,application/json" onChange={event => void importBackup(event)} disabled={!ready || busy} />
        </label>
      </section>
      <section className="card progress-card">
        <h2>Clear preview progress</h2>
        <p>This clears the progress saved by the academy preview on this device. Your original school progress is stored separately.</p>
        {confirmReset ? (
          <div className="button-row">
            <button type="button" onClick={() => void clear()} disabled={busy}>Clear academy progress</button>
            <button type="button" onClick={() => setConfirmReset(false)} disabled={busy}>Cancel</button>
          </div>
        ) : <button type="button" onClick={() => setConfirmReset(true)} disabled={!ready || busy}>Reset progress…</button>}
        <p role="status">{status}</p>
      </section>
    </>
  );
}
