import type { Unit } from "../schema";
import { section1 } from "./tax-time-section-1";
import { section2 } from "./tax-time-section-2";

export const taxTime: Unit = {
  slug: "tax-time",
  title: "Tax Time",
  summary: "See what your taxes buy, file a return and get back what's yours.",
  color: "#FFC233",
  icon: "receipt",
  sections: [section1, section2],
};
