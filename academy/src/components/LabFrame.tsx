import { useEffect, useRef, useState, type ReactNode } from "react";

export default function LabFrame({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [full, setFull] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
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

  return (
    <div className="card lab" ref={frame}>
      <div className="lab-frame-content">
        {enabled && (
          <div className="lab-screen-controls">
            <button ref={toggle} type="button" onClick={() => void switchView()}>
              {full ? "Exit full screen" : "Open lab full screen"}
            </button>
            {status && <p role="status">{status}</p>}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
