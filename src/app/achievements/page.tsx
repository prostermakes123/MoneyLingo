import type { Metadata } from "next";
import { Achievements } from "@/components/achievements";
import { path } from "@/content";

export const metadata: Metadata = { title: "Achievements" };

export default function AchievementsPage() {
  return (
    <div className="wrap max-w-3xl py-12 sm:py-16">
      <h1 className="text-4xl sm:text-5xl">Achievements</h1>
      <Achievements path={path} />
    </div>
  );
}
