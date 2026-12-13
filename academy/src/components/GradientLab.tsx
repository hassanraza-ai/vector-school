import { useEffect, useId, useState } from "react";
import { labScenes } from "./lab-scenes";
import GradientPlot from "./GradientPlot";
import LabFrame from "./LabFrame";
import LabViewport from "./LabViewport";
import {
  atRunLimit,
  formatValue,
  nextStep,
  rates,
  startRun,
  startingPositions,
  surfaces,
  type StartId,
  type SurfaceId,
} from "../lib/gradient-descent";

const GradientScene = labScenes["gradient-descent"];

export default function GradientLab() {
  const controls = useId();
  const [surface, setSurface] = useState<SurfaceId>("bowl");
  const [start, setStart] = useState<StartId>("example");
  const [rate, setRate] = useState(0.25);
  const [momentum, setMomentum] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const [steps, setSteps] = useState(() => [startRun("bowl", "example")]);
  const [previous, setPrevious] = useState("");
  const current = steps[steps.length - 1];
  const stopped = atRunLimit(current);

  function reset(nextSurface = surface, nextStart = start) {
    if (steps.length > 1) {
      const losses = steps.slice(0, 3).map(step => formatValue(step.loss)).join(" → ");
      setPrevious(`${surfaces[surface].label} · ${startingPositions[start].label} · Rate ${rate} · Momentum ${momentum}. Loss from step 0 to ${Math.min(steps.length - 1, 2)} was ${losses}.`);
    }
    setPlaying(false);
    setSteps([startRun(nextSurface, nextStart)]);
  }

  function advance() {
    setSteps(history => {
      const last = history[history.length - 1];
      if (atRunLimit(last)) return history;
      return [...history, nextStep(surface, last, rate, momentum)];
    });
  }

  useEffect(() => {
    if (!playing || stopped) return;
    const timer = window.setTimeout(() => {
      setSteps(history => {
        const last = history[history.length - 1];
        return [...history, nextStep(surface, last, rate, momentum)];
      });
    }, slow ? 1000 : 400);
    return () => window.clearTimeout(timer);
  }, [playing, stopped, current, surface, rate, momentum, slow]);

  return (
    <LabFrame labId="gradient-descent">
      <p>Start in the convex bowl. Predict whether the loss will fall when you step at 0.25. Then change only the learning rate to 1.25 and compare the first two steps.</p>
      <div className="lab-controls lab-primary">
        <div>
          <label htmlFor={`${controls}-rate`}>Learning rate</label>
          <select id={`${controls}-rate`} value={rate} onChange={event => { setRate(Number(event.currentTarget.value)); reset(); }}>
            {rates.map(value => <option value={value} key={value}>{value}</option>)}
          </select>
        </div>
      </div>
      <p className="muted">Changing an experimental control starts a fresh run so you can compare results.</p>
      <div className="button-row">
        <button type="button" data-lab-control="step" onClick={advance} disabled={playing || stopped}>Step optimizer</button>
        <button type="button" data-lab-control="playback" onClick={() => setPlaying(!playing)} disabled={stopped}>{playing && !stopped ? "Pause" : "Play"}</button>
        <button type="button" data-lab-control="reset" onClick={() => reset()}>Reset run</button>
        <label className="inline-control"><input type="checkbox" data-lab-control="playback" checked={slow} onChange={event => setSlow(event.currentTarget.checked)} /> Slow playback</label>
      </div>
      <p className="lab-readout" role="status" aria-live={playing && !stopped ? "off" : "polite"}>
        Step {current.step} · x {formatValue(current.x)} · y {formatValue(current.y)} · loss {formatValue(current.loss)}
        {stopped && ". Run limit reached. Reset or adjust a control to continue."}
      </p>
      <details>
        <summary>Landscape, starting position, and momentum</summary>
        <div className="lab-controls">
          <div>
            <label htmlFor={`${controls}-landscape`}>Landscape</label>
            <select id={`${controls}-landscape`} value={surface} onChange={event => {
              const value = event.currentTarget.value as SurfaceId;
              setSurface(value);
              reset(value);
            }}>
              {Object.entries(surfaces).map(([id, value]) => <option value={id} key={id}>{value.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={`${controls}-start`}>Starting position</label>
            <select id={`${controls}-start`} value={start} onChange={event => {
              const value = event.currentTarget.value as StartId;
              setStart(value);
              reset(surface, value);
            }}>
              {Object.entries(startingPositions).map(([id, value]) => <option value={id} key={id}>{value.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={`${controls}-momentum`}>Momentum</label>
            <select id={`${controls}-momentum`} value={momentum} onChange={event => { setMomentum(Number(event.currentTarget.value)); reset(); }}>
              {[0, 0.3, 0.5, 0.6, 0.9].map(value => <option value={value} key={value}>{value}</option>)}
            </select>
          </div>
        </div>
      </details>
      <LabViewport
        labId="gradient-descent"
        objective="Compare how rate and momentum change the optimizer’s path and loss."
        map={<GradientPlot surface={surface} steps={steps} />}
        scene={camera => <GradientScene surface={surface} steps={steps} {...camera} />}
        description="Height represents loss on a logarithmic scale."
      />
      {previous && <p data-previous-run><strong>Previous run</strong> · {previous}</p>}
      <div className="lab-table">
        <table>
          <caption>Optimizer readings (up to 8 most recent steps)</caption>
          <thead><tr><th scope="col">Step</th><th scope="col">x</th><th scope="col">y</th><th scope="col">Loss</th></tr></thead>
          <tbody>
            {steps.slice(-8).map(step => (
              <tr key={step.step}>
                <th scope="row">{step.step}</th>
                <td>{formatValue(step.x)}</td>
                <td>{formatValue(step.y)}</td>
                <td>{formatValue(step.loss)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Try rate 1 in the bowl from (2, 0) with zero momentum. The x coordinate alternates between 2 and −2 while loss stays at 4. Compare this oscillation with the growing loss at 1.25.</p>
      <p>Try the saddle at (0, 0) and at (0, 0.1). Explain why the first run stays put and the second can find a lower loss. On the bowl, compare the second update with momentum set to 0 and 0.5.</p>
    </LabFrame>
  );
}
