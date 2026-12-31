import type { Unit } from "../schema";
import { section1 } from "./set-some-aside-section-1";
import { section2 } from "./set-some-aside-section-2";

export const setSomeAside: Unit = {
  slug: "set-some-aside",
  title: "Set Some Aside",
  summary: "Build a cushion, let it grow and keep prices from eating it.",
  color: "#9ED36A",
  icon: "piggy-bank",
  sections: [section1, section2],
};
