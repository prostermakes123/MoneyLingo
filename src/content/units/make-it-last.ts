import type { Unit } from "../schema";
import { section1 } from "./make-it-last-section-1";
import { section2 } from "./make-it-last-section-2";
import { section3 } from "./make-it-last-section-3";

export const makeItLast: Unit = {
  slug: "make-it-last",
  title: "Make It Last",
  summary: "Decide what matters, plan a month and spend without getting played.",
  color: "#43C900",
  icon: "wallet",
  sections: [section1, section2, section3],
};
