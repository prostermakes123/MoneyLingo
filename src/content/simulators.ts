export const simulators = [
  {
    slug: "survive-the-month",
    title: "Survive the Month",
    intro: "A quick game: one paycheck, real-life surprises, and 30 days to get through.",
    color: "#FFC233",
    icon: "star",
    assumptions: [
      "Every price here is made up. Rent alone costs far more in many places.",
      "If checking runs out, the game uses savings and then a credit card. In real life a bill could bounce, with a fee.",
      "Ignored problems always get worse here. In real life you might get lucky, but it's a risky plan.",
    ],
  },
  {
    slug: "budget",
    title: "Budget simulator",
    intro: "Split a month's pay and see what your choices lead to.",
    color: "#43C900",
    icon: "wallet",
    assumptions: [
      "The income is made up, and it's what's left after taxes.",
      "The 50/30/20 split is a common starting point, not a rule. Rent alone can take more than half of a paycheck in some places.",
    ],
  },
  {
    slug: "compound-interest",
    title: "Compound interest simulator",
    intro: "See how time, deposits and interest grow your savings.",
    color: "#14B8A6",
    icon: "trending-up",
    assumptions: [
      "Interest is added every month, and each deposit goes in at the end of the month.",
      "The rate never changes here. Real rates move, and investments can lose money.",
      "Taxes, fees and rising prices are left out. They'd all shrink what the final balance can buy.",
    ],
  },
  {
    slug: "portfolio",
    title: "Portfolio simulator",
    intro: "Invest $10,000 of pretend money and live through ten made-up years.",
    color: "#FFC233",
    icon: "compass",
    assumptions: [
      "Every return is invented to show an idea. None of them come from real companies or predict anything.",
      "Your mix is reset to the percentages you chose at the start of each year.",
      "Spreading money out lowers risk but can't remove it. Taxes and fees are left out.",
    ],
  },
  {
    slug: "college-cost",
    title: "College cost simulator",
    intro: "Compare the full price of two colleges, and what you'd borrow for each.",
    color: "#FF8F6B",
    icon: "graduation-cap",
    assumptions: [
      "Results are estimates, not financial recommendations. A college's aid offer has the real numbers.",
      "Prices and aid stay the same every year. In real life both can change.",
      "Whatever aid and family money don't cover is borrowed. No interest builds up until payments start, though on many loans it does.",
      "Time to pay back is your choice here. For new federal loans the standard plan runs 10 to 25 years, depending on how much you owe.",
      "The starting rate of 6.52% is for federal undergraduate loans first paid out from July 2026 to June 2027.",
    ],
  },
] as const;
