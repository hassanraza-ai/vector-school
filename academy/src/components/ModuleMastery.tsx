import { useEffect, useState, type SubmitEvent } from "react";
import KnowledgeCheck from "./KnowledgeCheck";
import { earnedModuleMastery, scoreModuleForm, type ModuleAssessment } from "../lib/module-assessment";
import { emptyLesson, type Attempt } from "../lib/progress-model";
import { isProgressTemporary, readProgress, writeProgress } from "../lib/progress";

export default function ModuleMastery({ assessment }: { assessment: ModuleAssessment }) {
  const { id, forms, application, threshold } = assessment;
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [form, setForm] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number>();
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);
  const questions = forms[form];
  const { recall, application: applied, mastered } = earnedModuleMastery(assessment, attempts);

  useEffect(() => {
    let active = true;
    readProgress().then(data => {
      if (active) setAttempts(data.lessons[id]?.attempts ?? []);
    }).catch(() => {
      if (active) setStatus("Browser storage is unavailable. You can still complete the check in this tab.");
    }).finally(() => {
      if (active) setReady(true);
    });
    return () => { active = false; };
  }, [id]);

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
      setAttempts(updated.lessons[id].attempts);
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
    setScore(result);
    void record({
      itemId: `${id}-form-${form + 1}`,
      correct: result >= Math.ceil(questions.length * threshold),
      at: new Date().toISOString(),
    });
  }

  function retry() {
    setForm((form + 1) % forms.length);
    setAnswers({});
    setScore(undefined);
  }

  return (
    <section id="mastery-check" className="lesson lesson-practice" aria-labelledby="module-mastery-title">
      <h2 id="module-mastery-title">Module mastery check</h2>
      <p>Get at least {Math.ceil(questions.length * threshold)} of {questions.length} recall questions right and pass the separate application check. You can continue to the project at any time.</p>
      <form className="knowledge-check module-questions" onSubmit={submit}>
        {questions.map(question => (
          <fieldset className="card" key={question.id}>
            <legend>{question.prompt}</legend>
            {question.options.map((option, index) => (
              <label className="answer-choice" key={option}>
                <input
                  type="radio"
                  name={question.id}
                  value={index}
                  checked={answers[question.id] === String(index)}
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
        <div className="button-row">
          {score === undefined ? <button type="submit" disabled={!ready}>Score recall</button> : <button type="button" onClick={retry}>Try a different set</button>}
        </div>
        <p role="status">{score === undefined ? "" : `Recall score: ${score} of ${questions.length}.`}</p>
      </form>
      <h3>Apply your judgment</h3>
      <KnowledgeCheck questions={application} onAttempt={attempt => void record(attempt)} />
      <p>
        Recall {recall ? "passed" : "to do"} · Application {applied ? "passed" : "to do"}.
        {mastered && " Module mastery earned."}
      </p>
      <p role="status">{status}</p>
    </section>
  );
}
