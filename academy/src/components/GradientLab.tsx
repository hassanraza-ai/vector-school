import { useEffect, useState } from "react";
import GradientPlot from "./GradientPlot";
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

export default function GradientLab() {
  const [surface, setSurface] = useState<SurfaceId>("bowl");
  const [start, setStart] = useState<StartId>("example");
  const [rate, setRate] = useState(0.25);
  const [momentum, setMomentum] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const [steps, setSteps] = useState(() => [startRun("bowl", "example")]);
  const current = steps[steps.length - 1];
  const stopped = atRunLimit(current);

  function reset(nextSurface = surface, nextStart = start) {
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
    <div className="card lab">
      <p>Start in the convex bowl. Predict whether the loss will fall when you step at 0.25. Then change only the learning rate to 1.25 and compare the first two steps.</p>
      <div className="lab-controls">
        <label>
          Landscape
          <select value={surface} onChange={event => {
            const value = event.currentTarget.value as SurfaceId;
            setSurface(value);
            reset(value);
          }}>
            {Object.entries(surfaces).map(([id, value]) => <option value={id} key={id}>{value.label}</option>)}
          </select>
        </label>
        <label>
          Starting position
          <select value={start} onChange={event => {
            const value = event.currentTarget.value as StartId;
            setStart(value);
            reset(surface, value);
          }}>
            {Object.entries(startingPositions).map(([id, value]) => <option value={id} key={id}>{value.label}</option>)}
          </select>
        </label>
        <label>
          Learning rate
          <select value={rate} onChange={event => { setRate(Number(event.currentTarget.value)); reset(); }}>
            {rates.map(value => <option value={value} key={value}>{value}</option>)}
          </select>
        </label>
        <label>
          Momentum
          <select value={momentum} onChange={event => { setMomentum(Number(event.currentTarget.value)); reset(); }}>
            {[0, 0.3, 0.6, 0.9].map(value => <option value={value} key={value}>{value}</option>)}
          </select>
        </label>
      </div>
      <p className="muted">Changing an experimental control starts a fresh run so you can compare results.</p>
      <div className="button-row">
        <button type="button" onClick={advance} disabled={playing || stopped}>Step optimizer</button>
        <button type="button" onClick={() => setPlaying(!playing)} disabled={stopped}>{playing && !stopped ? "Pause" : "Play"}</button>
        <button type="button" onClick={() => reset()}>Reset run</button>
        <label className="inline-control"><input type="checkbox" checked={slow} onChange={event => setSlow(event.currentTarget.checked)} /> Slow playback</label>
      </div>
      <GradientPlot surface={surface} steps={steps} />
      <p role="status" aria-live={playing && !stopped ? "off" : "polite"}>
        Step {current.step} · x {formatValue(current.x)} · y {formatValue(current.y)} · loss {formatValue(current.loss)}
        {stopped && ". Run limit reached. Reset or adjust a control to continue."}
      </p>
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
      <p>Try the saddle at (0, 0) and at (0, 0.1). Explain why the first run stays put and the second can find a lower loss.</p>
    </div>
  );
}
