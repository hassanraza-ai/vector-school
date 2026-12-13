import { useEffect, useState } from "react";
import { downloadJson } from "../lib/download";
import { onStudyReset, readStudySummary, setStudyCounting, studyCountingEnabled } from "../lib/study-log";

export default function StudyPrivacy() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    function refresh() {
      try {
        const enabled = studyCountingEnabled();
        if (enabled) readStudySummary();
        setEnabled(enabled);
        setReady(true);
        setMessage("");
      } catch {
        setEnabled(false);
        setReady(false);
        setMessage("This browser does not allow local study counts.");
      }
    }
    refresh();
    const stop = onStudyReset(refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      stop();
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  function change(enabled: boolean) {
    try {
      setStudyCounting(enabled);
      setEnabled(enabled);
      setMessage(enabled ? "Study counts are on for new activity in this browser." : "Study counts are off and stored counts were cleared.");
    } catch {
      setMessage("This browser did not let you change study counting.");
    }
  }

  function download() {
    try {
      downloadJson(JSON.stringify(readStudySummary(), null, 2), "vector-school-study-counts.json");
      setMessage("Downloaded the local study count summary.");
    } catch {
      setMessage("This browser did not let the academy read the study counts.");
    }
  }

  return (
    <>
      <div className="button-row">
        <button type="button" disabled={!ready} onClick={() => change(!enabled)}>
          {enabled ? "Turn off and clear study counts" : "Turn on study counts"}
        </button>
        {enabled && <button type="button" onClick={download}>Download study count summary</button>}
      </div>
      <p role="status">{message}</p>
    </>
  );
}
