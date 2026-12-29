import type { Unit } from "../schema";
import { section1 } from "./unit-1-section-1";
import { section2 } from "./unit-1-section-2";
import { section3 } from "./unit-1-section-3";
import { section4 } from "./unit-1-section-4";

export const unit1: Unit = {
  slug: "money-basics",
  title: "Money Basics & Budgeting",
  summary: "Know where your money comes from, where it goes, and how to tell it what to do.",
  color: "#43C900",
  icon: "wallet",
  sections: [section1, section2, section3, section4],
};
