import type { Section } from "../schema";

export const section3: Section = {
  title: "Funds and spreading risk",
  lessons: [
    {
      slug: "what-is-a-mutual-fund",
      title: "What Is a Mutual Fund?",
      content: {
        minutes: 4,
        objectives: ["Explain how a mutual fund pools money", "Explain how fees eat into growth"],
        explanation: [
          "A mutual fund collects money from many investors and uses it to buy a mix of stocks, bonds or both. You buy shares of the fund, so even a small amount gives you a slice of everything it owns.",
          "Some funds are actively managed: a professional picks the investments and tries to beat the market. Others just follow an index. You buy and sell fund shares at a price that's set once a day, after the market closes.",
          "Every fund has costs. The expense ratio is the share of your money it takes each year. A 1% fee is $10 a year for every $1,000. That sounds small, but over decades it adds up, because money you pay in fees can't grow. Compare the fees before you buy.",
        ],
        vocabulary: [
          { term: "Mutual fund", meaning: "A pool of many people's money that buys a mix of investments." },
          { term: "Expense ratio", meaning: "The yearly fee for a fund, as a percent of your money." },
          { term: "Actively managed", meaning: "Run by people who choose the investments." },
        ],
        example: {
          title: "The 0.9% that cost $12,600",
          body: "Two made-up funds each earn 6% a year before fees. Uma puts $10,000 in one that charges 0.1%, and Ty puts $10,000 in one that charges 1%. After 30 years, Uma has about $55,800 and Ty has about $43,200. They took the same risk. The fee made the difference.",
        },
        activity: {
          kind: "sort",
          prompt: "Fund fact or fiction?",
          buckets: ["Fact", "Fiction"],
          items: [
            { text: "You can own small pieces of many companies at once", bucket: 0, why: "That's the main appeal." },
            { text: "A professional manager can't lose money", bucket: 1, why: "Managed funds fall too, and many do worse than the market." },
            { text: "The price is set once a day", bucket: 0, why: "Mutual funds trade after the market closes." },
            { text: "Funds are free to own", bucket: 1, why: "They charge an expense ratio, even if you never see a bill." },
          ],
        },
        questions: [
          {
            id: "mutual-fund-1",
            prompt: "What do you own when you buy a mutual fund share?",
            choices: [
              { text: "One whole company of your own", why: "A fund holds many investments." },
              { text: "A slice of the whole mix", why: "That could be hundreds of stocks or bonds." },
              { text: "A savings account", why: "Funds can lose value and aren't FDIC-insured." },
            ],
            answer: 1,
          },
          {
            id: "mutual-fund-2",
            prompt: "A fund has a 0.5% expense ratio. You have $4,000 in it. About how much is that a year?",
            choices: [
              { text: "$20", why: "$4,000 × 0.005 = $20." },
              { text: "$200", why: "That would be 5%." },
              { text: "$2", why: "Check the decimal. 0.5% of $1,000 is $5." },
            ],
            answer: 0,
          },
          {
            id: "mutual-fund-3",
            prompt: "Two funds hold the same stocks. One charges 0.05%, and the other charges 1.2%. Which will likely leave you with more?",
            choices: [
              { text: "The 1.2% one, because you get what you pay for", why: "They hold the same stocks, so you'd only be paying more." },
              { text: "They'll be the same", why: "The fee comes out of your return." },
              { text: "The 0.05% one", why: "More of your money stays invested." },
            ],
            answer: 2,
          },
          {
            id: "mutual-fund-4",
            prompt: "What does an active fund manager try to do?",
            choices: [
              { text: "Match the market exactly", why: "That's what an index fund does." },
              { text: "Beat the market", why: "Many don't manage it, especially after fees." },
              { text: "Guarantee a profit", why: "Nobody can." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-an-etf",
      title: "What Is an ETF?",
      content: {
        minutes: 4,
        objectives: ["Explain how an ETF works", "Compare an ETF with a mutual fund"],
        explanation: [
          "ETF stands for exchange-traded fund. Like a mutual fund, it holds a mix of investments. Unlike a mutual fund, it trades on an exchange all day, the way a stock does.",
          "Many ETFs follow an index and charge low fees. You can often start with the price of one share, or less if your brokerage sells fractional shares. Some mutual funds ask for a minimum, such as $1,000.",
          "Not every ETF is broad or safe. Some hold only one industry or one country, and some use borrowing to multiply each day's gains and losses. Read what's inside before you buy. And trading all day isn't a benefit if it tempts you to keep buying and selling.",
        ],
        vocabulary: [
          { term: "ETF", meaning: "Exchange-traded fund: a fund that trades like a stock." },
          { term: "Holdings", meaning: "The investments inside a fund." },
          { term: "Broad fund", meaning: "A fund that owns many companies across many industries." },
        ],
        example: {
          title: "Two ETFs, very different",
          body: "Jada compares two made-up ETFs. One holds 3,000 companies across every industry and charges 0.04%. The other holds 25 robotics companies and charges 0.7%. Both are called ETFs, but the second depends on a single industry and costs over 17 times as much. She reads the holdings before she decides.",
        },
        activity: {
          kind: "sort",
          prompt: "ETF or mutual fund?",
          buckets: ["ETF", "Mutual fund"],
          items: [
            { text: "Its price changes all day while the market is open", bucket: 0, why: "It trades on an exchange, like a stock." },
            { text: "Everyone who orders today gets the same end-of-day price", bucket: 1, why: "Mutual funds are priced once a day." },
            { text: "You can place a limit order for it", bucket: 0, why: "It trades like a stock, so you can set your price." },
            { text: "It may ask for a $1,000 minimum to start", bucket: 1, why: "Some mutual funds do." },
          ],
        },
        questions: [
          {
            id: "etf-1",
            prompt: "What's the main difference between an ETF and a mutual fund?",
            choices: [
              { text: "An ETF trades all day on an exchange", why: "Mutual funds trade once a day, at the closing price." },
              { text: "An ETF can't lose money", why: "It falls when its holdings fall." },
              { text: "Only a mutual fund holds more than one investment", why: "Both hold a mix." },
            ],
            answer: 0,
          },
          {
            id: "etf-2",
            prompt: "An ETF is called \"Future Tech Leaders.\" What should you check?",
            choices: [
              { text: "If the name sounds exciting to you", why: "Names are marketing." },
              { text: "Its holdings and its fee", why: "Those tell you what you're really buying." },
              { text: "If it's the newest one", why: "New doesn't mean better." },
            ],
            answer: 1,
          },
          {
            id: "etf-3",
            prompt: "Which ETF spreads your money the most?",
            choices: [
              { text: "One that holds 20 airlines", why: "One industry problem could hurt them all." },
              { text: "One that holds every large bank in a single country", why: "That's one industry in one place." },
              { text: "One that holds 3,000 varied companies", why: "No single company or industry can sink it." },
            ],
            answer: 2,
          },
          {
            id: "etf-4",
            prompt: "Why might trading an ETF many times a day be a bad idea?",
            choices: [
              { text: "It's against the law", why: "It's legal, though there can be rules about it." },
              { text: "Costs and bad timing add up", why: "Most people do better by holding." },
              { text: "ETFs can only be sold once a year", why: "You can sell on any trading day." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-an-index-fund",
      title: "What Is an Index Fund?",
      content: {
        minutes: 4,
        objectives: ["Explain how an index fund works", "Explain why its costs are usually low"],
        explanation: [
          "An index fund doesn't try to beat the market. It copies an index by holding the same investments. If the index has 500 companies, the fund owns those companies in about the same proportions. It can be a mutual fund or an ETF.",
          "Because nobody is paid to pick stocks, fees are usually very low. And over long periods, most actively managed funds have done worse than the index they're compared with, mainly because of costs.",
          "You'll never beat the index this way, and you'll fall when it falls. An index fund also isn't automatically well spread out: one that tracks only small oil companies is still narrow. Check which index it follows.",
        ],
        vocabulary: [
          { term: "Index fund", meaning: "A fund that copies an index." },
          { term: "Passive investing", meaning: "Following the market instead of trying to beat it." },
          { term: "Benchmark", meaning: "The index a fund is compared with." },
        ],
        example: {
          title: "Pick or copy?",
          body: "Mr. Kim's class pretends to invest $1,000. Half the class picks stocks, and half uses an index fund. After a year, a few pickers beat the fund and most don't. The next year, different students are on top. It's hard to win every year, and harder still to know in advance who will.",
        },
        activity: {
          kind: "sort",
          prompt: "Index fund or active fund?",
          buckets: ["Index fund", "Active fund"],
          items: [
            { text: "It holds whatever is in the index", bucket: 0, why: "Copying is the whole plan." },
            { text: "A manager sells a stock because of a hunch", bucket: 1, why: "Active funds rely on people's choices." },
            { text: "It often has a very low fee", bucket: 0, why: "There's no team of stock pickers to pay." },
            { text: "It tries to do better than its benchmark", bucket: 1, why: "Beating the market is the goal." },
          ],
        },
        questions: [
          {
            id: "index-fund-1",
            prompt: "What does an S&P 500 index fund try to do?",
            choices: [
              { text: "Beat the S&P 500", why: "That's an active fund's goal." },
              { text: "Match the S&P 500", why: "Before its small fee, it should move almost exactly with the index." },
              { text: "Avoid all losses", why: "It falls when the index falls." },
            ],
            answer: 1,
          },
          {
            id: "index-fund-2",
            prompt: "Why are index funds usually cheap?",
            choices: [
              { text: "They only buy cheap stocks", why: "They buy whatever is in the index." },
              { text: "The government pays their costs", why: "It doesn't." },
              { text: "Nobody has to pick stocks", why: "Copying a list costs less." },
            ],
            answer: 2,
          },
          {
            id: "index-fund-3",
            prompt: "The index falls 15% this year. What will its index fund do?",
            choices: [
              { text: "Fall by about 15%", why: "It copies the index on the way down too." },
              { text: "Rise, because it's a safe choice", why: "It's spread out, but it still carries market risk." },
              { text: "Stay the same", why: "It moves with the index." },
            ],
            answer: 0,
          },
          {
            id: "index-fund-4",
            prompt: "A fund's name says \"index.\" What should you still check?",
            choices: [
              { text: "Nothing, since all index funds are basically the same", why: "They can follow very different indexes." },
              { text: "Its fee and which index it copies", why: "One index can be broad and another very narrow." },
              { text: "How long its name is", why: "That won't tell you anything." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-diversification",
      title: "What Is Diversification?",
      content: {
        minutes: 4,
        objectives: ["Explain how spreading money out lowers risk", "Tell a diversified mix from one that only looks diversified"],
        explanation: [
          "Diversification means not putting all your eggs in one basket. If you own one company and it fails, you could lose everything. If you own 500 and one fails, you'd hardly notice.",
          "It's not only about the number of investments. Ten airline stocks can all fall on the same bad news. Real diversification spreads money across companies, industries, countries and types of investments.",
          "Diversification lowers the risk of one company or industry hurting you badly. It can't remove the risk that the whole market falls. It also means you'll never put everything into the one stock that does best. That's the trade-off for not putting everything into the worst.",
        ],
        vocabulary: [
          { term: "Diversification", meaning: "Spreading money across many different investments." },
          { term: "Company risk", meaning: "The chance that something goes wrong at one company." },
          { term: "Market risk", meaning: "The chance that nearly everything falls together." },
        ],
        example: {
          title: "One stock or many",
          body: "A made-up company, SnapSoda, goes bankrupt. Kai had $1,000 in it and lost everything. Lena had $1,000 in a fund that owns 500 companies, with 0.2% in SnapSoda. She lost $2 from it.",
        },
        activity: {
          kind: "sort",
          prompt: "Well spread out or not?",
          buckets: ["Spread out", "Not spread out"],
          items: [
            { text: "A fund that holds thousands of companies around the world", bucket: 0, why: "No single company or country decides your result." },
            { text: "Five different video game companies", bucket: 1, why: "One bad year for games could hurt all five." },
            { text: "All your savings in the company you work for", bucket: 1, why: "If it fails, you could lose your job and your savings together." },
            { text: "A mix of broad stock and bond funds", bucket: 0, why: "It covers many companies and two types of investments." },
          ],
        },
        simulator: "portfolio",
        questions: [
          {
            id: "diversification-1",
            prompt: "What does diversification protect you from?",
            choices: [
              { text: "Every kind of loss", why: "The whole market can still fall." },
              { text: "Paying fees", why: "Funds still charge them." },
              { text: "One company ruining your savings", why: "Each one is only a small part." },
            ],
            answer: 2,
          },
          {
            id: "diversification-2",
            prompt: "You own eight bank stocks. Why isn't that very diversified?",
            choices: [
              { text: "The same news could hurt all eight", why: "They're all in one industry." },
              { text: "Eight is too many to own", why: "The number isn't the problem." },
              { text: "Banks can't be in a portfolio", why: "They can, along with other things." },
            ],
            answer: 0,
          },
          {
            id: "diversification-3",
            prompt: "You have $2,000 in a fund that holds one stock at 1%. That company goes to zero. How much do you lose from it?",
            choices: [
              { text: "$2,000", why: "Only 1% of your money was in it." },
              { text: "$200", why: "That would be 10%." },
              { text: "$20", why: "$2,000 × 0.01 = $20." },
            ],
            answer: 2,
          },
          {
            id: "diversification-4",
            prompt: "What's the trade-off of spreading your money out?",
            choices: [
              { text: "Your money is locked up for at least ten years", why: "You can usually sell when you want." },
              { text: "You miss the best stock's full gain", why: "You also avoid the full loss of the worst." },
              { text: "It's only allowed for adults", why: "The idea works at any age." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "understanding-investment-risk",
      title: "Understanding Investment Risk",
      content: {
        minutes: 4,
        objectives: ["Name different kinds of investment risk", "Think about how much risk fits a person"],
        explanation: [
          "Risk is the chance that things turn out worse than you expect. With investing, that usually means losing money. But it can also mean not having it when you need it, or not keeping up with rising prices.",
          "How much risk fits you depends on two things. Risk capacity is how much loss you can afford, based on your time, income and savings. Risk tolerance is how much you can stand without panicking. Selling everything after a drop turns a loss on paper into a real one.",
          "Some protection exists, but not against losses. If a brokerage fails, SIPC can cover missing investments and cash up to $500,000, including up to $250,000 in cash. It doesn't cover a drop in value. And no real investment is both risk-free and high-return. That promise is a sign of fraud.",
        ],
        vocabulary: [
          { term: "Risk tolerance", meaning: "How much loss you can handle emotionally." },
          { term: "Risk capacity", meaning: "How much loss you can afford." },
          { term: "SIPC", meaning: "A group that helps protect customers if a brokerage fails. It doesn't cover market losses." },
        ],
        example: {
          title: "Same drop, different lives",
          body: "The market falls 25%. Dana is 25, has an emergency fund and won't need the money for 35 years. She keeps investing. Mr. Lee is 64 and planned to use the money next year. For him the same drop is serious, because he has little time to recover. The risk was the same, but their capacity wasn't.",
        },
        activity: {
          kind: "sort",
          prompt: "Which kind of risk?",
          buckets: ["Losing value", "Prices rising", "Needing cash too soon"],
          items: [
            { text: "A stock drops 40% after bad news", bucket: 0, why: "The investment itself is worth less." },
            { text: "Cash in a drawer buys less each year", bucket: 1, why: "Inflation shrinks what it can buy." },
            { text: "You have to sell in a bad month to pay rent", bucket: 2, why: "You had no time to wait for a recovery." },
            { text: "A company you own shares in goes bankrupt", bucket: 0, why: "Your shares could be worth nothing." },
          ],
        },
        questions: [
          {
            id: "invest-risk-1",
            prompt: "Your brokerage is an SIPC member. Your stocks fall 30%. What does SIPC cover?",
            choices: [
              { text: "The whole 30%", why: "It isn't insurance against falling prices." },
              { text: "Nothing, since it's a market loss", why: "SIPC helps if the brokerage fails and assets are missing." },
              { text: "Half of it", why: "Market losses aren't covered at all." },
            ],
            answer: 1,
          },
          {
            id: "invest-risk-2",
            prompt: "Who has the greatest capacity for risk?",
            choices: [
              { text: "A 22-year-old with an emergency fund, saving for retirement", why: "There are decades to recover from a drop." },
              { text: "A 17-year-old who needs tuition money in six months", why: "There's no time to recover." },
              { text: "Someone with no savings and rent due Friday", why: "Any loss would hurt right away." },
            ],
            answer: 0,
          },
          {
            id: "invest-risk-3",
            prompt: "Someone offers \"20% a year, guaranteed, zero risk.\" What is it most likely?",
            choices: [
              { text: "A great deal for beginners", why: "Beginners are often the target." },
              { text: "A normal savings account", why: "Real accounts don't pay anything like that." },
              { text: "A scam", why: "High returns always come with risk." },
            ],
            answer: 2,
          },
          {
            id: "invest-risk-4",
            prompt: "You panic and sell after a 20% drop, and then prices recover. What went wrong?",
            choices: [
              { text: "You had spread your money across too many things", why: "Spreading money out helps in a drop." },
              { text: "The risk was more than you could take", why: "A calmer mix might have helped you hold on." },
              { text: "You should have bought lottery tickets", why: "Those lose money on average." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u4c3-1",
      prompt: "What do mutual funds, ETFs and index funds have in common?",
      choices: [
        { text: "They can't lose money", why: "They all can." },
        { text: "They're all insured by the FDIC", why: "Investments aren't covered." },
        { text: "They hold many investments at once", why: "One purchase gives you a slice of the mix." },
      ],
      answer: 2,
    },
    {
      id: "u4c3-2",
      prompt: "You have $5,000 in a fund with a 1% expense ratio. About how much is that a year?",
      choices: [
        { text: "$5", why: "That's 0.1%." },
        { text: "$50", why: "$5,000 × 0.01 = $50." },
        { text: "$500", why: "That's 10%." },
      ],
      answer: 1,
    },
    {
      id: "u4c3-3",
      prompt: "Which one trades all day at changing prices?",
      choices: [
        { text: "An ETF", why: "It trades on an exchange, like a stock." },
        { text: "A mutual fund", why: "It's priced once, after the market closes." },
        { text: "A savings account", why: "It isn't traded at all." },
      ],
      answer: 0,
    },
    {
      id: "u4c3-4",
      prompt: "What is an index fund's goal?",
      choices: [
        { text: "To beat every other fund", why: "It doesn't try to beat anyone." },
        { text: "To match its index", why: "It holds what the index holds." },
        { text: "To pick next year's winners", why: "That's active investing." },
      ],
      answer: 1,
    },
    {
      id: "u4c3-5",
      prompt: "Two funds follow the same index. How should you choose?",
      choices: [
        { text: "Pick the one with the best name", why: "Names are marketing." },
        { text: "Pick the higher fee, since it must be better", why: "They hold the same things." },
        { text: "Pick the lower fee", why: "You keep more of the same return." },
      ],
      answer: 2,
    },
    {
      id: "u4c3-6",
      prompt: "Which mix is the most diversified?",
      choices: [
        { text: "A fund of 3,000 global companies", why: "It's spread by company, industry and place." },
        { text: "Twelve oil companies from twelve states", why: "They'd all feel a drop in oil prices." },
        { text: "One very large company", why: "Large companies can fail too." },
      ],
      answer: 0,
    },
    {
      id: "u4c3-7",
      prompt: "What can't diversification do?",
      choices: [
        { text: "Lower the harm from one company failing", why: "That's exactly what it does." },
        { text: "Spread money across industries", why: "It does that too." },
        { text: "Stop losses when the whole market falls", why: "That's market risk, and it stays." },
      ],
      answer: 2,
    },
    {
      id: "u4c3-8",
      prompt: "What does SIPC protect you from?",
      choices: [
        { text: "A falling stock price", why: "It doesn't cover market losses." },
        { text: "Missing assets when a brokerage fails", why: "Coverage goes up to $500,000, including $250,000 for cash." },
        { text: "A bad tip from a friend", why: "Nothing covers that." },
      ],
      answer: 1,
    },
    {
      id: "u4c3-9",
      prompt: "What's the difference between risk capacity and risk tolerance?",
      choices: [
        { text: "One is what you can afford to lose, the other what you can stand", why: "You need to think about both." },
        { text: "They're two names for the same thing, and banks use whichever they like", why: "Someone can afford a loss and still panic." },
        { text: "Capacity is only for companies", why: "It applies to people too." },
      ],
      answer: 0,
    },
    {
      id: "u4c3-10",
      prompt: "A fund holds 40 companies, all in one industry. What's the main concern?",
      choices: [
        { text: "40 is too few to be legal", why: "It's allowed." },
        { text: "It will charge you 40 fees", why: "You pay one expense ratio." },
        { text: "One industry's bad news could hit them all", why: "It has many companies, but it isn't well spread." },
      ],
      answer: 2,
    },
  ],
};
