import { useEffect, useRef, useState, type ReactNode } from "react";
import { observeLabControls } from "./lab-events";
import type { StudyLab } from "../lib/study-events";

export function LabScreen() {
  const controls = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [full, setFull] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const element = controls.current?.closest<HTMLElement>(".lab");
    if (!element || !document.fullscreenEnabled || typeof element.requestFullscreen !== "function") return;
    setEnabled(true);
    let skipping = false;
    function sync() {
      const active = document.fullscreenElement === element;
      setFull(active);
      if (active) return;
      if (skipping) {
        location.hash = "application";
        document.getElementById("application")?.focus();
        skipping = false;
      } else toggle.current?.focus({ preventScroll: true });
    }
    function skip(event: MouseEvent) {
      if (document.fullscreenElement !== element || !(event.target instanceof Element) ||
          !event.target.closest(".lab-application-link")) return;
      event.preventDefault();
      skipping = true;
      document.exitFullscreen().catch(() => {
        skipping = false;
        setStatus("Exit full screen to continue to the application check.");
      });
    }
    element.addEventListener("fullscreenchange", sync);
    element.addEventListener("click", skip);
    return () => {
      element.removeEventListener("fullscreenchange", sync);
      element.removeEventListener("click", skip);
    };
  }, []);

  async function switchView() {
    const element = controls.current?.closest<HTMLElement>(".lab");
    if (!element) return;
    try {
      if (document.fullscreenElement === element) await document.exitFullscreen();
      else await element.requestFullscreen();
      setStatus("");
    } catch {
      setStatus("Full screen is unavailable here. You can continue using the lab on the page.");
    }
  }

  return <div ref={controls} className={enabled ? "lab-screen-controls" : undefined}>
    {enabled && <button ref={toggle} type="button" onClick={() => void switchView()}>
      {full ? "Exit full screen" : "Open lab full screen"}
    </button>}
    {status && <p role="status">{status}</p>}
  </div>;
}

export default function LabFrame({ children, labId }: { children: ReactNode; labId: StudyLab }) {
  const frame = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    if (frame.current) return observeLabControls(frame.current, labId);
  }, [labId]);

  return (
    <div id="lesson-lab" className="card lab" ref={frame}>
      <fieldset className="lab-frame-content" aria-label="Lab controls and readings" disabled={!ready}>
        <LabScreen />
        {children}
      </fieldset>
    </div>
  );
}
