"use client";

import { Flame, Zap } from "lucide-react";
import type { Stop } from "@/content";
import { type Progress, useStreak } from "@/lib/progress";
import { totalXp } from "@/lib/rewards";

export function Stats({ stops, progress }: { stops: Stop[]; progress: Progress }) {
  const days = useStreak();
  return (
    <ul className="flex flex-wrap gap-3 in-[.text-center]:justify-center font-bold text-navy">
      <li className="flex items-center gap-2 rounded-xl bg-ground px-3 py-2">
        <Zap aria-hidden className="size-5 fill-[#ffc233]" /> {totalXp(stops, progress)} XP
      </li>
      <li className="flex items-center gap-2 rounded-xl bg-ground px-3 py-2">
        <Flame aria-hidden className={`size-5 ${days ? "fill-[#ff8f6b]" : ""}`} />
        {days ? `${days}-day streak` : "No streak yet"}
      </li>
    </ul>
  );
}
