import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePreview } from "./preview-server.mjs";

const preview = await servePreview();
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.ACADEMY_CHROMIUM_PATH });
  const context = await browser.newContext({ timezoneId: "Asia/Karachi", serviceWorkers: "block" });
  await context.addInitScript(() => {
    window.Notification = class MockNotification {
      static alerts = [];
      static requests = 0;
      static block = false;
      static permission = "default";
      static async requestPermission() {
        this.requests++;
        return this.permission = this.block ? "denied" : "granted";
      }
      constructor(title, options) { MockNotification.alerts.push({ title, ...options }); }
    };
  });
  const page = await context.newPage();
  const url = new URL("reminders/", preview.home).href;
  await page.clock.setFixedTime(new Date("2026-12-07T12:59:00Z"));
  await page.goto(url);
  await page.getByLabel("Include a daily spaced review reminder").check();
  await page.getByLabel("Include a weekly check-in reminder").check();
  assert.equal(await page.evaluate(() => Reflect.get(Notification, "requests")), 0);
  await page.getByText("Enable browser notifications").click();
  await page.getByText(/Browser notifications are on/).waitFor();
  assert.equal(await page.evaluate(() => Reflect.get(Notification, "requests")), 1);
  assert.deepEqual(await page.evaluate(() => Reflect.get(Notification, "alerts")), []);
  const second = await context.newPage();
  await second.clock.setFixedTime(new Date("2026-12-07T12:59:00Z"));
  await second.goto(preview.home);
  await second.evaluate(() => { Notification.permission = "granted"; });
  const tick = async (tab, date) => {
    await tab.clock.setFixedTime(new Date(date));
    await tab.evaluate(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
      await navigator.locks.request("vector-school.academy.reminders", () => {});
    });
  };
  const alerts = async () => (await Promise.all([page, second].map(tab => tab.evaluate(() => Reflect.get(Notification, "alerts"))))).flat();
  await Promise.all([page, second].map(tab => tick(tab, "2026-12-07T13:00:00Z")));
  await tick(page, "2026-12-07T13:00:40Z");
  assert.deepEqual((await alerts()).map(alert => alert.body).sort(), [
    "Last 7 days: 0 attempts across 0 lessons.", "Open Spaced review to check for due practice.",
  ]);
  await page.getByText("Turn off browser notifications").click();
  await tick(second, "2026-12-08T13:00:00Z");
  assert.equal((await alerts()).length, 2);
  await page.reload();
  await page.evaluate(() => { Reflect.set(Notification, "block", true); });
  await page.getByLabel("Include a daily spaced review reminder").check();
  await page.getByText("Enable browser notifications").click();
  await page.getByText(/Notifications blocked/).waitFor();
  assert.equal(await page.getByRole("button", { name: /Download calendar/ }).isEnabled(), true);
  assert.equal(await page.evaluate(() => localStorage.getItem("vector-school.academy.reminders")), null);
  console.log("Mocked notifications verified across tabs, local scheduling, opt-out and denied permission.");
} finally {
  await browser?.close();
  await preview.close();
}
