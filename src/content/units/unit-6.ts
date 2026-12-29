import type { Unit } from "../schema";

export const unit6: Unit = {
  slug: "real-world",
  title: "Real-World Financial Life",
  summary: "Plan for college, work, rent, cars and whatever comes after graduation.",
  color: "#B49BFF",
  icon: "compass",
  sections: [
    {
      title: "Paying for college",
      lessons: [
        { slug: "planning-for-life-after-high-school", title: "Planning for Life After High School" },
        { slug: "understanding-college-costs", title: "Understanding College Costs" },
        { slug: "scholarships-and-grants", title: "Scholarships and Grants" },
        { slug: "student-financial-aid-basics", title: "Student Financial Aid Basics" },
        { slug: "understanding-student-loan-costs", title: "Understanding Student Loan Costs" },
      ],
    },
    {
      title: "Careers and net worth",
      lessons: [
        { slug: "choosing-between-college-and-career-paths", title: "Choosing Between College and Career Paths" },
        { slug: "understanding-salary-vs-hourly-pay", title: "Understanding Salary vs. Hourly Pay" },
        { slug: "comparing-job-benefits", title: "Comparing Job Benefits" },
        { slug: "what-is-net-worth", title: "What Is Net Worth?" },
        { slug: "assets-vs-liabilities", title: "Assets vs. Liabilities" },
      ],
    },
    {
      title: "Homes, cars and shopping",
      lessons: [
        { slug: "renting-vs-buying-a-home", title: "Renting vs. Buying a Home" },
        { slug: "understanding-rent-and-utilities", title: "Understanding Rent and Utilities" },
        { slug: "buying-a-car-the-full-cost", title: "Buying a Car: The Full Cost" },
        { slug: "consumer-rights-and-smart-shopping", title: "Consumer Rights and Smart Shopping" },
        { slug: "recognizing-financial-scams", title: "Recognizing Financial Scams" },
      ],
    },
    {
      title: "Your own plan",
      lessons: [
        { slug: "protecting-your-financial-information", title: "Protecting Your Financial Information" },
        { slug: "introduction-to-entrepreneurship", title: "Introduction to Entrepreneurship" },
        { slug: "revenue-costs-and-profit", title: "Revenue, Costs, and Profit" },
        { slug: "building-a-personal-financial-plan", title: "Building a Personal Financial Plan" },
        { slug: "your-financial-future-capstone", title: "Your Financial Future Capstone" },
      ],
    },
  ],
};
