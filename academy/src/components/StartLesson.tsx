import { useEffect, useState } from "react";
import { readProgress } from "../lib/progress";
import { academyUrl } from "../lib/routes";

interface Props {
  lessonIds: string[];
  previewId: string;
}

export default function StartLesson({ lessonIds, previewId }: Props) {
  const [resume, setResume] = useState<{ id: string; section: string }>();
  useEffect(() => {
    let active = true;
    readProgress().then(progress => {
      const latest = lessonIds
        .filter(id => progress.lessons[id]?.lastSection)
        .sort((a, b) => progress.lessons[b].lastAccessed.localeCompare(progress.lessons[a].lastAccessed))[0];
      if (active && latest) setResume({ id: latest, section: progress.lessons[latest].lastSection });
    }).catch(() => {});
    return () => { active = false; };
  }, [lessonIds]);

  const url = academyUrl(`lessons/${resume?.id ?? previewId}`);
  return <a className="button" href={resume ? `${url}#${resume.section}` : url}>{resume ? "Resume your lesson" : "Try the preview lesson"}</a>;
}
