import { useEffect, useState, type ReactNode, type SubmitEvent } from "react";
import KnowledgeCheck from "./KnowledgeCheck";
import type { Question } from "../lib/assessment-item";
import { validateQuestions } from "../lib/assessment-validation";
import { addReviewAttempt, calendarDay, emptyLesson, lessonEvidence, nextReview, reviewSchedule, type Attempt, type LessonProgress } from "../lib/progress-model";
import { isProgressTemporary, readProgress, writeProgress } from "../lib/progress";

interface Props {
  lessonId: string;
  concept: string;
  practiceTitle: string;
  predictionPrompt: string;
  reflectionPrompt: string;
  retrievalQuestions: Question[];
  transferQuestions: Question[];
  reviewQuestions: Question[];
  children: ReactNode;
}

export default function LessonPractice({
  lessonId,
  concept,
  practiceTitle,
  predictionPrompt,
  reflectionPrompt,
  retrievalQuestions,
  transferQuestions,
  reviewQuestions,
  children,
}: Props) {
  if (import.meta.env.SSR) {
    validateQuestions(`Lesson ${lessonId}`, {
      retrieval: retrievalQuestions,
      application: transferQuestions,
      review: reviewQuestions,
    });
  }
  const [lesson, setLesson] = useState(emptyLesson);
  const [prediction, setPrediction] = useState("");
  const [reflection, setReflection] = useState("");
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const [reviewFinishedHere, setReviewFinishedHere] = useState<Question>();
  const recallIds = retrievalQuestions.map(question => question.id);
  const applicationIds = transferQuestions.map(question => question.id);
  const { state, next, recallPassed, applicationPassed } = lessonEvidence(lesson, recallIds, applicationIds);
  const review = reviewSchedule(lesson);
  const reviewReady = Boolean(review && review.due <= calendarDay());

  useEffect(() => {
    let active = true;
    readProgress().then(data => {
      if (!active) return;
      const record = data.lessons[lessonId];
      if (!record) return;
      setLesson(record);
      setPrediction(record.prediction);
      setReflection(record.reflection);
    }).catch(() => {
      if (active) setMessage("Browser storage is unavailable. You can practise in this tab.");
    }).finally(() => {
      if (active) setReady(true);
    });
    return () => { active = false; };
  }, [lessonId]);

  async function save(
    section: string,
    update: (old: LessonProgress) => LessonProgress,
  ) {
    setMessage("Saving…");
    const modify = (old: LessonProgress) => {
      const updated = { ...update(old), lastAccessed: new Date().toISOString(), lastSection: section };
      if (!updated.reviewDue && lessonEvidence(updated, recallIds, applicationIds).state === "Mastered") {
        updated.reviewDue = nextReview();
      }
      return updated;
    };
    try {
      const data = await writeProgress(previous => ({
        ...previous,
        lessons: {
          ...previous.lessons,
          [lessonId]: modify(previous.lessons[lessonId] ?? emptyLesson()),
        },
      }));
      setLesson(data.lessons[lessonId]);
      setMessage(isProgressTemporary() ? "Kept on this page. Download temporary progress to save it." : "Saved in this browser.");
    } catch {
      setLesson(previous => modify(previous));
      setMessage("Browser storage is unavailable. Your latest work is available in this tab.");
    }
  }

  function rememberAttempt(section: string, attempt: Attempt) {
    void save(section, old => ({ ...old, attempts: [...old.attempts, attempt] }));
  }

  function rememberReview(attempt: Attempt) {
    setReviewFinishedHere(reviewQuestions.find(question => question.id === attempt.itemId));
    const day = calendarDay();
    void save("review", old => addReviewAttempt(old, attempt, day));
  }

  function saveText(event: SubmitEvent<HTMLFormElement>, section: string, field: "prediction" | "reflection", value: string) {
    event.preventDefault();
    void save(section, previous => ({ ...previous, [field]: value.trim() }));
  }

  return (
    <div className="lesson-practice" data-pagefind-ignore>
      <section id="practice" aria-labelledby="practice-title">
        <h2 id="practice-title">{practiceTitle}</h2>
        <form onSubmit={event => saveText(event, "practice", "prediction", prediction)}>
          <label htmlFor="prediction">{predictionPrompt}</label>
          <textarea id="prediction" maxLength={1000} value={prediction} onChange={event => setPrediction(event.currentTarget.value)} disabled={!ready} />
          <div className="button-row"><button type="submit" disabled={!ready}>Save prediction</button></div>
        </form>
        {children}
      </section>
      <section id="retrieval" aria-labelledby="retrieval-title">
        <h2 id="retrieval-title">Retrieve the idea</h2>
        <KnowledgeCheck questions={retrievalQuestions} concept={concept} onAttempt={attempt => rememberAttempt("retrieval", attempt)} />
      </section>
      <section id="application" aria-labelledby="application-title" tabIndex={-1}>
        <h2 id="application-title">Apply it to a new example</h2>
        <KnowledgeCheck questions={transferQuestions} concept={concept} onAttempt={attempt => rememberAttempt("application", attempt)} />
      </section>
      <section id="reflection" aria-labelledby="reflection-title">
        <h2 id="reflection-title">Reflect</h2>
        <form onSubmit={event => saveText(event, "reflection", "reflection", reflection)}>
          <label htmlFor="reflection-text">{reflectionPrompt}</label>
          <textarea id="reflection-text" maxLength={1000} value={reflection} onChange={event => setReflection(event.currentTarget.value)} disabled={!ready} />
          <div className="button-row"><button type="submit" disabled={!ready}>Save reflection</button></div>
        </form>
        <p>
          Recall {recallPassed ? "passed" : "to do"} · Application {applicationPassed ? "passed" : "to do"}.
          {state === "Mastered" ? " Lesson mastery earned." : " Pass both checks to earn lesson mastery."}
        </p>
        {state === "Completed" && <p>Lesson completed. To earn mastery, {next.toLowerCase()}.</p>}
        <p role="status">{message}</p>
      </section>
      <section id="review" hidden={!review} aria-labelledby={review ? "review-title" : undefined}>
        {review && <>
          <h2 id="review-title">Review</h2>
          <p role="status">{review.reviewedOn ? "Next review due " : "First review due "}<time dateTime={review.due}>{review.due}</time>.</p>
          {(reviewReady || reviewFinishedHere) && (
            <KnowledgeCheck questions={[reviewFinishedHere ?? reviewQuestions[review.count % reviewQuestions.length]]} concept={concept} onAttempt={rememberReview} singleAttempt />
          )}
          {!reviewReady && !reviewFinishedHere && <p>Come back on the due date to retrieve the idea after a break.</p>}
        </>}
      </section>
    </div>
  );
}
