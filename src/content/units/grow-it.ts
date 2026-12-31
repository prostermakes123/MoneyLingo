import type { Unit } from "../schema";
import { section1 } from "./grow-it-section-1";
import { section2 } from "./grow-it-section-2";
import { section3 } from "./grow-it-section-3";

export const growIt: Unit = {
  slug: "grow-it",
  title: "Grow It",
  summary: "Own a slice of thousands of companies, keep fees tiny and stay calm when prices fall.",
  color: "#5CC98A",
  icon: "trending-up",
  sections: [section1, section2, section3],
};
