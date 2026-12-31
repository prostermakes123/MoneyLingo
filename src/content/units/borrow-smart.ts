import type { Unit } from "../schema";
import { section1 } from "./borrow-smart-section-1";
import { section2 } from "./borrow-smart-section-2";
import { section3 } from "./borrow-smart-section-3";

export const borrowSmart: Unit = {
  slug: "borrow-smart",
  title: "Borrow Smart",
  summary: "Use credit without letting it use you, and know the way out of debt.",
  color: "#FF8F6B",
  icon: "credit-card",
  sections: [section1, section2, section3],
};
