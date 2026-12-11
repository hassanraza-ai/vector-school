import type { APIRoute } from "astro";
import { contentReviewInventory } from "../lib/content-review";

export const GET: APIRoute = async () => Response.json({ version: 1, paths: await contentReviewInventory() });
