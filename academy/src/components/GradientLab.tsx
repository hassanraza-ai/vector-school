import { lazy, Suspense, useCallback, useEffect, useId, useState } from "react";
import GradientPlot from "./GradientPlot";
import SceneBoundary, { UnavailableScene } from "./SceneBoundary";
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

const GradientScene = lazy(() => import("./GradientScene"));

export default function GradientLab() {
  const controls = useId();
  const [surface, setSurface] = useState<SurfaceId>("bowl");
  const [start, setStart] = useState<StartId>("example");
  const [rate, setRate] = useState(0.25);
  const [momentum, setMomentum] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const [show3d, setShow3d] = useState(false);
  const [sceneError, setSceneError] = useState(false);
  const [angle, setAngle] = useState(43);
  const [distance, setDistance] = useState(8);
  const [steps, setSteps] = useState(() => [startRun("bowl", "example")]);
  const current = steps[steps.length - 1];
  const stopped = atRunLimit(current);

  const use2d = useCallback(() => {
    setShow3d(false);
    setSceneError(true);
  }, []);

  function switchView() {
    if (show3d) {
      setShow3d(false);
      return;
    }
    try {
      const probe = document.createElement("canvas").getContext("webgl2");
      if (!probe) {
        use2d();
        return;
      }
      probe.getExtension("WEBGL_lose_context")?.loseContext();
      setSceneError(false);
      setShow3d(true);
    } catch {
      use2d();
    }
  }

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
        <button type="button" onClick={advance} disabled={playing || stopped}>Step optimizer</button>
        <button type="button" onClick={() => setPlaying(!playing)} disabled={stopped}>{playing && !stopped ? "Pause" : "Play"}</button>
        <button type="button" onClick={() => reset()}>Reset run</button>
        <label className="inline-control"><input type="checkbox" checked={slow} onChange={event => setSlow(event.currentTarget.checked)} /> Slow playback</label>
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
      <div className="button-row">
        <button type="button" onClick={switchView}>
          {show3d ? "Use the 2D map" : "Open the 3D view"}
        </button>
        {sceneError && <p role="status">The 3D view could not load. The 2D map and readings show the same run.</p>}
      </div>
      {show3d ? (
        <>
          <SceneBoundary fallback={<UnavailableScene unavailable={use2d} />}>
            <Suspense fallback={<><p role="status">Loading the 3D surface…</p><GradientPlot surface={surface} steps={steps} /></>}>
              <GradientScene surface={surface} steps={steps} angle={angle} distance={distance} />
            </Suspense>
          </SceneBoundary>
          <div className="scene-controls">
            <label>Camera angle <input type="range" min="0" max="360" value={angle} onChange={event => setAngle(Number(event.currentTarget.value))} /></label>
            <label>Camera distance <input type="range" min="5" max="12" step="0.5" value={distance} onChange={event => setDistance(Number(event.currentTarget.value))} /></label>
          </div>
          <p className="muted">Use the arrow keys on the camera controls. Height represents loss on a logarithmic scale.</p>
        </>
      ) : <GradientPlot surface={surface} steps={steps} />}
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
      <p>Try the saddle at (0, 0) and at (0, 0.1). Explain why the first run stays put and the second can find a lower loss. On the bowl, compare the second update with momentum set to 0 and 0.5.</p>
    </div>
  );
}
