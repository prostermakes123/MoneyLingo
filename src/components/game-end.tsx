import { type ReactNode, useEffect, useRef } from "react";
import { Penny } from "@/components/penny";

/** What every lesson game gets. Replaying remounts the game, so games never reset themselves. */
export type GameProps = { onContinue: () => void; onReplay: () => void };

/** The last screen of a lesson game. */
export function GameEnd({
  title,
  note,
  onContinue,
  onReplay,
  children,
}: GameProps & { title: string; note?: string; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  return (
    <div className="p-5 sm:p-8">
      <div className="flex items-center gap-4">
        <Penny className="size-20 shrink-0" />
        <div>
          <h3 ref={heading} tabIndex={-1} className="text-xl outline-none">{title}</h3>
          {note && <p className="mt-1 text-muted">{note}</p>}
        </div>
      </div>
      <div className="mt-6">{children}</div>
      <button type="button" onClick={onContinue} className="btn btn-primary mt-8 w-full">Continue</button>
      <button type="button" onClick={onReplay} className="btn btn-quiet mt-4 w-full">Play again</button>
    </div>
  );
}
