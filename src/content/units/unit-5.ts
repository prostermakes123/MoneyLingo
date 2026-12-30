import type { Unit } from "../schema";
import { section1 } from "./unit-5-section-1";
import { section2 } from "./unit-5-section-2";
import { section3 } from "./unit-5-section-3";
import { section4 } from "./unit-5-section-4";

export const unit5: Unit = {
  slug: "taxes-insurance",
  title: "Taxes, Paychecks & Insurance",
  summary: "Read your first pay stub and know what every line means.",
  color: "#FFC233",
  icon: "receipt",
  sections: [section1, section2, section3, section4],
};
