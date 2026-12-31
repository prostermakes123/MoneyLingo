import { useMemo, useSyncExternalStore } from "react";
import { z } from "zod";
import type { PathUnit, Stop } from "@/content";
import { type Town, townSchema } from "./town";

/** Finished stops by slug, each with its best first-try score out of 100. */
export type Progress = Record<string, number>;

const SCORES = "learning-progress";
const DAYS = "learning-days";
const TOWN = "town";
const scoresSchema = z.record(z.string(), z.number().min(0).max(100));
const daysSchema = z.array(z.string().regex(/^\d{4}-\d{2}-\d{2}$/));

const listeners = new Set<() => void>();
// Holds values for this visit when the browser won't store them.
const unsaved = new Map<string, string>();

function read(key: string) {
  const held = unsaved.get(key);
  if (held !== undefined) return held;
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

/** Returns false if the browser refused to store it. */
function write(key: string, value: unknown): boolean {
  const raw = JSON.stringify(value);
  try {
    localStorage.setItem(key, raw);
    unsaved.delete(key);
  } catch {
    unsaved.set(key, raw);
  }
  listeners.forEach((notify) => notify());
  return !unsaved.has(key);
}

function parse<T>(schema: z.ZodType<T>, raw: string, empty: T): T {
  try {
    return schema.parse(JSON.parse(raw));
  } catch {
    return empty;
  }
}

export const parseProgress = (raw: string): Progress => parse(scoresSchema, raw, {});
export const parseDays = (raw: string): string[] => parse(daysSchema, raw, []);

export function saveScore(slug: string, score: number): boolean {
  const progress = parseProgress(read(SCORES));
  return write(SCORES, { ...progress, [slug]: Math.max(score, progress[slug] ?? 0) });
}

/** The student's own calendar day, like 2026-03-09. */
function dayKey(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function saveToday() {
  const days = parseDays(read(DAYS));
  const today = dayKey(new Date());
  if (!days.includes(today)) write(DAYS, [...days, today]);
}

export function resetProgress() {
  write(SCORES, {});
  write(DAYS, []);
  write(TOWN, null);
}

/** Days in a row, ending today or yesterday, so a streak isn't lost before the day is over. */
export function streak(days: string[], now = new Date()): number {
  const day = new Date(now);
  if (!days.includes(dayKey(day))) day.setDate(day.getDate() - 1);
  let count = 0;
  while (days.includes(dayKey(day))) {
    count++;
    day.setDate(day.getDate() - 1);
  }
  return count;
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

const useStored = (key: string) =>
  useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );

/** Null until the browser has loaded it, so pages don't flash an empty start. */
export function useProgress(): Progress | null {
  const raw = useStored(SCORES);
  return useMemo(() => (raw === null ? null : parseProgress(raw)), [raw]);
}

export const saveTown = (town: Town) => write(TOWN, town);

/** Undefined until the browser has loaded it, and null when there's no town yet. */
export function useTown(): Town | null | undefined {
  const raw = useStored(TOWN);
  return useMemo(() => (raw === null ? undefined : parse(townSchema.nullable(), raw, null)), [raw]);
}

export const useStreak = () => streak(parseDays(useStored(DAYS) ?? ""));

export const stopsIn = (unit: PathUnit) => unit.sections.flatMap((section) => section.stops);

/** The first unfinished stop on the whole path. */
export const nextStop = (stops: Stop[], progress: Progress) => stops.find((stop) => !(stop.slug in progress));

export type StopState = "done" | "current" | "open" | "soon" | "locked";

export function stopState(stop: Stop, stops: Stop[], progress: Progress): StopState {
  if (stop.slug in progress) return "done";
  if (nextStop(stops, progress)?.slug !== stop.slug) {
    // Opens every written stop for testing: always in `npm run dev`, and in builds made with the switch on.
    const unlocked = process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_UNLOCK_ALL === "1";
    return unlocked && stop.ready ? "open" : "locked";
  }
  return stop.ready ? "current" : "soon";
}
