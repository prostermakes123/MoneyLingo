import type { Unit } from "../schema";

export const unit4: Unit = {
  slug: "investing",
  title: "Investing & the Stock Market",
  summary: "Learn what stocks, bonds and funds are, and why risk matters.",
  color: "#6DB3FF",
  icon: "trending-up",
  sections: [
    {
      title: "Meet the market",
      lessons: [
        { slug: "what-is-investing", title: "What Is Investing?" },
        { slug: "saving-vs-investing", title: "Saving vs. Investing" },
        { slug: "what-is-the-stock-market", title: "What Is the Stock Market?" },
        { slug: "what-is-a-stock", title: "What Is a Stock?" },
        { slug: "why-do-companies-issue-stocks", title: "Why Do Companies Issue Stocks?" },
      ],
    },
    {
      title: "Stocks and bonds",
      lessons: [
        { slug: "what-makes-stock-prices-change", title: "What Makes Stock Prices Change?" },
        { slug: "what-is-a-stock-exchange", title: "What Is a Stock Exchange?" },
        { slug: "what-is-a-dividend", title: "What Is a Dividend?" },
        { slug: "what-is-a-bond", title: "What Is a Bond?" },
        { slug: "stocks-vs-bonds", title: "Stocks vs. Bonds" },
      ],
    },
    {
      title: "Funds and spreading risk",
      lessons: [
        { slug: "what-is-a-mutual-fund", title: "What Is a Mutual Fund?" },
        { slug: "what-is-an-etf", title: "What Is an ETF?" },
        { slug: "what-is-an-index-fund", title: "What Is an Index Fund?" },
        { slug: "what-is-diversification", title: "What Is Diversification?" },
        { slug: "understanding-investment-risk", title: "Understanding Investment Risk" },
      ],
    },
    {
      title: "The long game",
      lessons: [
        { slug: "risk-vs-potential-return", title: "Risk vs. Potential Return" },
        { slug: "what-is-market-volatility", title: "What Is Market Volatility?" },
        { slug: "bull-markets-vs-bear-markets", title: "Bull Markets vs. Bear Markets" },
        { slug: "understanding-long-term-investing", title: "Understanding Long-Term Investing" },
        { slug: "build-a-hypothetical-portfolio-challenge", title: "Build a Hypothetical Portfolio Challenge" },
      ],
    },
  ],
};
