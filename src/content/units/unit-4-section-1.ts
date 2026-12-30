import type { Section } from "../schema";

export const section1: Section = {
  title: "Meet the market",
  lessons: [
    {
      slug: "what-is-investing",
      title: "What Is Investing?",
      content: {
        minutes: 4,
        objectives: ["Explain how investing differs from spending and saving", "Name two ways investments can make money"],
        explanation: [
          "Investing means putting money into something you expect to be worth more later, or to pay you along the way. It might be part of a company, a loan to a government, or a building you rent out.",
          "Investments can pay you in two ways. The price can go up, so you sell for more than you paid. That's called a capital gain. Or the investment can pay you income while you own it, such as dividends or interest.",
          "There's no promise. Prices can fall, and you can lose some or all of your money. In return for that risk, investing has usually grown faster than saving over long periods. If you're under 18, an adult generally has to open and manage an account for you.",
        ],
        vocabulary: [
          { term: "Investment", meaning: "Something you buy hoping it will grow in value or pay you." },
          { term: "Capital gain", meaning: "The profit when you sell for more than you paid." },
          { term: "Return", meaning: "What you gain or lose on an investment, often shown as a percent." },
        ],
        example: {
          title: "Ada's two ways to earn",
          body: "Ada buys a small piece of a made-up company for $100. Over the year the company pays her $3. Then she sells her piece for $108. Her return is $8 + $3 = $11, or 11%. If the price had dropped to $90 instead, she'd have lost $7 in all.",
        },
        activity: {
          kind: "sort",
          prompt: "Investing or something else?",
          buckets: ["Investing", "Not investing"],
          items: [
            { text: "Buying part of a company to hold for years", bucket: 0, why: "You hope it grows or pays you." },
            { text: "Buying sneakers to wear every day", bucket: 1, why: "That's spending. They'll be worth less once you've worn them." },
            { text: "Lending money to a city by buying its bond", bucket: 0, why: "You expect to get it back with interest." },
            { text: "Betting on tonight's game", bucket: 1, why: "That's gambling. You're not buying anything that can grow." },
          ],
        },
        questions: [
          {
            id: "investing-1",
            prompt: "You buy an investment for $50 and sell it for $65. What's the capital gain?",
            choices: [
              { text: "$65", why: "That's the sale price." },
              { text: "$15", why: "$65 − $50 = $15." },
              { text: "$115", why: "Subtract what you paid. Don't add it." },
            ],
            answer: 1,
          },
          {
            id: "investing-2",
            prompt: "Which of these is true about investing?",
            choices: [
              { text: "You always make money if you wait a year", why: "Prices can be lower after a year, or after several." },
              { text: "It's only for rich people", why: "Many accounts let you start with a few dollars." },
              { text: "You can lose money", why: "That risk is the trade-off for a chance at higher growth." },
            ],
            answer: 2,
          },
          {
            id: "investing-3",
            prompt: "How is a dividend different from a capital gain?",
            choices: [
              { text: "You get it while you still own the investment", why: "A capital gain comes from selling at a higher price." },
              { text: "It's only paid when the price falls", why: "Companies choose when to pay one." },
              { text: "It's money you owe the company", why: "It's paid to you." },
            ],
            answer: 0,
          },
          {
            id: "investing-4",
            prompt: "You put in $200 and it's now worth $190. What's your return so far?",
            choices: [
              { text: "10%", why: "You're down $10, and $10 ÷ $200 is 5%." },
              { text: "5%", why: "Check the direction. It fell." },
              { text: "−5%", why: "−$10 ÷ $200 = −0.05." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "saving-vs-investing",
      title: "Saving vs. Investing",
      content: {
        minutes: 4,
        objectives: ["Match a goal with saving or investing", "Explain why time matters"],
        explanation: [
          "Saving keeps money safe and ready. In an insured account, your balance won't drop because of the market, but it grows slowly. Investing gives your money a chance to grow more, but its value goes up and down.",
          "Time is the main thing that decides. Money you'll need within about five years usually belongs in savings, because you may not have time to recover from a drop. Money you won't touch for many years can handle more ups and downs.",
          "Saving has a risk too: inflation. If prices rise 3% a year and your savings earn 1%, your money buys a little less each year. So most people do both. Build an emergency fund and pay off high-rate debt first, then invest for goals that are far away.",
        ],
        vocabulary: [
          { term: "Time horizon", meaning: "How long until you need the money." },
          { term: "Inflation risk", meaning: "The chance that prices grow faster than your money." },
        ],
        example: {
          title: "Rina's two goals",
          body: "Rina needs $1,500 for a class trip next year, and she's also thinking about retirement. She puts the trip money in savings, because a bad month in the market could ruin the plan. She invests $20 a month for retirement. With over 40 years to go, she can wait out the bad years.",
        },
        activity: {
          kind: "sort",
          prompt: "Save it or invest it?",
          buckets: ["Save", "Invest"],
          items: [
            { text: "Rent money for next month", bucket: 0, why: "You need every dollar soon, so keep it safe." },
            { text: "Money for retirement in 45 years", bucket: 1, why: "You have time to wait out the drops." },
            { text: "Your emergency fund", bucket: 0, why: "It has to be there on a bad day, even if the market is down." },
            { text: "Money you won't need for at least 15 years", bucket: 1, why: "That's enough time to take some risk for more growth." },
          ],
        },
        questions: [
          {
            id: "save-invest-1",
            prompt: "You need $3,000 for college in ten months. Where should it go?",
            choices: [
              { text: "A savings account", why: "It'll be there when the bill comes." },
              { text: "One company's stock", why: "It could drop right before you need it." },
              { text: "A mix of risky investments", why: "Ten months may not be enough to recover from a fall." },
            ],
            answer: 0,
          },
          {
            id: "save-invest-2",
            prompt: "Your savings earn 2%, and prices rise 3%. What happens to what your money can buy?",
            choices: [
              { text: "It grows a lot", why: "Prices are growing faster than your savings." },
              { text: "It shrinks a little", why: "You have more dollars, but each one buys less." },
              { text: "It stays the same", why: "That would take a rate of about 3%." },
            ],
            answer: 1,
          },
          {
            id: "save-invest-3",
            prompt: "Which should usually come first?",
            choices: [
              { text: "Investing in a friend's hot tip", why: "Tips aren't a plan." },
              { text: "Investing while you owe money at 25% interest", why: "Few investments could be expected to beat 25%." },
              { text: "A starter emergency fund", why: "Then a surprise won't force you to sell at a bad time." },
            ],
            answer: 2,
          },
          {
            id: "save-invest-4",
            prompt: "Why can a long time horizon handle more risk?",
            choices: [
              { text: "Old investments can't lose value", why: "They can, at any age." },
              { text: "There's more time to recover from drops", why: "A bad year matters less when you have 30 more." },
              { text: "The government covers losses after ten years", why: "Nobody covers market losses." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-the-stock-market",
      title: "What Is the Stock Market?",
      content: {
        minutes: 4,
        objectives: ["Explain what's bought and sold in the stock market", "Explain what a market index measures"],
        explanation: [
          "The stock market is where people buy and sell pieces of companies, called shares. It isn't one building. It's a network of exchanges and computers where buyers and sellers agree on prices all day long.",
          "Most of the time, you aren't buying from the company. You're buying from another investor who wants to sell. You place an order through a brokerage, which is a company that's allowed to trade for you.",
          "When the news says \"the market is up,\" it usually means an index went up. An index tracks a group of stocks. The S&P 500 follows about 500 large US companies. It gives a quick picture, but some stocks fall even on days when the index rises.",
        ],
        vocabulary: [
          { term: "Stock market", meaning: "The places and systems where shares are bought and sold." },
          { term: "Brokerage", meaning: "A company that buys and sells investments for you." },
          { term: "Index", meaning: "A number that tracks how a group of investments is doing." },
        ],
        example: {
          title: "An ordinary trade",
          body: "Sam wants to sell one share of a made-up company, Bright Bikes, for at least $40. Lily is willing to pay $40 for one. Their brokerages send the orders in, and a computer matches them in a moment. Sam gets the money and Lily gets the share. Bright Bikes wasn't part of the trade and receives nothing.",
        },
        activity: {
          kind: "sort",
          prompt: "Which one is it?",
          buckets: ["Brokerage", "Index", "Share"],
          items: [
            { text: "The company whose app you use to place an order", bucket: 0, why: "A brokerage trades for you." },
            { text: "A number that follows 500 large companies", bucket: 1, why: "An index shows how a group is doing." },
            { text: "One small piece of a company", bucket: 2, why: "That's what's bought and sold." },
            { text: "What the news means by \"the market rose 1% today\"", bucket: 1, why: "They're usually quoting an index." },
          ],
        },
        questions: [
          {
            id: "stock-market-1",
            prompt: "When you buy a share, who usually sells it to you?",
            choices: [
              { text: "The government", why: "It sets and enforces rules. It doesn't sell you the shares." },
              { text: "Another investor", why: "The company itself usually isn't part of the trade." },
              { text: "The news channel that reported on it", why: "They report prices, not sell shares." },
            ],
            answer: 1,
          },
          {
            id: "stock-market-2",
            prompt: "An index rises 1% today. What does that tell you?",
            choices: [
              { text: "Every stock went up 1%", why: "It's an overall picture. Many stocks may have fallen." },
              { text: "You should buy today", why: "One day's move doesn't tell you what comes next." },
              { text: "The group it tracks rose overall", why: "Some went up and some went down." },
            ],
            answer: 2,
          },
          {
            id: "stock-market-3",
            prompt: "What do you need to buy shares?",
            choices: [
              { text: "A brokerage account", why: "If you're under 18, an adult usually opens one for you." },
              { text: "A job at the company", why: "Anyone with an account can buy shares that are publicly traded." },
              { text: "A seat at the exchange", why: "Brokerages handle that." },
            ],
            answer: 0,
          },
          {
            id: "stock-market-4",
            prompt: "What sets the price of a share from moment to moment?",
            choices: [
              { text: "A government office", why: "No office sets stock prices." },
              { text: "The company's founder", why: "Founders don't set the market price." },
              { text: "What buyers will pay and sellers will accept", why: "When they agree, a trade happens, and that's the price." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "what-is-a-stock",
      title: "What Is a Stock?",
      content: {
        minutes: 4,
        objectives: ["Explain what owning a share means", "Work out what a holding is worth"],
        explanation: [
          "A stock is ownership in a company, divided into shares. If a company has 1,000 shares and you own 10, you own 1% of it. Real companies often have millions or billions of shares, so most investors own a tiny slice.",
          "Owners get certain rights. You may receive dividends, and you often get to vote on some big decisions. If the company does well, your shares may be worth more. If it fails, lenders get paid first, and shareholders often get nothing. The most you can lose on shares you bought with your own money is what you paid.",
          "A share's price alone doesn't tell you if a company is big or cheap. A $500 share isn't better than a $20 one. Many brokerages also sell fractional shares, so you can buy $5 of a $500 stock.",
        ],
        vocabulary: [
          { term: "Share", meaning: "One equal piece of ownership in a company." },
          { term: "Shareholder", meaning: "Someone who owns at least one share." },
          { term: "Fractional share", meaning: "Part of a share." },
        ],
        example: {
          title: "Maple's lemonade company",
          body: "Maple's company is worth $5,000 and has 100 shares, so each is worth $50. Theo owns 4 shares, worth $200, which is 4% of the company. The company grows and is now worth $6,000. Each share is worth $60, and Theo's 4 are worth $240.",
        },
        activity: {
          kind: "sort",
          prompt: "True or false about owning stock?",
          buckets: ["True", "False"],
          items: [
            { text: "You own a small part of the company", bucket: 0, why: "That's what a share is." },
            { text: "You're guaranteed your money back", bucket: 1, why: "Prices can fall, and companies can fail." },
            { text: "You may get to vote on some company decisions", bucket: 0, why: "Many shares come with votes." },
            { text: "A $300 share is always a better company than a $30 one", bucket: 1, why: "Price depends on how many shares there are, too." },
          ],
        },
        questions: [
          {
            id: "stock-1",
            prompt: "You own 5 shares worth $24 each. What are they worth in total?",
            choices: [
              { text: "$29", why: "Multiply the shares by the price." },
              { text: "$120", why: "5 × $24 = $120." },
              { text: "$24", why: "That's one share." },
            ],
            answer: 1,
          },
          {
            id: "stock-2",
            prompt: "A company has 2,000 shares. You own 20. How much of it do you own?",
            choices: [
              { text: "1%", why: "20 ÷ 2,000 = 0.01." },
              { text: "20%", why: "That would be 400 shares." },
              { text: "10%", why: "That would be 200 shares." },
            ],
            answer: 0,
          },
          {
            id: "stock-3",
            prompt: "A company goes out of business. What do shareholders usually get?",
            choices: [
              { text: "What they paid, from the government", why: "Nobody insures you against a company failing." },
              { text: "A new company", why: "That isn't how it works." },
              { text: "Little or nothing", why: "Lenders are paid first, and there's often nothing left." },
            ],
            answer: 2,
          },
          {
            id: "stock-4",
            prompt: "A share costs $400 and you have $20 to invest. What could you do?",
            choices: [
              { text: "Nothing until you have $400", why: "Many brokerages sell parts of a share." },
              { text: "Buy a fractional share", why: "$20 would buy one-twentieth of the share." },
              { text: "Ask the company for a discount", why: "Shares trade at the market price." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "why-do-companies-issue-stocks",
      title: "Why Do Companies Issue Stocks?",
      content: {
        minutes: 4,
        objectives: ["Explain why a company sells shares", "Compare selling shares with borrowing"],
        explanation: [
          "Growing costs money. A company might want to build a factory, hire people or develop a product. It can use its profits, borrow the money, or sell pieces of itself to investors.",
          "Selling shares to the public for the first time is called an IPO, or initial public offering. The company gets the money from those first sales. After that, investors trade the shares with each other, and the company doesn't get paid each time.",
          "Each choice has a trade-off. Money from shares never has to be repaid, but the founders own less, and public companies must share detailed financial reports. A loan lets the owners keep control, but payments are due even in a bad year.",
        ],
        vocabulary: [
          { term: "IPO", meaning: "Initial public offering: the first time a company sells shares to the public." },
          { term: "Private company", meaning: "A company whose shares aren't sold to the public." },
          { term: "Public company", meaning: "A company whose shares anyone can trade." },
        ],
        example: {
          title: "Nora needs a second bakery",
          body: "Nora owns all of her bakery and needs $100,000 for another one. She could borrow it and pay about $1,200 a month for ten years. Or she could sell 25% of the business to an investor for $100,000. There'd be no payments, but the investor would own a quarter of the profits from then on.",
        },
        activity: {
          kind: "sort",
          prompt: "Selling shares or borrowing?",
          buckets: ["Selling shares", "Borrowing"],
          items: [
            { text: "The founder ends up owning less of the company", bucket: 0, why: "New owners get a slice." },
            { text: "The company must make payments every month", bucket: 1, why: "Loans have to be repaid, even in bad times." },
            { text: "The money never has to be paid back", bucket: 0, why: "Investors share the risk instead." },
            { text: "The owners keep all of the company", bucket: 1, why: "Lenders don't become owners." },
          ],
        },
        questions: [
          {
            id: "issue-stock-1",
            prompt: "Why might a company sell shares?",
            choices: [
              { text: "To raise money to grow", why: "It gets cash without taking on a loan." },
              { text: "To avoid paying its workers", why: "Workers still have to be paid." },
              { text: "Because the law makes every company do it", why: "Many companies stay private." },
            ],
            answer: 0,
          },
          {
            id: "issue-stock-2",
            prompt: "In an IPO, who gets the money from the new shares that are sold?",
            choices: [
              { text: "The stock exchange", why: "It may charge fees, but the sale money goes elsewhere." },
              { text: "The company", why: "Later trades between investors don't pay the company." },
              { text: "The government", why: "It checks that rules are followed." },
            ],
            answer: 1,
          },
          {
            id: "issue-stock-3",
            prompt: "A founder owns 100% and sells 30% to investors. What changes?",
            choices: [
              { text: "Nothing, since it was the founder's idea", why: "Ownership isn't based on ideas." },
              { text: "The founder has to repay the 30%", why: "Shares aren't a loan." },
              { text: "The founder owns 70%", why: "Investors now share the profits and may have a vote." },
            ],
            answer: 2,
          },
          {
            id: "issue-stock-4",
            prompt: "What's one downside of becoming a public company?",
            choices: [
              { text: "It can never borrow again", why: "Public companies borrow all the time." },
              { text: "It has to share detailed financial reports", why: "Investors, and competitors, can read them." },
              { text: "Its products must be cheaper", why: "Prices are up to the company." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u4c1-1",
      prompt: "You buy a share for $30, receive $1 in dividends and sell for $34. What did you gain in total?",
      choices: [
        { text: "$4", why: "That's only the price change. Add the dividend." },
        { text: "$5", why: "$34 − $30 = $4, plus the $1 dividend." },
        { text: "$35", why: "That's all the money you received. Subtract the $30 you paid." },
      ],
      answer: 1,
    },
    {
      id: "u4c1-2",
      prompt: "Which goal fits investing better than saving?",
      choices: [
        { text: "A car repair next month", why: "You need the money soon, so keep it safe." },
        { text: "An emergency fund", why: "It has to be there on a bad day." },
        { text: "Retirement in 40 years", why: "There's time to recover from drops." },
      ],
      answer: 2,
    },
    {
      id: "u4c1-3",
      prompt: "What's the main trade-off between saving and investing?",
      choices: [
        { text: "Safety now, or a chance at more growth", why: "Savings stay steady. Investments can rise more or fall." },
        { text: "Paper money, or coins", why: "Both use the same dollars." },
        { text: "Fun, or no fun", why: "It's about risk and time." },
      ],
      answer: 0,
    },
    {
      id: "u4c1-4",
      prompt: "What does an index do?",
      choices: [
        { text: "It sets the price of each stock", why: "Buyers and sellers do that." },
        { text: "It insures you against losses", why: "Nothing does that." },
        { text: "It tracks how a group of investments is doing", why: "The S&P 500 follows about 500 large companies." },
      ],
      answer: 2,
    },
    {
      id: "u4c1-5",
      prompt: "You own 8 shares at $15 each. What are they worth?",
      choices: [
        { text: "$23", why: "Multiply. Don't add." },
        { text: "$120", why: "8 × $15 = $120." },
        { text: "$15", why: "That's one share." },
      ],
      answer: 1,
    },
    {
      id: "u4c1-6",
      prompt: "A company fails. In what order do people usually get paid?",
      choices: [
        { text: "Lenders first, then shareholders", why: "Shareholders often get nothing." },
        { text: "Shareholders first, then lenders", why: "Lenders have the first claim." },
        { text: "Everyone gets an equal share", why: "There's a set order." },
      ],
      answer: 0,
    },
    {
      id: "u4c1-7",
      prompt: "Lily buys a share from another investor. How much does the company get?",
      choices: [
        { text: "The full price", why: "Only when it sells new shares, as in an IPO." },
        { text: "Half the price", why: "It isn't part of the trade." },
        { text: "Nothing", why: "The money goes to the investor who sold." },
      ],
      answer: 2,
    },
    {
      id: "u4c1-8",
      prompt: "Why might an owner borrow instead of selling shares?",
      choices: [
        { text: "Loans never have to be repaid", why: "They do, with interest." },
        { text: "To keep full ownership", why: "Lenders get interest, not a slice of the company." },
        { text: "Lenders vote on company decisions", why: "That's shareholders." },
      ],
      answer: 1,
    },
    {
      id: "u4c1-9",
      prompt: "Your savings earn 4%, and prices rise 3%. What's happening to your buying power?",
      choices: [
        { text: "It's growing slightly", why: "Your money is growing a bit faster than prices." },
        { text: "It's shrinking fast", why: "That would happen if prices rose faster than your rate." },
        { text: "It's growing by 7%", why: "Subtract inflation. Don't add it." },
      ],
      answer: 0,
    },
    {
      id: "u4c1-10",
      prompt: "Share A costs $10, and share B costs $200. Which company is worth more?",
      choices: [
        { text: "B, because its share costs more", why: "The number of shares matters too." },
        { text: "A, because cheap shares always grow faster", why: "Price alone doesn't tell you that." },
        { text: "You can't tell from the share price", why: "You'd need to know how many shares each has." },
      ],
      answer: 2,
    },
  ],
};
