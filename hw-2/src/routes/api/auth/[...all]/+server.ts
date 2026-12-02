import { auth } from "#lib/auth.server.js";
import type { RequestHandler } from "@sveltejs/kit";
export const GET: RequestHandler = async ({ request }) => auth.handler(request);
export const POST: RequestHandler = async ({ request }) => auth.handler(request);