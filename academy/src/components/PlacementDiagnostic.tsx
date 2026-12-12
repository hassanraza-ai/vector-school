import { useEffect, useRef, useState } from "react";
import KnowledgeCheck from "./KnowledgeCheck";
import { difficultyLabel, nextDiagnosticItem, placementResult, type DiagnosticGroup, type DiagnosticResponse } from "../lib/diagnostic";
import { academyUrl } from "../lib/routes";

interface Props {
  groups: DiagnosticGroup[];
  modules: Record<string, string>;
}

export default function PlacementDiagnostic({ groups, modules }: Props) {
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const [started, setStarted] = useState(false);
  const [run, setRun] = useState(0);
  const [responses, setResponses] = useState<DiagnosticResponse[]>([]);
  const [answer, setAnswer] = useState<DiagnosticResponse>();
  const [seenInPriorAttempts, setSeenInPriorAttempts] = useState<ReadonlySet<string>>(() => new Set());
  const heading = useRef<HTMLHeadingElement>(null);
  const total = groups.reduce((sum, group) => sum + group.count, 0);
  const current = started ? nextDiagnosticItem(groups, responses, run, seenInPriorAttempts) : undefined;
  const result = started && !current ? placementResult(groups, responses) : undefined;

  useEffect(() => {
    if (started) heading.current?.focus();
  }, [started, responses.length, run]);

  function advance() {
    if (!answer) return;
    setResponses([...responses, answer]);
    setAnswer(undefined);
  }

  function retake() {
    setSeenInPriorAttempts(seen => new Set([...seen, ...responses.map(response => response.id)]));
    setResponses([]);
    setAnswer(undefined);
    setRun(run + 1);
  }

  return (
    <div className="lesson" data-pagefind-ignore>
      {!started && (
        <button type="button" disabled={!ready} onClick={() => setStarted(true)}>Start the {total}-question diagnostic</button>
      )}
      {current && (
        <section aria-labelledby="placement-step">
          <h2 ref={heading} tabIndex={-1} id="placement-step">Question {responses.length + 1} of {total}</h2>
          <p className="muted">Difficulty · {difficultyLabel[current.difficulty]}</p>
          <KnowledgeCheck
            key={current.id}
            questions={[current]}
            concept={current.concept}
            singleAttempt
            onAttempt={attempt => setAnswer({ id: attempt.itemId, correct: attempt.correct })}
          />
          {answer && (
            <div className="button-row">
              <button type="button" onClick={advance}>{responses.length + 1 === total ? "Show my placement" : "Next question"}</button>
            </div>
          )}
        </section>
      )}
      {result && (
        <section aria-labelledby="placement-result">
          <h2 ref={heading} tabIndex={-1} id="placement-result">Your suggested starting module</h2>
          {result.suggestedModule && (
            <p><a className="button" href={academyUrl(`modules/${result.suggestedModule}`)}>{modules[result.suggestedModule]}</a></p>
          )}
          <p>You can start in any module. This check suggests the first module with fewer than 80% correct, or the final module if you reach 80% in every module.</p>
          <h3>Topics to revisit</h3>
          {result.evidence.map(({ module, correct, count, gaps }) => (
            <section className="card progress-card" key={module}>
              <h4>{modules[module]}</h4>
              <p>{correct} of {count} questions correct.</p>
              {gaps.length > 0 && <ul>{gaps.map(({ concept, lesson }) => (
                <li key={concept}><a href={academyUrl(`lessons/${lesson}`)}>{concept}</a></li>
              ))}</ul>}
            </section>
          ))}
          <p>While this page is open, retakes prefer questions you haven’t seen at the closest available difficulty. Each module has a limited reserve, so some questions repeat.</p>
          <div className="button-row"><button type="button" onClick={retake}>Retake the diagnostic</button></div>
        </section>
      )}
    </div>
  );
}
