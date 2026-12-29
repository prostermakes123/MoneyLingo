import { useMemo, useSyncExternalStore } from "react";
import { z } from "zod";
import type { Stop } from "@/content";

/** Finished stops by slug, each with its best first-try score out of 100. */
export type Progress = Record<string, number>;

const schema = z.record(z.string(), z.number().min(0).max(100));
const KEY = "learning-progress";
const listeners = new Set<() => void>();
// Holds progress for this visit when the browser won't store it.
let unsaved: string | null = null;

function read() {
  if (unsaved) return unsaved;
  try {
    return localStorage.getItem(KEY) ?? "{}";
  } catch {
    return "{}";
  }
}

export function parseProgress(raw: string): Progress {
  try {
    return schema.parse(JSON.parse(raw));
  } catch {
    return {};
  }
}

/** Returns false if the browser refused to store it. */
export function saveScore(slug: string, score: number): boolean {
  const progress = parseProgress(read());
  const raw = JSON.stringify({ ...progress, [slug]: Math.max(score, progress[slug] ?? 0) });
  try {
    localStorage.setItem(KEY, raw);
    unsaved = null;
  } catch {
    unsaved = raw;
  }
  listeners.forEach((notify) => notify());
  return unsaved === null;
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

/** Null until the browser has loaded it, so pages don't flash someone else's starting point. */
export function useProgress(): Progress | null {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => (raw === null ? null : parseProgress(raw)), [raw]);
}

/** The first unfinished stop on the whole path. */
export const nextStop = (stops: Stop[], progress: Progress) => stops.find((stop) => !(stop.slug in progress));

export type StopState = "done" | "current" | "soon" | "locked";

export function stopState(stop: Stop, stops: Stop[], progress: Progress): StopState {
  if (stop.slug in progress) return "done";
  if (nextStop(stops, progress)?.slug !== stop.slug) return "locked";
  return stop.ready ? "current" : "soon";
}
