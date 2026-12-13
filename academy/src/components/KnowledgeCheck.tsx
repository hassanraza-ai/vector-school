import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import { gradeAnswer, type Question } from "../lib/assessment-item";
import type { Attempt } from "../lib/progress-model";

interface Props {
  questions: Question[];
  onAttempt: (attempt: Attempt, distractor: number, hinted: boolean) => void;
  onHint?: (itemId: string) => void;
  singleAttempt?: boolean;
  disabled?: boolean;
  concept?: string;
  itemParameter?: "recall" | "apply";
}

export default function KnowledgeCheck({ questions, onAttempt, onHint, singleAttempt = false, disabled = false, concept, itemParameter }: Props) {
  const confidenceId = useId();
  const answerId = useId();
  const [hydrated, setHydrated] = useState(false);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [confidence, setConfidence] = useState("");
  const hinted = useRef(false);
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");
  const pendingFocus = useRef<"prompt" | "retry" | "feedback" | null>(null);
  const prompt = useRef<HTMLLegendElement>(null);
  const retryButton = useRef<HTMLButtonElement>(null);
  const feedback = useRef<HTMLParagraphElement>(null);
  const numericInput = useRef<HTMLInputElement>(null);
  const question = questions[index];
  const graded = checked ? gradeAnswer(question, answer) : undefined;
  const topic = question.concept ?? concept;
  const ready = hydrated && !disabled;

  useEffect(() => {
    if (itemParameter) {
      const requested = new URLSearchParams(window.location.search).get(itemParameter);
      const match = questions.findIndex(question => question.id === requested);
      if (match !== -1) setIndex(match);
    }
    setHydrated(true);
  }, [itemParameter, questions]);

  useEffect(() => {
    if (pendingFocus.current === "prompt") prompt.current?.focus();
    if (pendingFocus.current === "retry") retryButton.current?.focus();
    if (pendingFocus.current === "feedback") feedback.current?.focus();
    pendingFocus.current = null;
  }, [checked, index]);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || checked) return;
    const result = gradeAnswer(question, answer);
    if (!result) {
      setError("Enter a finite number using a decimal point if needed.");
      numericInput.current?.focus();
      return;
    }
    pendingFocus.current = singleAttempt ? "feedback" : "retry";
    setChecked(true);
    onAttempt({
      itemId: question.id,
      correct: result.correct,
      confidence: confidence ? Number(confidence) : undefined,
      at: new Date().toISOString(),
    }, question.format === "number" || result.correct ? 0 : Number(answer) + 1, hinted.current);
  }

  function retry() {
    pendingFocus.current = "prompt";
    setIndex((index + 1) % questions.length);
    setAnswer("");
    setConfidence("");
    hinted.current = false;
    setChecked(false);
    setError("");
  }

  return (
    <form className="card knowledge-check" onSubmit={submit}>
      <fieldset disabled={!ready}>
        <legend ref={prompt} tabIndex={-1}>{question.prompt}</legend>
        {topic && <p className="label">{topic}</p>}
        {question.format === "number" ? (
          <div className="numeric-answer">
            <label htmlFor={answerId}>Your answer</label>
            <input
              id={answerId}
              ref={numericInput}
              type="text"
              inputMode="decimal"
              value={answer}
              maxLength={48}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${answerId}-error` : undefined}
              onChange={event => { setAnswer(event.currentTarget.value); setError(""); }}
              disabled={checked}
              required
            />
            <p id={`${answerId}-error`} role="alert">{error}</p>
          </div>
        ) : question.options.map((option, optionIndex) => (
          <label className="answer-choice" key={option}>
            <input
              type="radio"
              name={question.id}
              value={optionIndex}
              checked={answer === String(optionIndex)}
              onChange={event => setAnswer(event.currentTarget.value)}
              required
              disabled={checked}
            />
            {option}
          </label>
        ))}
      </fieldset>
      {question.format === "number" && onHint && !checked && (
        <details key={question.id} onToggle={event => {
          if (event.currentTarget.open) {
            hinted.current = true;
            onHint(question.id);
          }
        }}>
          <summary>Show a hint</summary>
          <p>{question.hint}</p>
        </details>
      )}
      <div className="confidence">
        <label htmlFor={confidenceId}>Confidence (optional)</label>
        <select id={confidenceId} value={confidence} onChange={event => setConfidence(event.currentTarget.value)} disabled={!ready || checked}>
          <option value="">Choose confidence</option>
          <option value="1">I’m guessing</option>
          <option value="2">Somewhat sure</option>
          <option value="3">Very sure</option>
        </select>
      </div>
      <div className="button-row">
        {!checked && <button type="submit" disabled={!ready || !answer.trim()}>Check my answer</button>}
        {checked && !singleAttempt && <button ref={retryButton} type="button" onClick={retry}>{questions.length > 1 ? "Try a similar question" : "Try again"}</button>}
      </div>
      <p ref={feedback} role="status" tabIndex={singleAttempt ? -1 : undefined}>
        {graded && <><strong>{graded.correct ? "Correct. " : singleAttempt ? "Review this idea. " : "Try another. "}</strong>{graded.explanation}
          {!singleAttempt && questions.length > 1 && (graded.correct
            ? " Another question is optional."
            : " Trying again opens a different question.")}</>}
      </p>
    </form>
  );
}
