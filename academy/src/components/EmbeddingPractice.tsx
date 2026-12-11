import { lazy, useId, useState } from "react";
import LabFrame from "./LabFrame";
import LabViewport from "./LabViewport";
import LessonPractice from "./LessonPractice";
import { examples, compareExamples, type EmbeddingId } from "../lib/embeddings";
import { embeddingEvidence } from "../lib/foundations-questions";

const EmbeddingScene = lazy(() => import("./LabScenes").then(module => ({ default: module.EmbeddingScene })));

function EmbeddingLab() {
  const control = useId();
  const [queryId, setQueryId] = useState<EmbeddingId>("bus-delay");
  const query = examples.find(example => example.id === queryId) ?? examples[0];
  const results = compareExamples(query);
  const groups = new Map<string, (typeof examples)[number][]>();
  for (const example of examples) {
    const point = example.vector.slice(0, 2).join(", ");
    const group = groups.get(point) ?? [];
    group.push(example);
    groups.set(point, group);
  }

  return (
    <LabFrame labId="embedding-space">
      <p>With Bus delay selected, predict which title is closest. Compare the 2D positions with the distances across all four dimensions.</p>
      <div className="lab-controls lab-primary">
        <div>
          <label htmlFor={control}>Selected item</label>
          <select id={control} value={query.id} onChange={event => setQueryId(event.currentTarget.value as EmbeddingId)}>
            {examples.map(example => <option key={example.id} value={example.id}>{example.label}</option>)}
          </select>
        </div>
      </div>
      <div className="button-row"><button type="button" data-lab-control="reset" onClick={() => setQueryId("bus-delay")}>Reset embedding</button></div>
      <p className="lab-readout" role="status">Closest to {query.label} in four dimensions: {results[0].label}, distance {results[0].fullDistance.toFixed(2)}.</p>
      <LabViewport
        labId="embedding-space"
        objective="Compare neighbors in the projection with neighbors measured across all four dimensions."
        map={
          <figure>
            <div className="embedding-map" role="img" aria-label="Two-dimensional projection. Bus delay and Bus timetable share a visible position. Exact coordinates and distances follow.">
              {[...groups].map(([coordinate, group], index) => {
                const [x, y] = group[0].vector;
                return (
                  <span className={group.some(example => example.id === query.id) ? "embedding-marker current" : "embedding-marker"} key={coordinate}
                    style={{ left: `${12 + x * 22}%`, bottom: `${13 + y * 21}%` }}>
                    {index + 1}
                  </span>
                );
              })}
            </div>
            <figcaption className="muted">Horizontal position uses dimension 1. Vertical position uses dimension 2. A shared marker groups overlapping items.</figcaption>
            <ol className="embedding-legend">
              {[...groups].map(([coordinate, group]) => (
                <li key={coordinate}>{group.map(example => example.label).join(" / ")}</li>
              ))}
            </ol>
          </figure>
        }
        scene={camera => <EmbeddingScene selected={query.id} {...camera} />}
        description="The 3D view includes dimensions 1–3. The distance comparison also uses dimension 4."
      />
      <div className="lab-table">
        <table>
          <caption>Distances from {query.label} · vector [{query.vector.join(", ")}]</caption>
          <thead><tr><th scope="col">Item</th><th scope="col">Vector</th><th scope="col">2D distance</th><th scope="col">Full distance</th></tr></thead>
          <tbody>{results.map(result => (
            <tr key={result.id}>
              <th scope="row">{result.label}</th>
              <td>[{result.vector.join(", ")}]</td>
              <td>{result.projectedDistance.toFixed(2)}</td>
              <td>{result.fullDistance.toFixed(2)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </LabFrame>
  );
}

export default function EmbeddingPractice() {
  return (
    <LessonPractice
      lessonId="embedding-space"
      concept="Vector distance and projection"
      practiceTitle="Compare an item with its neighbors"
      predictionPrompt="Bus delay and Bus timetable overlap on the map. Predict whether they will also have the smallest full distance."
      reflectionPrompt="Why did the nearest title on the map differ from the nearest title by full distance? Which measurement would you use to make a retrieval decision?"
      {...embeddingEvidence}
    >
      <EmbeddingLab />
      <details>
        <summary>Use the same numbers without opening the lab</summary>
        <p>Bus delay is [3, 1, 0, 3]. Bus timetable is [3, 1, 0, 0] and looks identical when you plot the first three dimensions. Train delay is [2.75, 1.25, 0, 2.75]. Its full distance to Bus delay is about 0.43, compared with 3.00 for Bus timetable.</p>
      </details>
    </LessonPractice>
  );
}
