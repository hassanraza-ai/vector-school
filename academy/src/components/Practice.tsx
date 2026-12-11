import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import KnowledgeCheck from "./KnowledgeCheck";
import { answerKey } from "../lib/assessment-item";
import { buildPracticeDeck, practiceModes, type LessonPracticeItems, type PracticeCard, type PracticeMode, type PracticeTopic, type WrittenPracticeItem } from "../lib/practice";
import { academyUrl } from "../lib/routes";

interface Props {
  lessons: LessonPracticeItems[];
  writing: (PracticeTopic & WrittenPracticeItem)[];
  paths: { id: string; title: string }[];
}

type Session = { round: number; mode: PracticeMode; cards: PracticeCard[] };
type ObjectiveCard = Exclude<PracticeCard, { kind: "written" }>;

function RecallCard({ card, onMark }: { card: ObjectiveCard; onMark: (correct: boolean) => void }) {
  const [revealed, setRevealed] = useState(false);
  const [marked, setMarked] = useState(false);
  const answer = useRef<HTMLHeadingElement>(null);
  const { question } = card;
  const solution = answerKey(question);
  useEffect(() => { if (revealed) answer.current?.focus(); }, [revealed]);

  function mark(recalled: boolean) {
    setMarked(true);
    onMark(recalled);
  }

  return (
    <section className="card">
      <p className="label">{card.concept}</p>
      <h3>{question.prompt}</h3>
      {!revealed && <button type="button" onClick={() => setRevealed(true)}>Reveal answer</button>}
      {revealed && (
        <>
          <h4 ref={answer} tabIndex={-1}>Answer</h4>
          <p>{solution.answer}</p>
          <p>{solution.explanation}</p>
          <div className="button-row">
            <button type="button" disabled={marked} onClick={() => mark(true)}>I recalled it</button>
            <button type="button" disabled={marked} onClick={() => mark(false)}>Practise this again</button>
          </div>
        </>
      )}
    </section>
  );
}

function WrittenCard({ item, onMark }: { item: WrittenPracticeItem; onMark: (correct: boolean) => void }) {
  const responseId = useId();
  const [response, setResponse] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [marked, setMarked] = useState(false);
  const [met, setMet] = useState<boolean[]>(() => item.criteria.map(() => false));
  const example = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (revealed) example.current?.focus(); }, [revealed]);

  function mark() {
    setMarked(true);
    onMark(met.every(Boolean));
  }

  return (
    <section className="card">
      <label htmlFor={responseId}>{item.prompt}</label>
      <textarea id={responseId} value={response} onChange={event => setResponse(event.currentTarget.value)} maxLength={1000} disabled={revealed} />
      {!revealed && (
        <div className="button-row"><button type="button" disabled={!response.trim()} onClick={() => setRevealed(true)}>See the worked answer and rubric</button></div>
      )}
      {revealed && (
        <>
          <h3 ref={example} tabIndex={-1}>Worked answer</h3>
          <p>{item.example}</p>
          <fieldset disabled={marked}>
            <legend>Check each criterion your response meets</legend>
            {item.criteria.map((criterion, index) => (
              <label className="answer-choice" key={criterion}>
                <input type="checkbox" checked={met[index]} onChange={event => {
                  const checked = event.currentTarget.checked;
                  setMet(items => items.map((value, position) => position === index ? checked : value));
                }} />
                {criterion}
              </label>
            ))}
          </fieldset>
          <div className="button-row"><button type="button" disabled={marked} onClick={mark}>Record my self-check</button></div>
          {marked && <p role="status">{met.filter(Boolean).length} of {item.criteria.length} rubric criteria met.</p>}
        </>
      )}
    </section>
  );
}

function PracticeSession({ mode, cards, onFinish }: Session & { onFinish: () => void }) {
  const [position, setPosition] = useState(0);
  const [marks, setMarks] = useState<boolean[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const card = cards[position];
  useEffect(() => { heading.current?.focus(); }, [position]);

  function mark(correct: boolean) {
    setMarks(previous => previous.length === position ? [...previous, correct] : previous);
  }

  if (!cards.length) return (
    <section>
      <h2 tabIndex={-1} ref={heading}>No items for this selection</h2>
      <button type="button" onClick={onFinish}>Choose a different practice set</button>
    </section>
  );

  if (!card) {
    const revisit = cards.filter((_, index) => !marks[index]);
    const description = mode === "written" ? "met every rubric criterion" : mode === "flashcards" ? "marked recalled" : "correct";
    return (
      <section>
        <h2 tabIndex={-1} ref={heading}>Practice summary</h2>
        <p>{marks.filter(Boolean).length} of {cards.length} {description}.</p>
        {revisit.length > 0 && (
          <>
            <h3>Ideas to revisit</h3>
            <ul>{revisit.map(item => <li key={item.lesson}><a href={academyUrl(`lessons/${item.lesson}`)}>{item.title}</a></li>)}</ul>
          </>
        )}
        <button type="button" onClick={onFinish}>Choose a new practice set</button>
      </section>
    );
  }

  return (
    <section aria-labelledby="practice-item">
      <h2 id="practice-item" tabIndex={-1} ref={heading}>Practice item {position + 1} of {cards.length}</h2>
      <p><a href={academyUrl(`lessons/${card.lesson}`)}>{card.title}</a> · {card.kind === "recall" ? "Recall" : card.kind === "transfer" ? "Apply in a new example" : "Write and self-check"}</p>
      {card.kind === "written" ? <WrittenCard key={position} item={card.item} onMark={mark} /> : mode === "flashcards" ?
        <RecallCard key={position} card={card} onMark={mark} /> : (
          <KnowledgeCheck key={position} questions={[card.question]} concept={card.concept} singleAttempt onAttempt={attempt => mark(attempt.correct)} />
        )}
      <div className="button-row">
        {marks.length > position && (
          <button type="button" onClick={() => setPosition(position + 1)}>{position + 1 === cards.length ? "See practice summary" : "Next practice item"}</button>
        )}
        <button type="button" onClick={onFinish}>End practice set</button>
      </div>
    </section>
  );
}

export default function Practice({ lessons, writing, paths }: Props) {
  const [mode, setMode] = useState<PracticeMode>("mixed");
  const [path, setPath] = useState("all");
  const [round, setRound] = useState(0);
  const [session, setSession] = useState<Session>();
  const [ready, setReady] = useState(false);
  const selector = useRef<HTMLSelectElement>(null);
  useEffect(() => { setReady(true); }, []);

  function start(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSession({ mode, round, cards: buildPracticeDeck(lessons, writing, mode, path, round) });
    setRound(round + 1);
  }

  function finish() {
    setSession(undefined);
    requestAnimationFrame(() => selector.current?.focus());
  }

  return (
    <div className="lesson" data-pagefind-ignore>
      {session ? <PracticeSession key={session.round} {...session} onFinish={finish} /> : (
        <form className="card practice-settings" onSubmit={start}>
          <label htmlFor="practice-mode">Practice format</label>
          <select id="practice-mode" value={mode} ref={selector} disabled={!ready} onChange={event => setMode(event.currentTarget.value as PracticeMode)}>
            {Object.entries(practiceModes).map(([value, title]) => <option key={value} value={value}>{title}</option>)}
          </select>
          <label htmlFor="practice-path">Learning path</label>
          <select id="practice-path" value={path} disabled={!ready} onChange={event => setPath(event.currentTarget.value)}>
            <option value="all">Both paths</option>
            {paths.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </select>
          <div className="button-row"><button type="submit" disabled={!ready}>Start practice</button></div>
        </form>
      )}
    </div>
  );
}
