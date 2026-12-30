import type { Section } from "../schema";

export const section2: Section = {
  title: "Stocks and bonds",
  lessons: [
    {
      slug: "what-makes-stock-prices-change",
      title: "What Makes Stock Prices Change?",
      content: {
        minutes: 4,
        objectives: ["Explain how supply and demand move prices", "Name things that change what buyers will pay"],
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
        example: {
          title: "Good news, lower price",
          body: "A made-up company, Glow Games, earns $2 a share, up from $1.50. The next day its stock drops 6%. Why? Most investors had expected $2.50, and the price already counted on it. The news was good, but not as good as people hoped.",
        },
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
      slug: "what-is-a-stock-exchange",
      title: "What Is a Stock Exchange?",
      content: {
        minutes: 4,
        objectives: ["Explain what an exchange does", "Compare a market order and a limit order"],
        explanation: [
          "A stock exchange is an organized marketplace where shares are traded under a set of rules. The two largest in the US are the New York Stock Exchange (NYSE) and Nasdaq. Companies apply to be listed, and must meet standards and keep publishing financial reports.",
          "Every stock has a short code called a ticker symbol. When you look one up, you may see two prices. The bid is the most a buyer will pay right now. The ask is the least a seller will take. The gap between them is the spread.",
          "You choose how to order. A market order trades right away at the best price available. A limit order trades only at your price or better, so it may not happen at all. Regular US trading runs from 9:30 a.m. to 4 p.m. Eastern time on business days.",
        ],
        vocabulary: [
          { term: "Stock exchange", meaning: "An organized market where shares are traded." },
          { term: "Ticker symbol", meaning: "A short code for a stock." },
          { term: "Limit order", meaning: "An order that trades only at your price or better." },
        ],
        example: {
          title: "Owen sets a limit",
          body: "Owen wants a share of a made-up company that's trading around $52. He doesn't want to pay more than $50, so he places a limit order at $50. Two days later the price dips to $50, and his order goes through. If it had never dropped that far, he wouldn't have bought it.",
        },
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
          {
            id: "exchange-4",
            prompt: "Why does it matter that listed companies publish financial reports?",
            choices: [
              { text: "It makes sure their stock goes up", why: "Reports can bring good news or bad." },
              { text: "Investors can see how the company is doing", why: "You can check facts before you buy." },
              { text: "It keeps their numbers secret", why: "It's the opposite." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-a-dividend",
      title: "What Is a Dividend?",
      content: {
        minutes: 4,
        objectives: ["Explain why some companies pay dividends", "Work out a dividend and its yield"],
        explanation: [
          "A dividend is part of a company's profit paid to its shareholders, usually in cash every three months. If a company pays $0.50 a share and you own 20 shares, you get $10.",
          "Companies don't have to pay one. Older, steady companies often do. Younger ones often keep their profits to grow, and hope the share price rises instead. A company can cut or stop its dividend at any time.",
          "Dividend yield compares the yearly dividend with the price: dividend ÷ price. A $2 dividend on a $50 stock is 4%. A very high yield can be a warning, because it may only be high since the price has crashed. You can take dividends as cash or reinvest them to buy more shares, which lets them compound.",
        ],
        vocabulary: [
          { term: "Dividend", meaning: "Part of a company's profit paid to shareholders." },
          { term: "Dividend yield", meaning: "The yearly dividend divided by the share price." },
          { term: "Reinvest", meaning: "Use what an investment pays you to buy more of it." },
        ],
        example: {
          title: "Zoe's ten shares",
          body: "Zoe owns 10 shares at $60 each. The company pays $0.45 a share every three months, so she gets $4.50 each time, or $18 a year. Her yield is $18 ÷ $600 = 3%. She reinvests it, so next year she'll own a little more than 10 shares.",
        },
        activity: {
          kind: "sort",
          prompt: "True or false about dividends?",
          buckets: ["True", "False"],
          items: [
            { text: "They're paid for each share you own", bucket: 0, why: "More shares mean a bigger payment." },
            { text: "Every company has to pay them", bucket: 1, why: "Each company decides, and many don't." },
            { text: "A company can stop paying them", bucket: 0, why: "It often happens when profits fall." },
            { text: "A higher yield is always better", bucket: 1, why: "It can be high because the price has crashed." },
          ],
        },
        questions: [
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
          {
            id: "dividend-3",
            prompt: "Why might a fast-growing company pay no dividend?",
            choices: [
              { text: "It isn't allowed to", why: "Any company with the money can choose to." },
              { text: "It uses its profits to grow", why: "Shareholders hope the price rises instead." },
              { text: "Its shareholders asked for less money", why: "The company is betting that growth will pay off more." },
            ],
            answer: 1,
          },
          {
            id: "dividend-4",
            prompt: "What does reinvesting dividends do?",
            choices: [
              { text: "It locks in today's share price", why: "The price still changes." },
              { text: "It makes them tax-free", why: "They can be taxed even if you reinvest them." },
              { text: "It buys more shares, which can pay dividends too", why: "That's compounding." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "what-is-a-bond",
      title: "What Is a Bond?",
      content: {
        minutes: 4,
        objectives: ["Explain how a bond works", "Name two risks of owning bonds"],
        explanation: [
          "A bond is a loan you make to a government or a company. They promise to pay you interest, and to return your money on a set date called maturity. When you buy a bond, you're the lender.",
          "Say you buy a $1,000 bond that pays 4% for five years. You get $40 a year, which adds up to $200, and then your $1,000 back. US Treasury bonds are considered very safe. Bonds from shaky companies pay more, because there's a bigger chance they won't pay you back.",
          "Bonds have risks. The borrower could default, meaning they fail to pay. And bond prices move the opposite way from interest rates. If new bonds pay 6%, nobody will pay full price for your 4% bond. That only matters if you sell before maturity.",
        ],
        vocabulary: [
          { term: "Bond", meaning: "A loan to a government or company that pays interest." },
          { term: "Maturity", meaning: "The date a bond's principal is paid back." },
          { term: "Default", meaning: "Failing to pay what's owed." },
        ],
        example: {
          title: "The library bond",
          body: "A town sells bonds to build a library. Mr. Alvarez buys one for $1,000 at 3% for ten years. He gets $30 a year, or $300 in all. At the end of the ten years the town returns his $1,000. He never owned any part of the library. He lent money for it.",
        },
        activity: {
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
            id: "bond-4",
            prompt: "You own a bond until maturity, and the borrower pays as promised. What do you get back at the end?",
            choices: [
              { text: "Part of the company", why: "Bonds don't make you an owner." },
              { text: "The original amount", why: "You've also been paid interest along the way." },
              { text: "Nothing", why: "That would be a default." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "stocks-vs-bonds",
      title: "Stocks vs. Bonds",
      content: {
        minutes: 4,
        objectives: ["Compare the risks and rewards of stocks and bonds", "Explain why many people own both"],
        explanation: [
          "Stocks make you an owner. Bonds make you a lender. Owners can gain a lot if the company grows, but they're last in line if it fails. Lenders get set payments and are paid before owners.",
          "Over long periods, stocks have usually returned more than bonds, but with bigger drops along the way. High-quality bonds are usually steadier. That's why people often hold more stocks when a goal is far away, and shift toward bonds and cash as it gets close.",
          "Many people own both, because they don't always move together. When stocks fall, high-quality bonds sometimes hold up, though in some years both fall. How you split your money between them is called your asset allocation.",
        ],
        vocabulary: [
          { term: "Asset allocation", meaning: "How you split your money among stocks, bonds and cash." },
          { term: "Fixed income", meaning: "Another name for bonds, because their payments are usually set." },
        ],
        example: {
          title: "The same year, two owners",
          body: "In a made-up bad year, stocks fall 20% and bonds gain 3%. Priya has $1,000 all in stocks and ends with $800. Marcus has $600 in stocks and $400 in bonds. His stocks fall to $480, his bonds rise to $412, and he ends with $892. In a great year for stocks, Priya would come out ahead.",
        },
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
            id: "stocks-bonds-2",
            prompt: "You have $1,000, with 70% in stocks and 30% in bonds. Stocks fall 10% and bonds gain 2%. What do you have?",
            choices: [
              { text: "$900", why: "That's if everything were in stocks." },
              { text: "$936", why: "$700 falls to $630, and $300 grows to $306." },
              { text: "$1,020", why: "That's if everything were in bonds." },
            ],
            answer: 1,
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
          {
            id: "stocks-bonds-4",
            prompt: "Why do many people own both stocks and bonds?",
            choices: [
              { text: "One of them always goes up", why: "In some years both fall." },
              { text: "The law requires a mix", why: "It's a personal choice." },
              { text: "They don't always move together", why: "A mix can make the ride smoother." },
            ],
            answer: 2,
          },
        ],
      },
    },
  ],
  checkpoint: [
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
      id: "u4c2-2",
      prompt: "What are NYSE and Nasdaq?",
      choices: [
        { text: "Stocks you can buy to own the market", why: "They're the marketplaces." },
        { text: "Government savings programs", why: "They aren't run by the government." },
        { text: "Stock exchanges", why: "They run organized markets with rules." },
      ],
      answer: 2,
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
      id: "u4c2-5",
      prompt: "A $40 stock pays $1 a year in dividends. What's the yield?",
      choices: [
        { text: "2.5%", why: "$1 ÷ $40 = 0.025." },
        { text: "4%", why: "Divide the dividend by the price." },
        { text: "40%", why: "That uses the price as a percent." },
      ],
      answer: 0,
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
    {
      id: "u4c2-8",
      prompt: "Which is usually steadier from year to year?",
      choices: [
        { text: "High-quality bonds", why: "Their payments are set, and their prices usually swing less." },
        { text: "One company's stock", why: "A single stock can swing a lot." },
        { text: "Stocks of brand-new companies", why: "These are often the bumpiest." },
      ],
      answer: 0,
    },
    {
      id: "u4c2-9",
      prompt: "You have $2,000, half in stocks and half in bonds. Stocks gain 12% and bonds gain 2%. What do you have?",
      choices: [
        { text: "$2,240", why: "That's if everything were in stocks." },
        { text: "$2,280", why: "Each percent applies to only half of the money." },
        { text: "$2,140", why: "$1,000 grows to $1,120, and $1,000 grows to $1,020." },
      ],
      answer: 2,
    },
    {
      id: "u4c2-10",
      prompt: "What's the biggest warning sign in this list?",
      choices: [
        { text: "A company that reports its profits", why: "Public companies have to." },
        { text: "A promise that a stock will double soon", why: "Nobody can know that." },
        { text: "A bond that pays a low, steady rate", why: "That's often a sign of lower risk." },
      ],
      answer: 1,
    },
  ],
};
