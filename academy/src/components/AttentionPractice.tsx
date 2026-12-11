import { lazy, useId, useState } from "react";
import LabFrame from "./LabFrame";
import LabViewport from "./LabViewport";
import LessonPractice from "./LessonPractice";
import { attend, combineValues, queries, type QueryId } from "../lib/attention";
import { attentionEvidence } from "../lib/foundations-questions";

const AttentionScene = lazy(() => import("./LabScenes").then(module => ({ default: module.AttentionScene })));

function AttentionLab() {
  const control = useId();
  const [query, setQuery] = useState<QueryId>("finance");
  const [maskLaterToken, setMaskLaterToken] = useState(true);
  const values = attend(query, maskLaterToken);
  const strongest = values.reduce((a, b) => a.weight >= b.weight ? a : b);

  function reset() {
    setQuery("finance");
    setMaskLaterToken(true);
  }

  return (
    <LabFrame labId="attention-context">
      <p>Keep the later token masked. Switch from Money context to River context and compare the weights for “money” and “river.” Then restore Money context and see what allowing “loan” changes.</p>
      <div className="lab-controls lab-primary">
        <div>
          <label htmlFor={control}>Query context</label>
          <select id={control} value={query} onChange={event => setQuery(event.currentTarget.value as QueryId)}>
            {Object.entries(queries).map(([id, option]) => <option key={id} value={id}>{option.label}</option>)}
          </select>
        </div>
      </div>
      <div className="button-row">
        <label className="inline-control">
          <input type="checkbox" checked={maskLaterToken} onChange={event => setMaskLaterToken(event.currentTarget.checked)} />
          Mask the later token “loan”
        </label>
        <button type="button" data-lab-control="reset" onClick={reset}>Reset attention</button>
      </div>
      <p className="lab-readout" role="status">
        Largest weight: {strongest.label} ({Math.round(strongest.weight * 100)}%). Weighted output: {combineValues(values).toFixed(2)}.
      </p>
      <LabViewport
        labId="attention-context"
        objective="Check how a change in context or masking redistributes the weights."
        map={
          <figure>
            <div className="weight-map">
              {values.map(token => (
                <div key={token.label}>
                  <span>{token.label}</span>
                  <span className="weight-track" aria-hidden="true"><span style={{ width: `${token.weight * 100}%` }} /></span>
                  <span>{token.masked ? "Masked" : `${Math.round(token.weight * 100)}%`}</span>
                </div>
              ))}
            </div>
            <figcaption className="muted">The bars show each token’s share of the total attention weight.</figcaption>
          </figure>
        }
        scene={camera => <AttentionScene weights={values} {...camera} />}
        description="The query is the sphere. Thicker links and taller bars indicate larger weights. The table has the exact readouts."
      />
      <div className="lab-table">
        <table>
          <caption>Query vector [{queries[query].vector.join(", ")}] and its weighted values</caption>
          <thead><tr><th scope="col">Token</th><th scope="col">Key</th><th scope="col">Weight</th><th scope="col">Value × weight</th></tr></thead>
          <tbody>{values.map(token => (
            <tr key={token.label}>
              <th scope="row">{token.label}</th>
              <td>[{token.key.join(", ")}]</td>
              <td>{token.masked ? "0 (masked)" : token.weight.toFixed(2)}</td>
              <td>{token.value} × {token.weight.toFixed(2)} ≈ {token.contribution.toFixed(2)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className="muted">Weights are rounded for display. In a model, each value would usually be a vector. We use a single number to make the weighted sum visible.</p>
    </LabFrame>
  );
}

export default function AttentionPractice() {
  return (
    <LessonPractice
      lessonId="attention-context"
      concept="Attention weights and masking"
      practiceTitle="Compare one query with its neighbors"
      predictionPrompt="If the query switches from a money context to a river context, which key do you expect to gain the most relative weight?"
      reflectionPrompt="Explain why “loan” contributes zero when it is masked and what else changes when you make it visible."
      {...attentionEvidence}
    >
      <AttentionLab />
      <details>
        <summary>Use the same example without opening the lab</summary>
        <p>The money query [0, 2] favors the key for “money” [0, 2] over the key for “river” [2, 0]. The river query [2, 0] reverses that ordering. With the money query active, showing “loan” adds a key [0, 3] with a stronger match than “money.” The available weights are recalculated to sum to one.</p>
      </details>
    </LessonPractice>
  );
}
