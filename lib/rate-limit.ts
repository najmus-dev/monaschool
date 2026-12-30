import "server-only";
import { headers } from "next/headers";

// In memory, so it resets when the server restarts.
const hits = new Map<string, number[]>();

/** True when this visitor has done `action` more than `max` times in 10 minutes. */
export async function tooMany(action: string, max: number) {
  const visitor = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "local";
  const key = `${action}:${visitor}`;
  const since = Date.now() - 10 * 60 * 1000;
  const times = (hits.get(key) ?? []).filter((time) => time > since);
  times.push(Date.now());
  hits.set(key, times);
  return times.length > max;
}
