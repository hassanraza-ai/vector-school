import { lazy, useId, useState } from "react";
import LabFrame from "./LabFrame";
import LabViewport from "./LabViewport";
import LessonPractice from "./LessonPractice";
import { networkEvidence } from "../lib/foundations-questions";
import { forwardPass, type Activation } from "../lib/forward-pass";

const NetworkScene = lazy(() => import("./LabScenes").then(module => ({ default: module.NetworkScene })));

function NetworkLab() {
  const controls = useId();
  const [x1, setX1] = useState(1);
  const [x2, setX2] = useState(2);
  const [activation, setActivation] = useState<Activation>("relu");
  const [useSecond, setUseSecond] = useState(true);
  const reading = forwardPass(x1, x2, activation, useSecond);
  const units = [
    ["Inputs", "x₁ and x₂", `${reading.x1} and ${reading.x2}`],
    ["Hidden unit 1", "Apply the activation to x₁ + x₂", `${reading.z1} → ${reading.h1}`],
    ["Hidden unit 2", "Apply the activation to x₁ − x₂", useSecond ? `${reading.z2} → ${reading.h2}` : "Disconnected"],
    ["Output score", useSecond ? "h₁ − 2 × h₂" : "h₁", reading.score],
  ];

  function reset() {
    setX1(1);
    setX2(2);
    setActivation("relu");
    setUseSecond(true);
  }

  return (
    <LabFrame labId="forward-pass">
      <p>Keep the inputs at 1 and 2. Predict the score after switching from ReLU to linear. Then disconnect the second hidden unit and explain what its connection contributed.</p>
      <div>
        <div className="lab-controls">
          <div>
            <label htmlFor={`${controls}-x1`}>Input x₁</label>
            <input id={`${controls}-x1`} type="range" min="-3" max="3" step="1" value={x1} onChange={event => setX1(Number(event.currentTarget.value))} />
          </div>
          <div>
            <label htmlFor={`${controls}-x2`}>Input x₂</label>
            <input id={`${controls}-x2`} type="range" min="-3" max="3" step="1" value={x2} onChange={event => setX2(Number(event.currentTarget.value))} />
          </div>
          <div>
            <label htmlFor={`${controls}-activation`}>Hidden activation</label>
            <select id={`${controls}-activation`} value={activation} onChange={event => setActivation(event.currentTarget.value === "relu" ? "relu" : "linear")}>
              <option value="relu">ReLU (zero out negatives)</option>
              <option value="linear">Linear (keep the value)</option>
            </select>
          </div>
        </div>
        <div className="button-row">
          <label className="inline-control"><input type="checkbox" checked={useSecond} onChange={event => setUseSecond(event.currentTarget.checked)} /> Connect hidden unit 2</label>
          <button type="button" data-lab-control="reset" onClick={reset}>Reset network</button>
        </div>
      </div>
      <p className="lab-readout" role="status">Output score {reading.score}</p>
      <LabViewport
        labId="forward-pass"
        objective="Trace how an input or activation change affects the output."
        map={
          <figure className="network-map">
            <ol>
              <li><strong>Inputs</strong><span>x₁ = {x1}, x₂ = {x2}</span></li>
              <li><strong>Hidden layer</strong><span>h₁ = {reading.h1}, {useSecond ? `h₂ = ${reading.h2}` : "h₂ disconnected"}</span></li>
              <li><strong>Output</strong><span>Score = {reading.score}</span></li>
            </ol>
            <figcaption>Values pass through the network from input to output.</figcaption>
          </figure>
        }
        scene={camera => <NetworkScene reading={reading} {...camera} />}
        description="Connections show the route of the calculation. Larger spheres represent larger absolute values."
      />
      <div className="lab-table">
        <table>
          <caption>Forward pass readout</caption>
          <thead><tr><th scope="col">Stage</th><th scope="col">Operation</th><th scope="col">Value</th></tr></thead>
          <tbody>
            {units.map(([stage, operation, value]) => <tr key={stage}><th scope="row">{stage}</th><td>{operation}</td><td>{value}</td></tr>)}
          </tbody>
        </table>
      </div>
    </LabFrame>
  );
}

export default function NetworkPractice() {
  return (
    <LessonPractice
      lessonId="forward-pass"
      concept="Forward passes and activations"
      practiceTitle="Trace a forward pass"
      predictionPrompt="The second unit has a raw sum of −1. What will it pass on with ReLU? What will it pass on with a linear activation?"
      reflectionPrompt="Under which activation did disconnecting the second hidden unit change the score? Explain using the raw sum, activation, and output weight."
      {...networkEvidence}
    >
      <NetworkLab />
      <details>
        <summary>Work through the same experiment without the lab</summary>
        <p>For inputs 1 and 2, the raw sums are 3 and −1. ReLU produces 3 and 0, so the score is 3. A linear activation gives 3 and −1, so the score is 3 − 2 × (−1) = 5. Disconnect the second unit and only the first unit contributes. The score becomes 3.</p>
      </details>
    </LessonPractice>
  );
}
