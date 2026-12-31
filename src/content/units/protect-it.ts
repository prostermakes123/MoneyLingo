import type { Unit } from "../schema";
import { section1 } from "./protect-it-section-1";
import { section2 } from "./protect-it-section-2";

export const protectIt: Unit = {
  slug: "protect-it",
  title: "Protect It",
  summary: "Insure what could wreck you, shut out scammers and decide who speaks for you.",
  color: "#FF7F7F",
  icon: "shield",
  sections: [section1, section2],
};
