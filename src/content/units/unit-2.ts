import type { Unit } from "../schema";

export const unit2: Unit = {
  slug: "saving-banking",
  title: "Saving & Banking",
  summary: "Pick the right account, read a statement, and see how interest builds.",
  color: "#2CC9B6",
  icon: "landmark",
  sections: [
    {
      title: "Accounts and banks",
      lessons: [
        { slug: "why-should-you-save-money", title: "Why Should You Save Money?" },
        { slug: "what-is-a-savings-account", title: "What Is a Savings Account?" },
        { slug: "what-is-a-checking-account", title: "What Is a Checking Account?" },
        { slug: "checking-vs-savings-accounts", title: "Checking vs. Savings Accounts" },
        { slug: "how-banks-make-money", title: "How Banks Make Money" },
      ],
    },
    {
      title: "Cards, ATMs and statements",
      lessons: [
        { slug: "what-is-a-debit-card", title: "What Is a Debit Card?" },
        { slug: "how-debit-card-transactions-work", title: "How Debit Card Transactions Work" },
        { slug: "understanding-bank-statements", title: "Understanding Bank Statements" },
        { slug: "what-is-an-atm", title: "What Is an ATM?" },
        { slug: "what-is-a-bank-routing-number", title: "What Is a Bank Routing Number?" },
      ],
    },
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
