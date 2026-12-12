import { lazy, useEffect, useState } from "react";
import LabViewport from "./LabViewport";

const PreviewScene = lazy(() => import("./LabScenes").then(module => ({ default: module.PreviewScene })));
export type PreviewId = "tensor" | "backprop" | "boundary" | "pca-playground" | "bias-variance" | "bayesian-updating" | "clustering";

interface Props {
  id: PreviewId;
  objective: string;
  guide: string;
}

export default function PreviewViewport({ id, objective, guide }: Props) {
  const [settings, setSettings] = useState<Record<string, string>>({});
  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>("form[data-preview]");
    if (!form) return;
    const read = () => setSettings(Object.fromEntries(Array.from(new FormData(form), ([name, value]) => [name, String(value)])));
    // Native reset fires before the fields have returned to their defaults.
    const reset = () => queueMicrotask(read);
    read();
    form.addEventListener("change", read);
    form.addEventListener("reset", reset);
    return () => {
      form.removeEventListener("change", read);
      form.removeEventListener("reset", reset);
    };
  }, []);
  return <LabViewport
    initialAngle={67}
    objective={objective}
    description={guide}
    map={<p className="muted">Compare the labeled readings below. When controls are available, use Tab to reach each setting and the arrow keys to change it.</p>}
    scene={options => <PreviewScene {...options} id={id} settings={settings} guide={guide} />}
  />;
}
