import type { Unit } from "../schema";
import { section1 } from "./unit-2-section-1";
import { section2 } from "./unit-2-section-2";
import { section3 } from "./unit-2-section-3";
import { section4 } from "./unit-2-section-4";

export const unit2: Unit = {
  slug: "saving-banking",
  title: "Saving & Banking",
  summary: "Pick the right account, read a statement, and see how interest builds.",
  color: "#2CC9B6",
  icon: "landmark",
  sections: [
    section1,
    section2,
    section3,
    section4,
  ],
};
