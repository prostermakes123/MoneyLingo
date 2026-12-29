import type { Question } from "./schema";

/** The no-sign-up questions on the landing page. */
export const sampleQuestions: Question[] = [
  {
    id: "sample-net-pay",
    prompt: "Maya's paycheck says gross pay $400 and net pay $338. How much lands in her bank account?",
    choices: [
      { text: "$400", why: "That's gross pay: what Maya earned before anything was taken out." },
      { text: "$338", why: "Net pay is what's left after taxes and other deductions, so it's what Maya can actually spend." },
      { text: "$62", why: "That's the difference between the two, which went to taxes and other deductions." },
      { text: "$738", why: "Net pay is already part of gross pay, so the two never get added together." },
    ],
    answer: 1,
  },
  {
    id: "sample-opportunity-cost",
    prompt: "Dev has $60. He buys a game instead of a concert ticket. What was his opportunity cost?",
    choices: [
      { text: "The sales tax on the game", why: "Tax is part of the price. Opportunity cost is about what you didn't choose." },
      { text: "Nothing, because he likes the game", why: "Even a good choice has an opportunity cost. Dev still gave something up." },
      { text: "Going to the concert", why: "Opportunity cost is the next best thing you give up when you choose. For Dev, that's the concert." },
    ],
    answer: 2,
  },
  {
    id: "sample-variable-expense",
    prompt: "Which of these is a variable expense?",
    choices: [
      { text: "Groceries", why: "The total changes from month to month, and you have some control over it. That makes it variable." },
      { text: "A $15 monthly phone plan", why: "The bill is the same every month, so it's a fixed expense." },
      { text: "Rent on a one-year lease", why: "A lease sets the rent for the whole year, so it's a fixed expense." },
    ],
    answer: 0,
  },
];
