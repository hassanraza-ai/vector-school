import { useState } from "react";
import LessonPractice from "./LessonPractice";
import { classifierEvidence } from "../lib/foundations-questions";
import { countCorrect, fitThreshold, predictPass, testParts, trainingParts, type Inspection } from "../lib/threshold-classifier";

function InspectionTable({ parts, threshold, label }: {
  parts: Inspection[];
  threshold: number;
  label: string;
}) {
  return (
    <div className="lab-table">
      <table>
        <caption>{label}</caption>
        <thead>
          <tr><th scope="col">Width (mm)</th><th scope="col">Inspection</th><th scope="col">Prediction</th></tr>
        </thead>
        <tbody>
          {parts.map(({ width, passes }) => (
            <tr key={width}>
              <th scope="row">{width}</th>
              <td>{passes ? "Pass" : "Fail"}</td>
              <td>{predictPass(width, threshold) ? "Pass" : "Fail"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ClassifierPractice() {
  const [threshold, setThreshold] = useState<number>();
  const [tested, setTested] = useState(false);

  return (
    <LessonPractice
      lessonId="classifier-generalization"
      concept="Training and held-out performance"
      practiceTitle="Train and test a small classifier"
      predictionPrompt="If a classifier predicts all six training outcomes correctly, what would you expect on a new batch?"
      reflectionPrompt="Which examples exposed a limitation of using width alone? What extra evidence would you collect?"
      {...classifierEvidence}
    >
      <div className="card">
        <p>Train a rule that predicts an inspection pass above a width threshold. After training, apply that same rule to new parts.</p>
        <div className="button-row">
          <button type="button" disabled={threshold !== undefined} onClick={() => setThreshold(fitThreshold(trainingParts))}>Train on six parts</button>
          <button type="button" disabled={threshold === undefined || tested} onClick={() => setTested(true)}>Test on a new batch</button>
          <button type="button" onClick={() => { setThreshold(undefined); setTested(false); }}>Reset classifier</button>
        </div>
        <p role="status">
          {threshold !== undefined && `Learned rule: predict a pass at ${threshold} mm or wider. Training: ${countCorrect(trainingParts, threshold)} of ${trainingParts.length} correct.`}
          {threshold !== undefined && tested && ` New batch: ${countCorrect(testParts, threshold)} of ${testParts.length} correct.`}
        </p>
        {threshold !== undefined && <InspectionTable parts={trainingParts} threshold={threshold} label="Examples used for training" />}
        {threshold !== undefined && tested && <InspectionTable parts={testParts} threshold={threshold} label="Held-out examples from a new batch" />}
      </div>
      <details>
        <summary>Read the same experiment without running it</summary>
        <p>The training cases pass at widths 49, 51, and 53 mm and fail at 44, 46, and 47 mm. The fitted rule puts its threshold halfway between 47 and 49 mm.</p>
        <p>It gets all six training labels right. On the six unseen cases, it gets only three right. A 46 mm part passes, and 50 mm and 57 mm parts fail. Compare those inspections with the predictions from the same 48 mm rule.</p>
      </details>
    </LessonPractice>
  );
}
