import { useEffect, useState, type SubmitEvent } from "react";
import GradientLab from "./GradientLab";
import KnowledgeCheck from "./KnowledgeCheck";
import { retrievalQuestions, reviewQuestions, transferQuestions } from "../lib/gradient-questions";
import { emptyLesson, nextReview, type Attempt, type LessonProgress } from "../lib/progress-model";
import { readProgress, writeProgress } from "../lib/progress";

const lessonId = "gradient-descent";

function passedAny(lesson: LessonProgress, items: typeof retrievalQuestions) {
  return items.some(item => lesson.attempts.some(attempt => attempt.itemId === item.id && attempt.correct));
}

export default function GradientPractice() {
  const [lesson, setLesson] = useState(emptyLesson);
  const [prediction, setPrediction] = useState("");
  const [reflection, setReflection] = useState("");
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const recallPassed = passedAny(lesson, retrievalQuestions);
  const transferPassed = passedAny(lesson, transferQuestions);
  const reviewed = passedAny(lesson, reviewQuestions);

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
  }, []);

  async function save(
    section: string,
    update: (old: LessonProgress) => LessonProgress,
  ) {
    setMessage("Saving…");
    const modify = (old: LessonProgress) => {
      const updated = { ...update(old), lastAccessed: new Date().toISOString(), lastSection: section };
      if (!updated.reviewDue && passedAny(updated, retrievalQuestions) && passedAny(updated, transferQuestions)) {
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
      setMessage("Saved in this browser.");
    } catch {
      setLesson(previous => modify(previous));
      setMessage("Browser storage is unavailable. Your latest work is available in this tab.");
    }
  }

  function rememberAttempt(section: string, attempt: Attempt) {
    void save(section, old => ({ ...old, attempts: [...old.attempts, attempt] }));
  }

  function saveText(event: SubmitEvent<HTMLFormElement>, section: string, field: "prediction" | "reflection", value: string) {
    event.preventDefault();
    void save(section, previous => ({ ...previous, [field]: value.trim() }));
  }

  return (
    <div className="lesson-practice" data-pagefind-ignore>
      <section id="practice" aria-labelledby="practice-title">
        <h2 id="practice-title">Practice on a loss landscape</h2>
        <form onSubmit={event => saveText(event, "practice", "prediction", prediction)}>
          <label htmlFor="prediction">What do you expect a much larger learning rate to do to the first two updates?</label>
          <textarea id="prediction" maxLength={1000} value={prediction} onChange={event => setPrediction(event.currentTarget.value)} disabled={!ready} />
          <div className="button-row"><button type="submit" disabled={!ready}>Save prediction</button></div>
        </form>
        <GradientLab />
        <details>
          <summary>Use the table and example without running the lab</summary>
          <p>Starting at (2, 0) on the convex bowl, a rate of 0.25 gives losses 4 → 1 → 0.25. A rate of 1.25 gives losses 4 → 9 → 20.25.</p>
          <p>For the rate 0.25 run, the second step reaches x = 0.5 with zero momentum and x = 0 with momentum 0.5.</p>
          <p>The saddle stays still at (0, 0). Starting at (0, 0.1) instead, a step at 0.25 moves to about (0, 0.150) and lowers the loss from about 0.990 to 0.978.</p>
          <p>Which outcome is consistent with updates crossing the valley and getting farther from the minimum?</p>
        </details>
      </section>
      <section id="retrieval" aria-labelledby="retrieval-title">
        <h2 id="retrieval-title">Retrieve the idea</h2>
        <KnowledgeCheck questions={retrievalQuestions} onAttempt={attempt => rememberAttempt("retrieval", attempt)} />
      </section>
      <section id="application" aria-labelledby="application-title">
        <h2 id="application-title">Apply it to a new model</h2>
        <KnowledgeCheck questions={transferQuestions} onAttempt={attempt => rememberAttempt("application", attempt)} />
      </section>
      <section id="reflection" aria-labelledby="reflection-title">
        <h2 id="reflection-title">Reflect</h2>
        <form onSubmit={event => saveText(event, "reflection", "reflection", reflection)}>
          <label htmlFor="reflection-text">Why did the large-rate run behave differently? What would you inspect before blaming the model architecture?</label>
          <textarea id="reflection-text" maxLength={1000} value={reflection} onChange={event => setReflection(event.currentTarget.value)} disabled={!ready} />
          <div className="button-row"><button type="submit" disabled={!ready}>Save reflection</button></div>
        </form>
        <p>
          Recall {recallPassed ? "passed" : "to do"} · Application {transferPassed ? "passed" : "to do"}.
          {recallPassed && transferPassed ? " Lesson mastery earned." : " Pass both checks to earn lesson mastery."}
        </p>
        <p role="status">{message}</p>
      </section>
      {lesson.reviewDue && (
        <section id="review" aria-labelledby="review-title">
          <h2 id="review-title">Review</h2>
          {reviewed ? <p>First review complete.</p> : (
            <>
              <p>First review due <time dateTime={lesson.reviewDue}>{lesson.reviewDue}</time>.</p>
              <KnowledgeCheck questions={reviewQuestions} onAttempt={attempt => rememberAttempt("review", attempt)} />
            </>
          )}
        </section>
      )}
    </div>
  );
}
