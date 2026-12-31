import type { Unit } from "../schema";
import { section1 } from "./bank-it-section-1";
import { section2 } from "./bank-it-section-2";

export const bankIt: Unit = {
  slug: "bank-it",
  title: "Bank It",
  summary: "Pick a safe place for your pay, dodge the fees and catch charges that aren't yours.",
  color: "#2CC9B6",
  icon: "landmark",
  sections: [section1, section2],
};
