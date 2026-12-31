import type { Unit } from "../schema";
import { section1 } from "./the-economy-around-you-section-1";
import { section2 } from "./the-economy-around-you-section-2";

export const theEconomyAroundYou: Unit = {
  slug: "the-economy-around-you",
  title: "The Economy Around You",
  summary: "Find out why prices, paychecks and jobs move, even when you did nothing.",
  color: "#7FD0F5",
  icon: "globe",
  sections: [section1, section2],
};
