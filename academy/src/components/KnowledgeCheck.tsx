import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import type { Attempt } from "../lib/progress-model";

export type Question = {
  id: string;
  prompt: string;
  options: string[];
  correct: number;
  feedback: string[];
};

interface Props {
  questions: Question[];
  onAttempt: (attempt: Attempt) => void;
  singleAttempt?: boolean;
  concept?: string;
}

export default function KnowledgeCheck({ questions, onAttempt, singleAttempt = false, concept }: Props) {
  const confidenceId = useId();
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [confidence, setConfidence] = useState("");
  const [checked, setChecked] = useState(false);
  const pendingFocus = useRef<"prompt" | "retry" | "feedback" | null>(null);
  const prompt = useRef<HTMLLegendElement>(null);
  const retryButton = useRef<HTMLButtonElement>(null);
  const feedback = useRef<HTMLParagraphElement>(null);
  const question = questions[index];
  const correct = Number(answer) === question.correct;

  useEffect(() => { setReady(true); }, []);

  useEffect(() => {
    if (pendingFocus.current === "prompt") prompt.current?.focus();
    if (pendingFocus.current === "retry") retryButton.current?.focus();
    if (pendingFocus.current === "feedback") feedback.current?.focus();
    pendingFocus.current = null;
  }, [checked, index]);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checked || answer === "") return;
    pendingFocus.current = singleAttempt ? "feedback" : "retry";
    setChecked(true);
    onAttempt({
      itemId: question.id,
      correct,
      confidence: confidence ? Number(confidence) : undefined,
      at: new Date().toISOString(),
    });
  }

  function retry() {
    pendingFocus.current = "prompt";
    setIndex((index + 1) % questions.length);
    setAnswer("");
    setConfidence("");
    setChecked(false);
  }

  return (
    <form className="card knowledge-check" onSubmit={submit}>
      <fieldset disabled={!ready}>
        <legend ref={prompt} tabIndex={-1}>{question.prompt}</legend>
        {concept && <p className="label">{concept}</p>}
        {question.options.map((option, optionIndex) => (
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
        {!checked && <button type="submit" disabled={!ready || answer === ""}>Check my answer</button>}
        {checked && !singleAttempt && <button ref={retryButton} type="button" onClick={retry}>{questions.length > 1 ? "Try a similar question" : "Try again"}</button>}
      </div>
      <p ref={feedback} role="status" tabIndex={singleAttempt ? -1 : undefined}>
        {checked && <><strong>{correct ? "Correct. " : singleAttempt ? "Review this idea. " : "Try another. "}</strong>{question.feedback[Number(answer)]}</>}
      </p>
    </form>
  );
}
