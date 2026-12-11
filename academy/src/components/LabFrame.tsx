import { useEffect, useRef, useState, type ReactNode } from "react";
import { recordStudyEvent } from "../lib/study-log";
import type { StudyLab } from "../lib/study-events";

export default function LabFrame({ children, labId }: { children: ReactNode; labId: StudyLab }) {
  const frame = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [full, setFull] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    setReady(true);
    const element = frame.current;
    if (!element || !document.fullscreenEnabled || typeof element.requestFullscreen !== "function") return;
    setEnabled(true);
    function sync() {
      const active = document.fullscreenElement === element;
      setFull(active);
      if (!active) toggle.current?.focus({ preventScroll: true });
    }
    element.addEventListener("fullscreenchange", sync);
    return () => element.removeEventListener("fullscreenchange", sync);
  }, []);

  async function switchView() {
    const element = frame.current;
    if (!element) return;
    try {
      if (document.fullscreenElement === element) await document.exitFullscreen();
      else await element.requestFullscreen();
      setStatus("");
    } catch {
      setStatus("Full screen is unavailable here. You can continue using the lab on the page.");
    }
  }

  function recordControl(control: "view" | "step" | "reset" | "playback" | "experiment") {
    if (!interacted.current) {
      recordStudyEvent({ name: "interactive_started", labId });
      interacted.current = true;
    }
    recordStudyEvent({ name: "interactive_interaction", labId, control });
  }

  return (
    <div id="lesson-lab" className="card lab" ref={frame} onChange={() => recordControl("experiment")} onClick={event => {
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest("button")?.dataset.labControl;
      if (control === "view" || control === "step" || control === "reset" || control === "playback") recordControl(control);
    }}>
      <fieldset className="lab-frame-content" aria-label="Lab controls and readings" disabled={!ready}>
        {enabled && (
          <div className="lab-screen-controls">
            <button ref={toggle} type="button" onClick={() => void switchView()}>
              {full ? "Exit full screen" : "Open lab full screen"}
            </button>
            {status && <p role="status">{status}</p>}
          </div>
        )}
        {children}
      </fieldset>
    </div>
  );
}
