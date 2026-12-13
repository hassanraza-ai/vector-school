import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import SceneBoundary, { UnavailableScene } from "./SceneBoundary";
import { recordStudyEvent } from "../lib/study-log";
import type { StudyFallbackReason, StudyLab } from "../lib/study-events";

export const labQuality = { low: 1, medium: 1.25, high: 1.5 } as const;
export type LabQuality = keyof typeof labQuality;
export type LabSceneOptions = { angle: number; distance: number; quality: LabQuality; onUnavailable: (reason?: StudyFallbackReason) => void };

interface Props {
  labId: StudyLab;
  poster?: ReactNode;
  initialAngle?: number;
  map: ReactNode;
  scene: (options: LabSceneOptions) => ReactNode;
  description: string;
  objective: string;
}

export default function LabViewport({ map, poster, scene, description, objective, labId, initialAngle = 43 }: Props) {
  const [ready, setReady] = useState(false);
  const [show3d, setShow3d] = useState(false);
  const [sceneError, setSceneError] = useState(false);
  const [angle, setAngle] = useState(initialAngle);
  const [distance, setDistance] = useState(8);
  const [quality, setQuality] = useState<LabQuality>("medium");
  const viewButton = useRef<HTMLButtonElement>(null);
  const sceneControls = useRef<HTMLDivElement>(null);
  useEffect(() => { setReady(true); }, []);

  const use2d = useCallback((reason: StudyFallbackReason = "load-failure") => {
    if (sceneControls.current?.contains(document.activeElement)) viewButton.current?.focus({ preventScroll: true });
    setShow3d(false);
    setSceneError(true);
    recordStudyEvent({ name: "fallback_opened", labId, reason });
  }, [labId]);

  function switchView() {
    if (show3d) {
      setShow3d(false);
      return;
    }
    try {
      const probe = document.createElement("canvas").getContext("webgl2");
      if (!probe) {
        use2d("unavailable");
        return;
      }
      probe.getExtension("WEBGL_lose_context")?.loseContext();
      setSceneError(false);
      setShow3d(true);
    } catch {
      use2d("unavailable");
    }
  }

  return (
    <>
      <div className="button-row">
        <button ref={viewButton} type="button" data-lab-control="view" disabled={!ready} onClick={switchView}>
          {show3d ? "Use the 2D map" : "Open the 3D view"}
        </button>
        {sceneError && <p role="status">The 3D view could not load. The 2D map and readings show the same run.</p>}
      </div>
      {show3d ? (
        <>
          <SceneBoundary fallback={<UnavailableScene unavailable={use2d} />}>
            <Suspense fallback={
              <div className="lab-scene lab-scene-loading">
                <p role="status">Loading the 3D view. The readings below remain available.</p>
                <p>{objective}</p>
                {poster ?? map}
              </div>
            }>
              {scene({ angle, distance, quality, onUnavailable: use2d })}
            </Suspense>
          </SceneBoundary>
          <div ref={sceneControls} className="scene-controls">
            <label>Camera angle <input type="range" min="0" max="360" value={angle} onChange={event => setAngle(Number(event.currentTarget.value))} /></label>
            <label>Camera distance <input type="range" min="5" max="12" step="0.5" value={distance} onChange={event => setDistance(Number(event.currentTarget.value))} /></label>
            <label>3D quality
              <select value={quality} onChange={event => setQuality(event.currentTarget.value as LabQuality)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
          </div>
          <p className="muted">Use the arrow keys on the camera controls. {description}</p>
        </>
      ) : map}
      <p><a className="lab-application-link" href="#application">Go to the application check</a></p>
    </>
  );
}
