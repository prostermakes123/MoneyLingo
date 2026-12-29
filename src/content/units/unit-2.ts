import type { Unit } from "../schema";
import { section1 } from "./unit-2-section-1";
import { section2 } from "./unit-2-section-2";
import { section3 } from "./unit-2-section-3";

export const unit2: Unit = {
  slug: "saving-banking",
  title: "Saving & Banking",
  summary: "Pick the right account, read a statement, and see how interest builds.",
  color: "#2CC9B6",
  icon: "landmark",
  sections: [
    section1,
    section2,
    section3,
    {
      title: "Your savings plan",
      lessons: [
        { slug: "what-is-an-emergency-fund", title: "What Is an Emergency Fund?" },
        { slug: "how-much-should-you-save", title: "How Much Should You Save?" },
        { slug: "automatic-savings", title: "Automatic Savings" },
        { slug: "online-banks-vs-traditional-banks", title: "Online Banks vs. Traditional Banks" },
        { slug: "build-your-savings-plan-challenge", title: "Build Your Savings Plan Challenge" },
      ],
    },
  ],
};
