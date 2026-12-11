import { useEffect, useRef, useState } from "react";
import KnowledgeCheck from "./KnowledgeCheck";
import { addReviewAttempt, calendarDay, pendingReview, type Attempt, type GuestProgress } from "../lib/progress-model";
import { isProgressTemporary, readProgress, writeProgress } from "../lib/progress";
import { makeReviewQueue, reviewSessionLimit, type ReviewLesson } from "../lib/review-queue";
import { academyUrl } from "../lib/routes";
import { recordStudyEvent } from "../lib/study-log";

type QueueItem = ReturnType<typeof makeReviewQueue>["items"][number];

export default function ReviewQueue({ lessons }: { lessons: ReviewLesson[] }) {
  const [progress, setProgress] = useState<GuestProgress>();
  const [active, setActive] = useState<QueueItem>();
  const [recorded, setRecorded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const summary = useRef<HTMLParagraphElement>(null);
  const today = calendarDay();
  const queue = progress && makeReviewQueue(progress, lessons, today);

  useEffect(() => {
    let mounted = true;
    void readProgress().then(data => { if (mounted) setProgress(data); });
    return () => { mounted = false; };
  }, []);

  useEffect(() => { if (active) heading.current?.focus(); }, [active]);

  async function advance() {
    const current = await readProgress();
    const next = makeReviewQueue(current, lessons, calendarDay(), active?.lesson.concept);
    setProgress(current);
    setActive(next.items[0]);
    setRecorded(false);
    setStatus("");
    if (!next.items.length) requestAnimationFrame(() => summary.current?.focus());
  }

  function pause() {
    setActive(undefined);
    setRecorded(false);
    setStatus("Review paused. Your submitted answers are kept.");
    requestAnimationFrame(() => (startButton.current ?? summary.current)?.focus());
  }

  async function record(attempt: Attempt) {
    if (!active) return;
    const id = active.lesson.id;
    const day = calendarDay();
    setSaving(true);
    try {
      const stored = await writeProgress(previous => {
        const lesson = previous.lessons[id];
        if (!lesson) return previous;
        return { ...previous, lessons: { ...previous.lessons, [id]: addReviewAttempt(lesson, attempt, day) } };
      });
      const lesson = stored.lessons[id];
      const due = lesson && pendingReview(lesson);
      if (lesson?.attempts.some(saved => saved.reviewDay === day && saved.at === attempt.at && saved.itemId === attempt.itemId)) {
        recordStudyEvent({ name: "flashcard_reviewed", itemId: attempt.itemId, correct: attempt.correct, interval: active.interval });
      }
      setProgress(stored);
      setRecorded(true);
      setStatus(due
        ? `Next review due ${due}.${isProgressTemporary() ? " Download temporary progress to save this answer." : ""}`
        : "This review is no longer scheduled.");
    } catch {
      setStatus("Could not save the review. Pause and restart to try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="lesson review-queue" data-pagefind-ignore>
      {queue && (
        <p ref={summary} tabIndex={-1}>{queue.completed} completed today. Session target: {reviewSessionLimit}. {queue.dueCount} due now.</p>
      )}
      {!active && queue && (
        queue.items.length > 0 ? (
          <button type="button" ref={startButton} onClick={() => void advance()}>
            {queue.completed ? "Resume review" : "Start review"}
          </button>
        ) : (
          <p>{queue.completed >= reviewSessionLimit
            ? "Today’s review session is complete. You can return tomorrow for another short session."
            : "Nothing is due. Pass recall and application in a lesson to schedule its first review."}</p>
        )
      )}
      {active && (
        <section aria-labelledby="active-review">
          <h2 ref={heading} id="active-review" tabIndex={-1}>{active.lesson.title}</h2>
          <p><a href={academyUrl(`lessons/${active.lesson.id}`)}>Open this lesson</a></p>
          <KnowledgeCheck key={active.lesson.id} questions={[active.question]} onAttempt={attempt => void record(attempt)} singleAttempt />
          <div className="button-row">
            {recorded && queue && (
              <button type="button" onClick={() => void advance()}>{queue.items.length ? "Next review" : "Finish session"}</button>
            )}
            <button type="button" onClick={pause} disabled={saving}>Pause review</button>
          </div>
        </section>
      )}
      <p role="status">{status}</p>
    </section>
  );
}
