import { useEffect, useState } from "react";
import { readProgress } from "../lib/progress";
import { academyUrl } from "../lib/routes";

interface Props {
  lessonId: string;
}

export default function StartLesson({ lessonId }: Props) {
  const [resume, setResume] = useState("");
  useEffect(() => {
    let active = true;
    readProgress().then(progress => {
      if (active) setResume(progress.lessons[lessonId]?.lastSection ?? "");
    }).catch(() => {});
    return () => { active = false; };
  }, [lessonId]);

  const url = academyUrl(`lessons/${lessonId}`);
  return <a className="button" href={resume ? `${url}#${resume}` : url}>{resume ? "Resume your lesson" : "Try the preview lesson"}</a>;
}
