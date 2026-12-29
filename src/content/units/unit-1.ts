import type { Unit } from "../schema";
import { section1 } from "./unit-1-section-1";
import { section2 } from "./unit-1-section-2";
import { section3 } from "./unit-1-section-3";

export const unit1: Unit = {
  slug: "money-basics",
  title: "Money Basics & Budgeting",
  summary: "Know where your money comes from, where it goes, and how to tell it what to do.",
  color: "#43C900",
  icon: "wallet",
  sections: [
    section1,
    section2,
    section3,
    {
      title: "Goals and your own budget",
      lessons: [
        { slug: "impulse-buying-and-advertising", title: "Impulse Buying and Advertising" },
        { slug: "setting-financial-goals", title: "Setting Financial Goals" },
        { slug: "short-term-vs-long-term-goals", title: "Short-Term vs. Long-Term Goals" },
        { slug: "how-to-adjust-a-broken-budget", title: "How to Adjust a Broken Budget" },
        { slug: "build-your-monthly-budget-challenge", title: "Build Your Monthly Budget Challenge" },
      ],
    },
  ],
};
