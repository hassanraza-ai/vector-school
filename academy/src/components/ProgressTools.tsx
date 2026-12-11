import { useEffect, useState, type ChangeEvent } from "react";
import { clearLegacyArchive, isProgressTemporary, readLegacyBackups, readProgress, resetProgress, saveLegacyBackup, writeProgress } from "../lib/progress";
import { downloadJson } from "../lib/download";
import { calendarDay, emptyProgress, mergeProgress, parseProgress, pendingReview, type GuestProgress } from "../lib/progress-model";
import { isLegacyProgress, legacyBackup, originalProgressKey, type LegacyBackup } from "../lib/legacy-progress";
import { academyUrl } from "../lib/routes";
import StudyDashboard from "./StudyDashboard";
import type { DashboardPath } from "../lib/study-dashboard";

interface Props {
  destinations: Record<string, { title: string; url: string }>;
  dashboard: DashboardPath[];
}

export default function ProgressTools({ destinations, dashboard }: Props) {
  const [data, setData] = useState(emptyProgress);
  const [archives, setArchives] = useState<LegacyBackup[]>([]);
  const [archiveStatus, setArchiveStatus] = useState("");
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);
  const [temporary, setTemporary] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmArchiveReset, setConfirmArchiveReset] = useState(false);
  const [busy, setBusy] = useState(false);
  const records = Object.entries(data.lessons)
    .filter(([id]) => Object.hasOwn(destinations, id))
    .sort(([, a], [, b]) => b.lastAccessed.localeCompare(a.lastAccessed));

  const due = records.flatMap(([id, lesson]) => {
    const day = pendingReview(lesson);
    return day && day <= calendarDay() ? [{ id, day }] : [];
  }).sort((a, b) => a.day.localeCompare(b.day));

  useEffect(() => {
    let active = true;
    readProgress().then(progress => {
      if (!active) return;
      setData(progress);
      setTemporary(isProgressTemporary());
      setReady(true);
    }).catch(() => {
      if (active) setStatus("This browser did not let the academy read local progress.");
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    async function loadArchives() {
      try {
        const saved = await readLegacyBackups();
        if (active) setArchives(saved);
        if (window.localStorage.getItem("vector-school.academy.skip-original-copy") === "1") return;
        const original = window.localStorage.getItem(originalProgressKey);
        if (original) {
          const copied = await saveLegacyBackup(legacyBackup(JSON.parse(original), "browser"));
          if (active) setArchives(copied);
        }
      } catch {
        if (active) setArchiveStatus("Could not copy an original school backup from this browser. You can import a saved file.");
      }
    }
    void loadArchives();
    return () => { active = false; };
  }, []);

  async function exportBackup() {
    try {
      const current = await readProgress();
      downloadJson(JSON.stringify(current, null, 2), "vector-school-academy-progress.json");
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
      const raw: unknown = JSON.parse(await file.text());
      if (isLegacyProgress(raw)) {
        setArchives(await saveLegacyBackup(legacyBackup(raw, "file")));
        setArchiveStatus("Original school backup archived. Download it here to use it again in the original school.");
        return;
      }
      const incoming: GuestProgress = parseProgress(raw);
      const merged = await writeProgress(current => mergeProgress(current, incoming));
      setData(merged);
      setTemporary(isProgressTemporary());
      setStatus(isProgressTemporary() ? "Backup opened on this page. Download temporary progress to keep changes." : "Backup imported. Existing notes were preserved.");
    } catch (error) {
      setStatus(error instanceof SyntaxError ? "The file is not valid JSON." : error instanceof Error ? error.message : "Could not import this backup.");
    } finally {
      setBusy(false);
    }
  }

  async function clearArchive() {
    setBusy(true);
    try {
      window.localStorage.setItem("vector-school.academy.skip-original-copy", "1");
      await clearLegacyArchive();
      setArchives([]);
      setConfirmArchiveReset(false);
      setArchiveStatus("Archived backup copies cleared from the academy.");
    } catch {
      setArchiveStatus("Could not clear the archive.");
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
      setStatus(temporary ? "Temporary progress was cleared from this page." : "Academy preview progress was cleared.");
    } catch {
      setStatus("Could not clear your local progress.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {ready && <StudyDashboard data={data} paths={dashboard} />}
      <section className="card">
        <h2>Continue learning</h2>
        {ready && records.length === 0 && <p>Your saved lessons will appear here.</p>}
        <ul>
          {records.map(([id, lesson]) => (
            <li key={id}>
              <a href={`${destinations[id].url}${lesson.lastSection ? `#${lesson.lastSection}` : ""}`}>{destinations[id].title}</a>
              {pendingReview(lesson) && <span> · Review due {pendingReview(lesson)}</span>}
            </li>
          ))}
        </ul>
      </section>
      {due.length > 0 && (
        <section className="card progress-card">
          <h2>Reviews due</h2>
          <a className="button" href={academyUrl("review")}>Start a mixed review session</a>
          <ul>{due.map(({ id, day }) => (
            <li key={id}><a href={`${destinations[id].url}#review`}>Review {destinations[id].title}</a> · <time dateTime={day}>{day}</time></li>
          ))}</ul>
        </section>
      )}
      <section className="card progress-card">
        <h2>Back up your work</h2>
        <p>Use a backup to move academy progress to another browser or device. Import adds attempts and fills gaps. When text differs, it keeps the notes, reflections, and rubric selections already in this browser.</p>
        <div className="button-row">
          <button type="button" onClick={() => void exportBackup()} disabled={!ready || busy}>Export progress</button>
        </div>
        <label className="file-control">
          Import a Vector School backup
          <input type="file" accept=".json,application/json" onChange={event => void importBackup(event)} disabled={!ready || busy} />
        </label>
      </section>
      <section className="card progress-card">
        <h2>Original school backups</h2>
        <p>Keep a copy of your original lesson history and workshop drafts. Use these files with My Progress in the original school.</p>
        {archives.length === 0 && <p>Your original school backups will appear here.</p>}
        <ul>
          {archives.map(archive => (
            <li key={archive.json}>
              <p>{archive.source === "browser" ? "From this browser" : "Imported"} · {archive.lessons} {archive.lessons === 1 ? "lesson" : "lessons"} · {archive.projects} {archive.projects === 1 ? "project" : "projects"}</p>
              <button
                type="button"
                onClick={() => downloadJson(archive.json, `vector-school-progress-${archive.savedAt.slice(0, 10)}.json`)}
              >Download original backup</button>
            </li>
          ))}
        </ul>
        {archives.length > 0 && (
          confirmArchiveReset ? (
            <div className="button-row">
              <button type="button" onClick={() => void clearArchive()} disabled={busy}>Clear archived copies</button>
              <button type="button" onClick={() => setConfirmArchiveReset(false)} disabled={busy}>Cancel archive removal</button>
            </div>
          ) : <button type="button" onClick={() => setConfirmArchiveReset(true)} disabled={busy}>Remove archived copies…</button>
        )}
        <p role="status">{archiveStatus}</p>
      </section>
      <section className="card progress-card">
        <h2>Clear new lesson progress</h2>
        <p>{temporary ? "This clears the academy work held on this page." : "This deletes your academy lesson attempts, notes, and project assessments from this browser."}</p>
        <p>Export a backup first if you want to keep a copy.</p>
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
