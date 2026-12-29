import type { Unit } from "../schema";

export const unit3: Unit = {
  slug: "credit-debt",
  title: "Credit & Debt",
  summary: "Understand what borrowing really costs before you sign anything.",
  color: "#FF8F6B",
  icon: "credit-card",
  sections: [
    {
      title: "Credit cards",
      lessons: [
        { slug: "what-is-credit", title: "What Is Credit?" },
        { slug: "debit-vs-credit", title: "Debit vs. Credit" },
        { slug: "what-is-a-credit-card", title: "What Is a Credit Card?" },
        { slug: "how-credit-cards-work", title: "How Credit Cards Work" },
        { slug: "understanding-credit-limits", title: "Understanding Credit Limits" },
      ],
    },
    {
      title: "Scores and reports",
      lessons: [
        { slug: "what-is-a-credit-score", title: "What Is a Credit Score?" },
        { slug: "the-main-factors-behind-credit-scores", title: "The Main Factors Behind Credit Scores" },
        { slug: "how-credit-history-works", title: "How Credit History Works" },
        { slug: "what-is-a-credit-report", title: "What Is a Credit Report?" },
        { slug: "how-to-read-a-credit-report", title: "How to Read a Credit Report" },
      ],
    },
    {
      title: "What debt costs",
      lessons: [
        { slug: "what-is-interest-on-debt", title: "What Is Interest on Debt?" },
        { slug: "understanding-apr", title: "Understanding APR" },
        { slug: "minimum-payments-explained", title: "Minimum Payments Explained" },
        { slug: "how-credit-card-debt-builds", title: "How Credit Card Debt Builds" },
        { slug: "good-debt-vs-bad-debt", title: "Good Debt vs. Bad Debt" },
      ],
    },
    {
      title: "Big loans and staying safe",
      lessons: [
        { slug: "student-loans-explained", title: "Student Loans Explained" },
        { slug: "auto-loans-explained", title: "Auto Loans Explained" },
        { slug: "mortgages-explained", title: "Mortgages Explained" },
        { slug: "identity-theft-and-credit-fraud", title: "Identity Theft and Credit Fraud" },
        { slug: "the-borrowing-decision-challenge", title: "The Borrowing Decision Challenge" },
      ],
    },
  ],
};
