import { useId, useState, type SubmitEvent } from "react";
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
}

export default function KnowledgeCheck({ questions, onAttempt }: Props) {
  const confidenceId = useId();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [confidence, setConfidence] = useState("");
  const [checked, setChecked] = useState(false);
  const question = questions[index];
  const correct = Number(answer) === question.correct;

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checked || answer === "") return;
    setChecked(true);
    onAttempt({
      itemId: question.id,
      correct,
      confidence: confidence ? Number(confidence) : undefined,
      at: new Date().toISOString(),
    });
  }

  function retry() {
    setIndex((index + 1) % questions.length);
    setAnswer("");
    setConfidence("");
    setChecked(false);
  }

  return (
    <form className="card knowledge-check" onSubmit={submit}>
      <fieldset>
        <legend>{question.prompt}</legend>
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
        <select id={confidenceId} value={confidence} onChange={event => setConfidence(event.currentTarget.value)} disabled={checked}>
          <option value="">Choose confidence</option>
          <option value="1">I’m guessing</option>
          <option value="2">Somewhat sure</option>
          <option value="3">Very sure</option>
        </select>
      </div>
      <div className="button-row">
        {checked ? <button type="button" onClick={retry}>Try a similar question</button> : (
          <button type="submit" disabled={answer === ""}>Check my answer</button>
        )}
      </div>
      <p role="status">{checked && <><strong>{correct ? "Correct. " : "Try another. "}</strong>{question.feedback[Number(answer)]}</>}</p>
    </form>
  );
}
