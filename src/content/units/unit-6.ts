import type { Unit } from "../schema";
import { section1 } from "./unit-6-section-1";
import { section2 } from "./unit-6-section-2";
import { section3 } from "./unit-6-section-3";
import { section4 } from "./unit-6-section-4";

export const unit6: Unit = {
  slug: "real-world",
  title: "Real-World Financial Life",
  summary: "Plan for college, work, rent, cars and whatever comes after graduation.",
  color: "#B49BFF",
  icon: "compass",
  sections: [section1, section2, section3, section4],
};
