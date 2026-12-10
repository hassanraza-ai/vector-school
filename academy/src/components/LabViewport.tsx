import { Suspense, useCallback, useState, type ReactNode } from "react";
import SceneBoundary, { UnavailableScene } from "./SceneBoundary";

export type LabCamera = { angle: number; distance: number };

interface Props {
  map: ReactNode;
  scene: (camera: LabCamera) => ReactNode;
  description: string;
}

export default function LabViewport({ map, scene, description }: Props) {
  const [show3d, setShow3d] = useState(false);
  const [sceneError, setSceneError] = useState(false);
  const [angle, setAngle] = useState(43);
  const [distance, setDistance] = useState(8);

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

  return (
    <>
      <div className="button-row">
        <button type="button" onClick={switchView}>
          {show3d ? "Use the 2D map" : "Open the 3D view"}
        </button>
        {sceneError && <p role="status">The 3D view could not load. The 2D map and readings show the same run.</p>}
      </div>
      {show3d ? (
        <>
          <SceneBoundary fallback={<UnavailableScene unavailable={use2d} />}>
            <Suspense fallback={<><p role="status">Loading the 3D view…</p>{map}</>}>
              {scene({ angle, distance })}
            </Suspense>
          </SceneBoundary>
          <div className="scene-controls">
            <label>Camera angle <input type="range" min="0" max="360" value={angle} onChange={event => setAngle(Number(event.currentTarget.value))} /></label>
            <label>Camera distance <input type="range" min="5" max="12" step="0.5" value={distance} onChange={event => setDistance(Number(event.currentTarget.value))} /></label>
          </div>
          <p className="muted">Use the arrow keys on the camera controls. {description}</p>
        </>
      ) : map}
    </>
  );
}
