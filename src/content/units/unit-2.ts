import type { Unit } from "../schema";
import { section1 } from "./unit-2-section-1";
import { section2 } from "./unit-2-section-2";

export const unit2: Unit = {
  slug: "saving-banking",
  title: "Saving & Banking",
  summary: "Pick the right account, read a statement, and see how interest builds.",
  color: "#2CC9B6",
  icon: "landmark",
  sections: [
    section1,
    section2,
    {
      title: "How savings grow",
      lessons: [
        { slug: "what-is-interest", title: "What Is Interest?" },
        { slug: "simple-interest-explained", title: "Simple Interest Explained" },
        { slug: "compound-interest-explained", title: "Compound Interest Explained" },
        { slug: "how-time-affects-your-savings", title: "How Time Affects Your Savings" },
        { slug: "understanding-apy", title: "Understanding APY" },
      ],
    },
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
