import { useEffect, useState } from "react";
import type { LessonLab, StudyLab } from "../lib/study-events";
import { labScenes } from "./lab-scenes";
import { LabScreen } from "./LabFrame";
import LabViewport from "./LabViewport";

export type PreviewId = Exclude<StudyLab, LessonLab>;

interface Props {
  id: PreviewId;
  objective: string;
  guide: string;
}

export default function PreviewViewport({ id, objective, guide }: Props) {
  const PreviewScene = labScenes[id];
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [reading, setReading] = useState("");
  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>("form[data-preview]");
    if (!form) return;
    const read = () => {
      setSettings(Object.fromEntries(Array.from(new FormData(form), ([name, value]) => [name, String(value)])));
      setReading(form.querySelector('[role="status"]')?.textContent ?? "");
    };
    // Native reset precedes field updates and the accompanying status change.
    const reset = () => queueMicrotask(read);
    read();
    form.addEventListener("change", read);
    form.addEventListener("reset", reset);
    return () => {
      form.removeEventListener("change", read);
      form.removeEventListener("reset", reset);
    };
  }, []);
  return <>
    <LabScreen />
    <LabViewport
      labId={id}
      initialAngle={67}
      objective={objective}
      description={guide}
      map={<p className="muted">Compare the labeled readings below. Use Tab to reach each setting and the arrow keys to change it, or tap a setting to choose a value.</p>}
      poster={<p className="lab-readout">{reading}</p>}
      scene={options => <PreviewScene {...options} id={id} settings={settings} guide={guide} />}
    />
  </>;
}
