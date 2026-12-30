import type { Unit } from "../schema";
import { section1 } from "./unit-4-section-1";
import { section2 } from "./unit-4-section-2";
import { section3 } from "./unit-4-section-3";
import { section4 } from "./unit-4-section-4";

export const unit4: Unit = {
  slug: "investing",
  title: "Investing & the Stock Market",
  summary: "Learn what stocks, bonds and funds are, and why risk matters.",
  color: "#6DB3FF",
  icon: "trending-up",
  sections: [section1, section2, section3, section4],
};
