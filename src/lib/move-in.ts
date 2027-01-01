import type { Choice } from "@/content/desk";
import { APPLICATION, charges, CUSHION, homes, type ItemId, items, lease, needs, type PlaceId, ROOM_IN_BUDGET, SAVED, type SpotId } from "@/content/move-in";
import { dollars } from "./finance";
import { type Goal, goalState } from "./week";

const steps = ["find", "lease", "photos", "furnish", "order", "out"] as const;
export type MoveStep = (typeof steps)[number];
export const stepCount = steps.length;

export type Move = {
  step: MoveStep;
  home: PlaceId | null;
  /** Places that didn't work out. */
  ruledOut: PlaceId[];
  /** Lines of the lease, photos, things to buy and charges you've marked. */
  flagged: number[];
  photos: SpotId[];
  bought: ItemId[];
  disputed: number[];
  wrong: MoveStep[];
  /** `right` is left out for news that isn't a mark. */
  note: { right?: boolean; lines: string[] } | null;
  over: boolean;
};

export const newMove = (): Move => ({ step: "find", home: null, ruledOut: [], flagged: [], photos: [], bought: [], disputed: [], wrong: [], note: null, over: false });

export const stepNumber = ({ step }: Move) => steps.indexOf(step) + 1;

const toggle = <T>(list: T[], item: T) => (list.includes(item) ? list.filter((other) => other !== item) : [...list, item]);

/** Ends a step. A mistake is explained, and the move carries on. */
function finish(move: Move, right: boolean | undefined, lines: string[]): Move {
  const next = steps[steps.indexOf(move.step) + 1];
  return { ...move, step: next ?? move.step, over: !next, wrong: right === false ? [...move.wrong, move.step] : move.wrong, note: { right, lines } };
}

export const monthly = (id: PlaceId) => homes[id].rent + homes[id].utilities + homes[id].commute;

/** A place that doesn't fit is ruled out, and you keep looking. */
export function choose(move: Move, id: PlaceId): Move {
  if (move.step !== "find" || move.ruledOut.includes(id)) return move;
  const { name, scam, why } = homes[id];
  const total = monthly(id);
  const sum = `It comes to ${dollars(total)} a month in all.`;
  if (!scam && total <= ROOM_IN_BUDGET) return finish({ ...move, home: id }, true, [`${why} ${sum}`]);
  const text = scam ? why : `${why} ${sum} That's ${dollars(total - ROOM_IN_BUDGET)} more than you have.`;
  return { ...move, ruledOut: [...move.ruledOut, id], wrong: [...move.wrong, "find"], note: { right: false, lines: [`${name}: ${text}`, "Keep looking."] } };
}

export const flag = (move: Move, line: number): Move => (move.step === "lease" ? { ...move, flagged: toggle(move.flagged, line) } : move);

export function sign(move: Move): Move {
  if (move.step !== "lease") return move;
  const missed = lease.filter(({ bad }, i) => !!bad !== move.flagged.includes(i));
  return finish(
    move,
    !missed.length,
    missed.length
      ? [...missed.map(({ text, why }) => `“${text}” ${why}`), "The landlord agrees to fix the three unfair lines, and you sign."]
      : ["Those three lines were unfair. The landlord agrees to fix them, and you sign."],
  );
}

export const snap = (move: Move, spot: SpotId): Move => (move.step === "photos" && !move.photos.includes(spot) ? { ...move, photos: [...move.photos, spot] } : move);

export function donePhotos(move: Move): Move {
  if (move.step !== "photos") return move;
  const count = move.photos.length;
  return finish(move, undefined, [count ? `You email ${count === 1 ? "1 photo" : `${count} photos`} to the landlord, so there's a record with today's date.` : "You skip the photos and bring your things in."]);
}

/** What's left after the first month's rent, a deposit of the same size and the application fee. */
export const cash = ({ home }: Pick<Move, "home">) => SAVED - APPLICATION - (home ? 2 * homes[home].rent : 0);
export const cashLeft = (move: Pick<Move, "home" | "bought">) => cash(move) - move.bought.reduce((sum, id) => sum + items[id].price, 0);

/** Getting one bed puts the other one back. */
export function buy(move: Move, id: ItemId): Move {
  if (move.step !== "furnish") return move;
  const other = id === "new" ? "used" : id === "used" ? "new" : null;
  return { ...move, bought: toggle(move.bought.filter((item) => item !== other), id) };
}

export function checkOut(move: Move): Move {
  const left = cashLeft(move);
  if (move.step !== "furnish" || left < 0) return move;
  const missing = (Object.keys(needs) as (keyof typeof needs)[]).filter((need) => !move.bought.some((id) => items[id].need === need));
  const lines = [
    ...(missing.length ? [`You still need ${new Intl.ListFormat("en").format(missing.map((need) => needs[need]))} for your first night.`] : []),
    ...(left < CUSHION ? [`You have ${dollars(left)} left. That's less than the ${dollars(CUSHION)} you wanted to keep for a surprise.`] : []),
  ];
  return finish(move, !lines.length, lines.length ? lines : [`You have ${dollars(left)} left, so a surprise won't sink you.`]);
}

export const answerOrder = (move: Move, choice: Choice): Move => (move.step === "order" ? finish(move, !!choice.best, [choice.why]) : move);

export const dispute = (move: Move, charge: number): Move => (move.step === "out" ? { ...move, disputed: toggle(move.disputed, charge) } : move);

/** How each charge turns out. Old damage only comes off if you argue it and have the photo. */
export const settled = ({ disputed, photos }: Pick<Move, "disputed" | "photos">) =>
  charges.map(({ text, amount, spot, kind, why }, i) => {
    const argued = disputed.includes(i);
    const photo = !!spot && photos.includes(spot);
    const paid = kind === "yours" || !argued || (kind === "old" && !photo);
    const reason =
      kind === "yours" || (argued && !paid) ? `${why}${kind === "old" ? " Your photo proves it." : ""}` : !argued ? `${why} You didn't dispute it.` : `${why} You have no photo to prove it.`;
    return { text, amount, paid: paid ? amount : 0, reason, right: kind === "yours" ? !argued : !paid };
  });

export const moveOut = (move: Move): Move => (move.step === "out" ? finish(move, settled(move).every(({ right }) => right), []) : move);

export function moveGoals(move: Move): Goal[] {
  const state = (step: MoveStep) => (move.wrong.includes(step) ? "missed" : goalState(move.over || steps.indexOf(step) < steps.indexOf(move.step), move.over));
  return [
    {
      text: "Pick a real place that fits your budget on the first try",
      lesson: "how-much-can-you-really-afford",
      missed: "Add up rent, utilities and getting to work before you choose. And never pay for a place nobody can show you.",
      state: state("find"),
    },
    {
      text: "Catch every unfair line in the lease, and only those",
      lesson: "understanding-rent-and-utilities",
      missed: "Check the deposit rules, who fixes what, and when the landlord can come in. Due dates, notice and house rules are normal.",
      state: state("lease"),
    },
    {
      text: `Get what you need for the first night and keep ${dollars(CUSHION)} in savings`,
      lesson: "needs-vs-wants",
      missed: "Get a bed, sheets, kitchen things and towels first. The rest can wait for another paycheck.",
      state: state("furnish"),
    },
    {
      text: "Get your money back for an order that never came",
      lesson: "consumer-rights-and-smart-shopping",
      missed: "Contact the seller in writing first. If that fails and you paid by credit card, dispute the charge.",
      state: state("order"),
    },
    {
      text: "Get back every dollar of the deposit you're owed",
      lesson: "understanding-rent-and-utilities",
      missed: "Photograph every mark on the first day. Then dispute old damage and normal wear, and pay for what you broke.",
      state: state("out"),
    },
  ];
}
