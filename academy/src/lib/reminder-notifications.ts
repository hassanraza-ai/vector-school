import { calendarDay } from "./progress-model";
import { readProgress, isProgressTemporary } from "./progress";
import { academyUrl } from "./routes";
import { due, loadSchedule, reminderKey, weeklySummary } from "./study-reminders";

export function supported() {
  return window.isSecureContext && "Notification" in window && Boolean(navigator.locks);
}

export function startReminders() {
  if (!supported()) return;
  let timer: number;
  async function check() {
    const settings = loadSchedule();
    if (!settings || Notification.permission !== "granted" || !due(settings, new Date()).length) return;
    try {
      await navigator.locks.request(reminderKey, async () => {
        const current = loadSchedule();
        if (!current) return;
        for (const kind of due(current, new Date())) {
          const weekly = kind === "weekly";
          const progress = weekly && await readProgress();
          // A second tab may have changed the schedule while IndexedDB was opening.
          const latest = loadSchedule();
          const now = new Date();
          if (!latest || Notification.permission !== "granted" || !due(latest, now).includes(kind)) continue;
          const body = progress
            ? isProgressTemporary() ? "Open My progress to check this week’s work." : weeklySummary(progress, now)
            : "Open Spaced review to check for due practice.";
          const notification = new Notification(weekly ? "Vector School weekly summary" : "Vector School spaced review",
            { body, tag: reminderKey + kind });
          notification.onclick = () => {
            window.focus();
            location.assign(academyUrl(weekly ? "progress" : "review"));
            notification.close();
          };
          localStorage.setItem(reminderKey, JSON.stringify({
            ...latest, sent: { ...latest.sent, [kind]: calendarDay(now) },
          }));
        }
      });
    } catch {
      // Some mobile browsers expose Notification but reject its constructor.
      window.clearInterval(timer);
      window.dispatchEvent(new Event("academy-reminder-error"));
    }
  }
  function refresh() {
    window.clearInterval(timer);
    if (!loadSchedule() || Notification.permission !== "granted") return;
    void check();
    timer = window.setInterval(check, 30000);
  }
  window.addEventListener("storage", event => {
    if (event.key === reminderKey || event.key === null) refresh();
  });
  window.addEventListener(reminderKey, refresh);
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  refresh();
}
