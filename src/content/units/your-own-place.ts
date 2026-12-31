import type { Unit } from "../schema";
import { section1 } from "./your-own-place-section-1";
import { section2 } from "./your-own-place-section-2";

export const yourOwnPlace: Unit = {
  slug: "your-own-place",
  title: "A Place of Your Own",
  summary: "Rent, drive and buy without surprises, then see what you're really worth on paper.",
  color: "#F7A072",
  icon: "house",
  sections: [section1, section2],
};
