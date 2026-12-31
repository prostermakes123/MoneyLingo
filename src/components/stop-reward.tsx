import Link from "next/link";
import { Coin } from "@/components/coin";
import { Penny } from "@/components/penny";
import { Stats } from "@/components/stats";
import type { PathUnit, Stop } from "@/content";
import { type Progress, saveScore, stopsIn } from "@/lib/progress";
import { allDone, getBadges, stopXp } from "@/lib/rewards";

export type Reward = {
  saved: boolean;
  xp: number;
  mastered: boolean;
  perfect: boolean;
  badges: ReturnType<typeof getBadges>;
};

/** Saves the score of a finished stop and works out what it earned. */
export function finishStop(stop: Stop, path: PathUnit[], progress: Progress, score: number): Reward {
  const before = progress[stop.slug];
  const after = { ...progress, [stop.slug]: Math.max(score, before ?? 0) };
  const unit = path.find((u) => stopsIn(u).some((s) => s.slug === stop.slug));
  const isNew = (needs: Stop[]) => !allDone(needs, progress) && allDone(needs, after);
  return {
    saved: saveScore(stop.slug, score),
    xp: stopXp(stop, after[stop.slug]) - (before === undefined ? 0 : stopXp(stop, before)),
    mastered: !!unit && isNew(stopsIn(unit)),
    perfect: score === 100,
    badges: getBadges(path).filter((badge) => isNew(badge.needs)),
  };
}

export function RewardPanel({ reward, stops, progress }: { reward: Reward; stops: Stop[]; progress: Progress }) {
  return (
    <>
      <div className="feedback mt-6 flex flex-col items-center gap-5 text-center">
        {reward.xp > 0 && (
          <p className="text-2xl font-extrabold text-green-ink">
            +{reward.xp} XP
            {reward.perfect && <span className="block text-base font-semibold">Perfect first try</span>}
          </p>
        )}
        {reward.badges.map((badge) => (
          <p key={badge.name} className="flex items-center gap-4 text-left text-lg font-bold text-navy">
            <Coin color={badge.color} icon={badge.icon} />
            New badge: {badge.name}
          </p>
        ))}
        <Stats stops={stops} progress={progress} />
      </div>
      {!reward.saved && (
        <p role="alert" className="mt-4 rounded-xl bg-coral-wash p-4 font-medium text-coral-ink">
          Your browser isn&apos;t letting us save progress, so it will be lost when you close or reload this page.
          Private browsing can cause this.
        </p>
      )}
    </>
  );
}

export function StopLocked({ stop, next }: { stop: Stop; next?: Stop }) {
  return (
    <div className="wrap flex flex-col items-center py-20 text-center">
      <Penny mood="thinking" className="size-28" />
      <h1 className="mt-6 text-3xl">{stop.title} is still locked</h1>
      <p className="mt-3 text-lg text-muted">Finish “{next?.title}” first, then carry on down the path.</p>
      <Link href="/learn" className="btn btn-primary mt-8">Go to your path</Link>
    </div>
  );
}
