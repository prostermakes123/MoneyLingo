import type { Unit } from "../schema";
import { section1 } from "./unit-3-section-1";
import { section2 } from "./unit-3-section-2";
import { section3 } from "./unit-3-section-3";
import { section4 } from "./unit-3-section-4";

export const unit3: Unit = {
  slug: "credit-debt",
  title: "Credit & Debt",
  summary: "Understand what borrowing really costs before you sign anything.",
  color: "#FF8F6B",
  icon: "credit-card",
  sections: [section1, section2, section3, section4],
};
