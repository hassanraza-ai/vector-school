import { reviewCalendar } from "../lib/review-calendar";
import type { APIRoute } from "astro";

export const GET: APIRoute = () => new Response(reviewCalendar(), {
  headers: { "Content-Type": "text/calendar; charset=utf-8" },
});
