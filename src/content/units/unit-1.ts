import type { Unit } from "../schema";
import { section1 } from "./unit-1-section-1";

export const unit1: Unit = {
  slug: "money-basics",
  title: "Money Basics & Budgeting",
  summary: "Know where your money comes from, where it goes, and how to tell it what to do.",
  color: "#43C900",
  icon: "wallet",
  sections: [
    section1,
    {
      title: "Income meets budget",
      lessons: [
        { slug: "understanding-income", title: "Understanding Income" },
        { slug: "different-ways-people-earn-money", title: "Different Ways People Earn Money" },
        { slug: "gross-income-vs-net-income", title: "Gross Income vs. Net Income" },
        { slug: "what-is-a-budget", title: "What Is a Budget?" },
        { slug: "the-50-30-20-budgeting-framework", title: "The 50/30/20 Budgeting Framework" },
      ],
    },
    {
      title: "Spending on purpose",
      lessons: [
        { slug: "fixed-vs-variable-expenses", title: "Fixed vs. Variable Expenses" },
        { slug: "tracking-your-spending", title: "Tracking Your Spending" },
        { slug: "building-your-first-budget", title: "Building Your First Budget" },
        { slug: "opportunity-cost-what-are-you-giving-up", title: "Opportunity Cost: What Are You Giving Up?" },
        { slug: "smart-spending-decisions", title: "Smart Spending Decisions" },
      ],
    },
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
