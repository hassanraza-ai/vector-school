import { useEffect, useState, type SubmitEvent } from "react";
import { emptyLesson } from "../lib/progress-model";
import { isProgressTemporary, readProgress, writeProgress } from "../lib/progress";

export default function LessonNotes({ id }: { id: string }) {
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    readProgress().then(progress => {
      if (!active) return;
      setNotes(progress.lessons[id]?.notes ?? "");
      setReady(true);
    }).catch(() => {
      if (active) setStatus("Browser storage is unavailable.");
    });
    return () => { active = false; };
  }, [id]);

  async function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Saving…");
    setSaving(true);
    try {
      await writeProgress(progress => {
        const current = progress.lessons[id] ?? emptyLesson();
        return {
          ...progress,
          lessons: {
            ...progress.lessons,
            [id]: {
              ...current,
              notes: notes.trim(),
              lastAccessed: new Date().toISOString(),
              lastSection: current.lastSection || "lesson-notes",
            },
          },
        };
      });
      setStatus(isProgressTemporary() ? "Notes kept on this page. Download temporary progress to save them." : "Notes saved in this browser.");
    } catch {
      setStatus("Could not save your notes. They are still available in this tab.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} data-pagefind-ignore>
      <label htmlFor="private-lesson-notes">Notes for this lesson</label>
      <textarea
        id="private-lesson-notes"
        rows={5}
        value={notes}
        maxLength={4000}
        onChange={event => setNotes(event.currentTarget.value)}
        disabled={!ready || saving}
      />
      <div className="button-row">
        <button type="submit" disabled={!ready || saving}>Save notes</button>
      </div>
      <p role="status">{status}</p>
    </form>
  );
}
