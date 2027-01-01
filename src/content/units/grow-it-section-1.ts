import type { Section } from "../schema";

export const section1: Section = {
  title: "Owners and lenders",
  lessons: [
    {
      slug: "saving-vs-investing",
      title: "Money for Soon, Money for Later",
      content: {
        minutes: 5,
        objectives: ["Decide if money should be saved or invested", "Name the two ways an investment pays you"],
        opening: {
          kind: "scenario",
          prompt: "You have $1,000. You'll need it for a car in eight months. A friend says, \"Invest it! My stocks are up 20%.\" What do you do?",
          choices: [
            { text: "Invest it", outcome: "It could be $1,200 by then. It could also be $700, with no time to recover." },
            { text: "Keep it in savings", outcome: "You'll earn a little and have all $1,000 when you find the car." },
            { text: "Invest half", outcome: "You risk less, but you may still come up short in eight months." },
          ],
        },
        explanation: [
          "Investing means putting money into something you expect to be worth more later, or to pay you along the way. The price can go up, so you sell for more than you paid. That's a capital gain. Or it can pay you income while you own it. There's no promise, and you can lose some or all of your money.",
          "Saving keeps money safe and ready, but it grows slowly, and rising prices can eat into it. Over long periods, investing has usually grown faster, with drops along the way.",
          "Time decides. Money you'll need within about five years usually belongs in savings. Money you won't touch for many years can wait out bad ones. Build a starter emergency fund and pay off high-rate debt first. If you're under 18, an adult generally has to open and manage an account for you.",
        ],
        vocabulary: [
          { term: "Investment", meaning: "Something you buy hoping it will grow in value or pay you." },
          { term: "Return", meaning: "What you gain or lose on an investment, often shown as a percent." },
          { term: "Capital gain", meaning: "The profit when you sell for more than you paid." },
          { term: "Time horizon", meaning: "How long until you need the money." },
        ],
        warmUp: {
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
        example: { title: "Rina's two goals", body: "Rina needs $1,500 for a class trip next year, and she's also thinking about retirement. She puts the trip money in savings, because a bad month in the market could ruin the plan. She invests $20 a month for retirement. With over 40 years to go, she can wait out the bad years." },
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
            id: "investing-4",
            prompt: "You put in $200 and it's now worth $190. What's your return so far?",
            choices: [
              { text: "10%", why: "You're down $10, and $10 ÷ $200 is 5%." },
              { text: "5%", why: "Check the direction. It fell." },
              { text: "−5%", why: "−$10 ÷ $200 = −0.05." },
            ],
            answer: 2,
          },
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
            id: "save-invest-3",
            prompt: "Which should usually come first?",
            choices: [
              { text: "Investing in a friend's hot tip", why: "Tips aren't a plan." },
              { text: "Investing while you owe money at 25% interest", why: "Few investments could be expected to beat 25%." },
              { text: "A starter emergency fund", why: "Then a surprise won't force you to sell at a bad time." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "what-is-a-stock",
      title: "Own a Slice of a Company",
      content: {
        minutes: 6,
        objectives: ["Work out what your shares are worth", "Explain dividends and why companies sell shares"],
        opening: {
          kind: "scenario",
          prompt: "Your favorite taco shop offers you 1% of the business for $500. What are you really buying?",
          choices: [
            { text: "Free tacos", outcome: "Sadly, no. Owners get a share of the profit, not the food." },
            { text: "1% of whatever it earns or becomes worth", outcome: "Yes. If it grows, so does your slice. If it closes, your $500 may be gone." },
            { text: "A loan they'll pay back", outcome: "Owners don't get paid back. That would be a bond or a loan." },
          ],
        },
        explanation: [
          "A stock is ownership in a company, divided into shares. If a company has 1,000 shares and you own 10, you own 1% of it. If it does well, your shares may be worth more. If it fails, lenders get paid first and owners often get nothing. The most you can lose on shares you paid for in full is what you paid.",
          "Companies sell shares to raise money to grow. The first public sale is called an IPO. That money never has to be repaid, but the founders own less, and the company has to publish detailed reports.",
          "Some companies pay part of their profit to owners. That's a dividend, and it can be cut at any time. Dividend yield is the yearly dividend divided by the price: $2 on a $50 stock is 4%. A share's price alone doesn't tell you if a company is big or cheap, and with fractional shares you can own $5 of a $500 stock.",
        ],
        vocabulary: [
          { term: "Share", meaning: "One equal piece of ownership in a company." },
          { term: "IPO", meaning: "Initial public offering: the first time a company sells shares to the public." },
          { term: "Dividend", meaning: "Part of a company's profit paid to shareholders." },
          { term: "Fractional share", meaning: "Part of a share." },
        ],
        warmUp: {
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
        example: { title: "Maple's lemonade company", body: "Maple's company is worth $5,000 and has 100 shares, so each is worth $50. Theo owns 4 shares, worth $200, which is 4% of the company. The company grows and is now worth $6,000. Each share is worth $60, and Theo's 4 are worth $240." },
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
            id: "dividend-1",
            prompt: "You own 30 shares, and the dividend is $0.40 a share. How much do you get?",
            choices: [
              { text: "$0.40", why: "That's for one share." },
              { text: "$30.40", why: "Multiply. Don't add." },
              { text: "$12", why: "30 × $0.40 = $12." },
            ],
            answer: 2,
          },
          {
            id: "dividend-2",
            prompt: "A stock costs $80 and pays $2 a year. What's the yield?",
            choices: [
              { text: "2.5%", why: "$2 ÷ $80 = 0.025." },
              { text: "40%", why: "That divides the price by the dividend." },
              { text: "2%", why: "That's the dollar amount, not the share of the price." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "what-is-a-stock-exchange",
      title: "Where Shares Change Hands",
      content: {
        minutes: 5,
        objectives: ["Follow a trade from start to finish", "Choose a market or limit order"],
        opening: {
          kind: "scenario",
          prompt: "You want to buy one share. The price jumps around: $51, $53, $52. You don't want to pay more than $52. How do you order?",
          choices: [
            { text: "Buy right now at any price", outcome: "You'll get the share in a second, maybe at $53." },
            { text: "Set $52 as my limit", outcome: "You'll pay $52 or less, or you won't buy it at all." },
            { text: "Wait for it to calm down", outcome: "It never really does. Prices move all day." },
          ],
        },
        explanation: [
          "The stock market isn't one building. It's a network of exchanges and computers where buyers and sellers agree on prices. The two largest US exchanges are the New York Stock Exchange and Nasdaq. Most of the time you buy from another investor, not from the company.",
          "You place orders through a brokerage, a company that's allowed to trade for you. Each stock has a short code called a ticker symbol. The bid is the most a buyer will pay right now, and the ask is the least a seller will take. A market order trades right away at the best price. A limit order trades only at your price or better, so it may never happen.",
          "When the news says \"the market is up,\" it usually means an index went up. An index tracks a group of stocks. The S&P 500 follows about 500 large US companies. Some stocks fall even on days when it rises.",
        ],
        vocabulary: [
          { term: "Brokerage", meaning: "A company that buys and sells investments for you." },
          { term: "Index", meaning: "A number that tracks how a group of investments is doing." },
          { term: "Ticker symbol", meaning: "A short code for a stock." },
          { term: "Limit order", meaning: "An order that trades only at your price or better." },
        ],
        warmUp: {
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
        example: { title: "Owen sets a limit", body: "Owen wants a share of a made-up company that's trading around $52. He doesn't want to pay more than $50, so he places a limit order at $50. Two days later the price dips to $50, and his order goes through. If it had never dropped that far, he wouldn't have bought it." },
        activity: {
          kind: "sort",
          prompt: "Market order or limit order?",
          buckets: ["Market order", "Limit order"],
          items: [
            { text: "You want to buy right now at whatever the price is", bucket: 0, why: "It trades right away at the best price available." },
            { text: "You'll pay $30 at most", bucket: 1, why: "A limit sets the highest price you'll pay." },
            { text: "You'll sell only if you get at least $75", bucket: 1, why: "A limit works for selling too." },
            { text: "You care more about speed than the exact price", bucket: 0, why: "A market order puts speed first." },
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
            id: "exchange-1",
            prompt: "What does a stock exchange do?",
            choices: [
              { text: "Decides which stocks will go up", why: "Nobody can decide that." },
              { text: "Runs an organized market with rules", why: "It matches buyers and sellers and sets standards for companies." },
              { text: "Gives refunds when prices fall", why: "Losses are part of investing." },
            ],
            answer: 1,
          },
          {
            id: "exchange-2",
            prompt: "The bid is $19.95 and the ask is $20.00. What's the spread?",
            choices: [
              { text: "$0.05", why: "$20.00 − $19.95 = $0.05." },
              { text: "$39.95", why: "Subtract the two prices. Don't add them." },
              { text: "$20.00", why: "That's the ask." },
            ],
            answer: 0,
          },
          {
            id: "exchange-3",
            prompt: "You place a limit order to buy at $40. The stock never drops below $43. What happens?",
            choices: [
              { text: "You buy at $43", why: "Your limit won't let you pay more than $40." },
              { text: "You pay the $3 difference as a fee", why: "There's no such fee." },
              { text: "Your order doesn't go through", why: "That's the trade-off for controlling the price." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "what-makes-stock-prices-change",
      title: "Why the Price Moved Today",
      content: {
        minutes: 4,
        objectives: ["Explain how supply and demand move prices", "Name things that change what buyers will pay"],
        opening: {
          kind: "scenario",
          prompt: "A company announces its best year ever. You own the stock. What happens tomorrow?",
          choices: [
            { text: "It goes up", outcome: "Often. But if everyone expected an even better year, it can fall." },
            { text: "It goes down", outcome: "It can, if people hoped for more. Good news isn't always good enough." },
            { text: "Nobody knows", outcome: "Exactly. What matters is the news compared with what people expected." },
          ],
        },
        explanation: [
          "A stock's price moves when buyers and sellers change their minds. If more people want to buy than sell, the price rises until they balance. If more want to sell, it falls.",
          "Several things change those minds: a company's profits, a new product, a lawsuit, news about its industry, interest rates and the economy as a whole. What people expect matters most. A company can report a record profit and still see its price fall, because investors were hoping for even more.",
          "In the short run, moods and rumors move prices too. Nobody can predict the next day's price reliably, and anyone who promises to is guessing or selling something. Over many years, a company's price tends to follow how much it earns.",
        ],
        vocabulary: [
          { term: "Supply and demand", meaning: "How much is for sale, and how much people want to buy." },
          { term: "Earnings", meaning: "A company's profit." },
          { term: "Expectations", meaning: "What investors think will happen, which is already part of today's price." },
        ],
        example: { title: "Good news, lower price", body: "A made-up company, Glow Games, earns $2 a share, up from $1.50. The next day its stock drops 6%. Why? Most investors had expected $2.50, and the price already counted on it. The news was good, but not as good as people hoped." },
        activity: {
          kind: "sort",
          prompt: "Which way might it push the price?",
          buckets: ["Likely up", "Likely down"],
          items: [
            { text: "Profits come in far above what investors expected", bucket: 0, why: "A good surprise brings in buyers." },
            { text: "The company recalls its best-selling product", bucket: 1, why: "Investors expect lower profits." },
            { text: "A strong new competitor opens", bucket: 1, why: "It may take customers away." },
            { text: "A big store chain agrees to sell the company's product", bucket: 0, why: "More sales are expected." },
          ],
        },
        questions: [
          {
            id: "price-change-1",
            prompt: "Many more people want to buy a stock than sell it. What usually happens?",
            choices: [
              { text: "The price falls", why: "That happens when more people want to sell." },
              { text: "The price rises", why: "Buyers offer more to get the shares." },
              { text: "Trading stops forever", why: "The price moves until buyers and sellers match." },
            ],
            answer: 1,
          },
          {
            id: "price-change-2",
            prompt: "A company's profit doubles, and its stock falls. What could explain it?",
            choices: [
              { text: "Investors expected even more", why: "The old price already counted on a bigger jump." },
              { text: "Profits don't matter to investors", why: "They matter a lot, compared with what was expected." },
              { text: "The stock market was broken", why: "This happens often." },
            ],
            answer: 0,
          },
          {
            id: "price-change-3",
            prompt: "Someone online says a stock is \"guaranteed to double by Friday.\" What should you think?",
            choices: [
              { text: "Buy quickly before Friday", why: "Pressure to hurry is a warning sign." },
              { text: "Buy only a little, to be safe", why: "The claim itself is the problem." },
              { text: "Nobody can know that", why: "They may own the stock and want to sell it to you at a higher price." },
            ],
            answer: 2,
          },
          {
            id: "price-change-4",
            prompt: "Which news would affect nearly all stocks, not just one?",
            choices: [
              { text: "One company's chief executive retires", why: "That mostly affects one company." },
              { text: "A big change in interest rates", why: "It affects borrowing and spending everywhere." },
              { text: "One store has a leaky roof", why: "That's too small to matter to the market." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-a-bond",
      title: "Lend to a Company or a Government",
      content: {
        minutes: 5,
        objectives: ["Work out what a bond pays", "Compare owning with lending"],
        opening: {
          kind: "scenario",
          prompt: "Your town needs money for a new pool. You can lend it $1,000 and get $30 a year, then your $1,000 back in ten years. Do you?",
          choices: [
            { text: "Yes", outcome: "You get $300 over ten years, and maybe a place to swim. Your money is tied up, unless you sell the bond." },
            { text: "No, I'd rather own part of the pool", outcome: "Owning could pay more, or nothing. Lenders get set payments." },
            { text: "How likely is it that they pay me back?", outcome: "The best first question for any lender. Safer borrowers pay lower rates." },
          ],
        },
        explanation: [
          "A bond is a loan you make to a government or a company. They promise to pay you interest, and to return your money on a set date called maturity. A $1,000 bond at 4% for five years pays $40 a year, then gives your $1,000 back.",
          "US Treasury bonds are considered very safe. Shaky companies pay more, because there's a bigger chance they default. Bond prices also move the opposite way from interest rates. If new bonds pay 6%, nobody will pay full price for your 4% one. That matters if you sell before maturity.",
          "Stocks make you an owner, and bonds make you a lender. Stocks have usually returned more over long periods, with bigger drops. High-quality bonds are usually steadier. Many people own both, and how you split them is called your asset allocation.",
        ],
        vocabulary: [
          { term: "Bond", meaning: "A loan to a government or company that pays interest." },
          { term: "Maturity", meaning: "The date a bond's principal is paid back." },
          { term: "Default", meaning: "Failing to pay what's owed." },
          { term: "Asset allocation", meaning: "How you split your money among stocks, bonds and cash." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Is it describing a stock or a bond?",
          buckets: ["Stock", "Bond"],
          items: [
            { text: "You're lending money", bucket: 1, why: "The borrower owes you interest and your money back." },
            { text: "You own part of the company", bucket: 0, why: "Shares are ownership." },
            { text: "There's a date when your money is due back", bucket: 1, why: "That's maturity." },
            { text: "Your gain depends on how well the company grows", bucket: 0, why: "Owners share the ups and the downs." },
          ],
        },
        example: { title: "The library bond", body: "A town sells bonds to build a library. Mr. Alvarez buys one for $1,000 at 3% for ten years. He gets $30 a year, or $300 in all. At the end of the ten years the town returns his $1,000. He never owned any part of the library. He lent money for it." },
        activity: {
          kind: "sort",
          prompt: "Better described as stocks or bonds?",
          buckets: ["Stocks", "Bonds"],
          items: [
            { text: "Bigger swings, and usually more growth over decades", bucket: 0, why: "Owners take more risk for more possible reward." },
            { text: "Set interest payments", bucket: 1, why: "That's why bonds are called fixed income." },
            { text: "Paid back first if a company fails", bucket: 1, why: "Lenders come before owners." },
            { text: "May let you vote on company decisions", bucket: 0, why: "Voting comes with ownership." },
          ],
        },
        questions: [
          {
            id: "bond-1",
            prompt: "You buy a $500 bond that pays 5% a year for four years. How much interest do you get in all?",
            choices: [
              { text: "$25", why: "That's one year." },
              { text: "$100", why: "$500 × 0.05 × 4 = $100." },
              { text: "$525", why: "That's one year of interest plus your money back." },
            ],
            answer: 1,
          },
          {
            id: "bond-2",
            prompt: "Which bond would probably pay the highest rate?",
            choices: [
              { text: "One from a company that might not be able to pay", why: "Investors want more for taking more risk." },
              { text: "One from the US Treasury", why: "It's considered very safe, so it can pay less." },
              { text: "One from a large, steady company", why: "Less risk usually means a lower rate." },
            ],
            answer: 0,
          },
          {
            id: "bond-3",
            prompt: "Interest rates rise. What usually happens to the price of bonds you already own?",
            choices: [
              { text: "It rises too", why: "Prices move the other way." },
              { text: "Nothing ever changes a bond's price", why: "It can change every day before maturity." },
              { text: "It falls", why: "New bonds pay more, so buyers want a discount on yours." },
            ],
            answer: 2,
          },
          {
            id: "stocks-bonds-1",
            prompt: "Who gets paid first if a company fails?",
            choices: [
              { text: "Bondholders", why: "They're lenders, so they come before the owners." },
              { text: "Shareholders", why: "They're last in line." },
              { text: "Whoever bought most recently", why: "The order depends on what you own, not when you bought it." },
            ],
            answer: 0,
          },
          {
            id: "stocks-bonds-3",
            prompt: "A goal is one year away. Why move money out of stocks?",
            choices: [
              { text: "Stocks stop trading near your goal", why: "They trade as usual." },
              { text: "Bonds and cash always earn more", why: "Over long periods, stocks have usually earned more." },
              { text: "A drop could come right before you need it", why: "There'd be little time to recover." },
            ],
            answer: 2,
          },
        ],
      },
    },
  ],
  simulation: { slug: "grow-it-simulation-1", title: "Open the Market" },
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
      id: "u4c1-10",
      prompt: "Share A costs $10, and share B costs $200. Which company is worth more?",
      choices: [
        { text: "B, because its share costs more", why: "The number of shares matters too." },
        { text: "A, because cheap shares always grow faster", why: "Price alone doesn't tell you that." },
        { text: "You can't tell from the share price", why: "You'd need to know how many shares each has." },
      ],
      answer: 2,
    },
    {
      id: "u4c2-1",
      prompt: "A stock's price falls after good news. What's the likely reason?",
      choices: [
        { text: "Investors expected better news", why: "The price already counted on more." },
        { text: "Good news always lowers prices", why: "It often raises them. It depends on what was expected." },
        { text: "The company owes money to buyers", why: "Buying a share doesn't create a debt to you." },
      ],
      answer: 0,
    },
    {
      id: "u4c2-3",
      prompt: "You want to pay no more than $25 for a share. Which order fits?",
      choices: [
        { text: "A market order", why: "It could trade above $25." },
        { text: "A limit order", why: "It trades only at $25 or less, if it trades at all." },
        { text: "A dividend", why: "That's a payment to shareholders." },
      ],
      answer: 1,
    },
    {
      id: "u4c2-4",
      prompt: "You own 50 shares, and each pays $0.30 every three months. How much is that in a year?",
      choices: [
        { text: "$15", why: "That's one payment. There are four a year." },
        { text: "$60", why: "50 × $0.30 = $15, and $15 × 4 = $60." },
        { text: "$30", why: "That's two payments." },
      ],
      answer: 1,
    },
    {
      id: "u4c2-6",
      prompt: "When you buy a bond, what are you?",
      choices: [
        { text: "An owner", why: "That's a stock." },
        { text: "A borrower", why: "The company or government is the borrower." },
        { text: "A lender", why: "You're owed interest and your money back." },
      ],
      answer: 2,
    },
    {
      id: "u4c2-7",
      prompt: "New bonds pay 5%. You own one that pays 3%. If you sell it early, what should you expect?",
      choices: [
        { text: "More than you paid, since it's older", why: "Age doesn't make it worth more." },
        { text: "Less than you paid", why: "Buyers can get 5% elsewhere, so they want a discount." },
        { text: "Exactly what you paid", why: "That's what you'd get at maturity, if there's no default." },
      ],
      answer: 1,
    },
  ],
};
