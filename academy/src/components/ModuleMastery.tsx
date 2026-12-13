import { useEffect, useRef, useState, type SubmitEvent } from "react";
import KnowledgeCheck from "./KnowledgeCheck";
import { earnedModuleMastery, nextModuleAttemptIndex, recallFormId, scoreModuleForm, shuffleModuleForm, topicsToReview, type ModuleAssessment } from "../lib/module-assessment";
import { emptyLesson, type Attempt } from "../lib/progress-model";
import { isProgressTemporary, readProgress, writeProgress } from "../lib/progress";
import { academyUrl } from "../lib/routes";
import { recordMastery, recordQuizAttempt } from "../lib/study-log";

export default function ModuleMastery({ assessment }: { assessment: ModuleAssessment }) {
  const { id, forms, application, threshold } = assessment;
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [form, setForm] = useState(0);
  const [orderedForms, setOrderedForms] = useState(forms);
  const [applicationQuestions, setApplicationQuestions] = useState(application);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number>();
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);
  const questions = orderedForms[form];
  const review = score === undefined ? [] : topicsToReview(questions, answers);
  const { recall, application: applied, mastered } = earnedModuleMastery(assessment, attempts);
  const firstAnswer = useRef<HTMLInputElement>(null);
  const scoreSummary = useRef<HTMLParagraphElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!moveFocus.current) return;
    (score === undefined ? firstAnswer.current : scoreSummary.current)?.focus();
    moveFocus.current = false;
  }, [form, score]);

  useEffect(() => {
    let active = true;
    setOrderedForms(forms.map(questions => shuffleModuleForm(questions)));
    readProgress().then(data => {
      if (!active) return;
      const saved = data.lessons[id]?.attempts ?? [];
      setAttempts(saved);
      setForm(nextModuleAttemptIndex(forms.map((_, index) => recallFormId(id, index)), saved));
      const nextApplication = nextModuleAttemptIndex(application.map(question => question.id), saved);
      setApplicationQuestions([...application.slice(nextApplication), ...application.slice(0, nextApplication)]);
    }).catch(() => {
      if (active) setStatus("Browser storage is unavailable. You can still complete the check in this tab.");
    }).finally(() => {
      if (active) setReady(true);
    });
    return () => { active = false; };
  }, [id, forms, application]);

  async function record(attempt: Attempt) {
    try {
      const updated = await writeProgress(previous => {
        const record = previous.lessons[id] ?? emptyLesson();
        return {
          ...previous,
          lessons: {
            ...previous.lessons,
            [id]: {
              ...record,
              attempts: [...record.attempts, attempt],
              lastAccessed: attempt.at,
              lastSection: "mastery-check",
            },
          },
        };
      });
      const saved = updated.lessons[id].attempts;
      setAttempts(saved);
      if (!mastered && earnedModuleMastery(assessment, saved).mastered) recordMastery(id);
      setStatus(isProgressTemporary() ? "Module evidence kept on this page. Download temporary progress to save it." : "Module evidence saved in this browser.");
    } catch {
      setAttempts(previous => [...previous, attempt]);
      setStatus("Could not save the module evidence. It is available in this tab.");
    }
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (score !== undefined || !ready || questions.some(question => answers[question.id] === undefined)) return;
    const result = scoreModuleForm(questions, answers);
    for (const question of questions) {
      const selected = Number(answers[question.id]);
      const correct = selected === question.correct;
      recordQuizAttempt(id, { itemId: question.id, correct }, correct ? 0 : selected + 1);
    }
    moveFocus.current = true;
    setScore(result);
    void record({
      itemId: recallFormId(id, form),
      correct: result >= Math.ceil(questions.length * threshold),
      at: new Date().toISOString(),
    });
  }

  function retry() {
    moveFocus.current = true;
    setForm((form + 1) % forms.length);
    setAnswers({});
    setScore(undefined);
  }

  return (
    <section id="mastery-check" className="lesson lesson-practice" aria-labelledby="module-mastery-title">
      <h2 id="module-mastery-title">Module mastery check</h2>
      <p>Get at least {Math.ceil(questions.length * threshold)} of {questions.length} recall questions right and pass the separate application check. You can continue to the project at any time.</p>
      <details>
        <summary>How to use this check</summary>
        <p>Try both parts independently before comparing explanations with a study partner. Retries switch versions in each part, including when you return after reviewing a lesson. The browser scores these checks for your own study and keeps the results on this device.</p>
      </details>
      <form className="knowledge-check module-questions" onSubmit={submit}>
        {questions.map((question, questionIndex) => (
          <fieldset className="card" key={question.id}>
            <legend>{question.prompt}</legend>
            <p className="label">{question.review.topic}</p>
            {question.options.map((option, optionIndex) => (
              <label className="answer-choice" key={option}>
                <input
                  ref={questionIndex === 0 && optionIndex === 0 ? firstAnswer : null}
                  type="radio"
                  name={question.id}
                  value={optionIndex}
                  checked={answers[question.id] === String(optionIndex)}
                  onChange={event => {
                    const value = event.currentTarget.value;
                    setAnswers(current => ({ ...current, [question.id]: value }));
                  }}
                  disabled={!ready || score !== undefined}
                  required
                />
                {option}
              </label>
            ))}
            {score !== undefined && <p>{question.feedback[Number(answers[question.id])]}</p>}
          </fieldset>
        ))}
        <p ref={scoreSummary} role="status" tabIndex={-1}>{score === undefined ? "" : `Recall score: ${score} of ${questions.length}.`}</p>
        {review.length > 0 && (
          <div>
            <h3>Review before you retry</h3>
            <ul>{review.map(({ topic, lesson }) => (
              <li key={topic}><a href={`${academyUrl(`lessons/${lesson}`)}#retrieval`}>{topic}</a></li>
            ))}</ul>
          </div>
        )}
        <div className="button-row">
          {score === undefined ? <button type="submit" disabled={!ready}>Score recall</button> : <button type="button" onClick={retry}>Try a different set</button>}
        </div>
      </form>
      <h3>Apply your judgment</h3>
      <KnowledgeCheck questions={applicationQuestions} disabled={!ready} onAttempt={(attempt, distractor) => {
        recordQuizAttempt(id, attempt, distractor);
        void record(attempt);
      }} />
      <p>
        Recall {recall ? "passed" : "to do"} · Application {applied ? "passed" : "to do"}.
        {mastered && " Module mastery earned."}
      </p>
      <p role="status">{status}</p>
    </section>
  );
}
