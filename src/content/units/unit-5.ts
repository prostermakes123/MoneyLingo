import type { Unit } from "../schema";

export const unit5: Unit = {
  slug: "taxes-insurance",
  title: "Taxes, Paychecks & Insurance",
  summary: "Read your first pay stub and know what every line means.",
  color: "#FFC233",
  icon: "receipt",
  sections: [
    {
      title: "How taxes work",
      lessons: [
        { slug: "what-are-taxes", title: "What Are Taxes?" },
        { slug: "why-do-governments-collect-taxes", title: "Why Do Governments Collect Taxes?" },
        { slug: "federal-vs-state-taxes", title: "Federal vs. State Taxes" },
        { slug: "what-is-income-tax", title: "What Is Income Tax?" },
        { slug: "understanding-tax-brackets", title: "Understanding Tax Brackets" },
      ],
    },
    {
      title: "Reading a paycheck",
      lessons: [
        { slug: "what-is-a-w-2-form", title: "What Is a W-2 Form?" },
        { slug: "what-is-a-w-4-form", title: "What Is a W-4 Form?" },
        { slug: "understanding-your-pay-stub", title: "Understanding Your Pay Stub" },
        { slug: "what-is-payroll-tax", title: "What Is Payroll Tax?" },
        { slug: "what-is-a-tax-refund", title: "What Is a Tax Refund?" },
      ],
    },
    {
      title: "Filing and why insurance exists",
      lessons: [
        { slug: "what-does-filing-taxes-mean", title: "What Does Filing Taxes Mean?" },
        { slug: "tax-deductions-explained", title: "Tax Deductions Explained" },
        { slug: "tax-credits-explained", title: "Tax Credits Explained" },
        { slug: "what-is-insurance", title: "What Is Insurance?" },
        { slug: "why-do-people-need-insurance", title: "Why Do People Need Insurance?" },
      ],
    },
    {
      title: "Coverage and your first paycheck",
      lessons: [
        { slug: "health-insurance-basics", title: "Health Insurance Basics" },
        { slug: "auto-insurance-basics", title: "Auto Insurance Basics" },
        { slug: "homeowners-and-renters-insurance", title: "Homeowners and Renters Insurance" },
        { slug: "premiums-deductibles-and-copays", title: "Premiums, Deductibles, and Copays" },
        { slug: "the-first-paycheck-challenge", title: "The First Paycheck Challenge" },
      ],
    },
  ],
};
