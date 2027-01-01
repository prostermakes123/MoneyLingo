import type { Section } from "../schema";

export const section2: Section = {
  title: "Spread it out",
  lessons: [
    {
      slug: "what-is-an-index-fund",
      title: "One Purchase, Hundreds of Companies",
      content: {
        minutes: 6,
        objectives: ["Explain what a fund is", "Compare active funds with index funds"],
        opening: {
          kind: "scenario",
          prompt: "You have $100 to invest. Which one?",
          choices: [
            { text: "One company I love", outcome: "If it does great, so do you. If it crashes, most of your $100 goes with it." },
            { text: "A fund that owns 500 companies", outcome: "You own a crumb of each. One failing barely matters." },
            { text: "Five companies, $20 each", outcome: "Better than one. It's still only five, and you have to pick them." },
          ],
        },
        explanation: [
          "A fund collects money from many investors and buys a mix of stocks, bonds or both. Even a small amount gives you a slice of everything it owns. A mutual fund trades at one price, set after the market closes. An ETF holds a mix too, but it trades all day, like a stock.",
          "Some funds are actively managed: a professional picks investments and tries to beat the market. An index fund just copies an index. Nobody is paid to pick, so fees are usually very low. Over long periods, most active funds have done worse than the index they're compared with, mainly because of costs.",
          "The word \"index\" or \"ETF\" doesn't make a fund safe or broad. Some hold one industry or one country. Look at the holdings. And when the index falls, an index fund falls with it.",
        ],
        vocabulary: [
          { term: "Mutual fund", meaning: "A pool of many people's money that buys a mix of investments." },
          { term: "ETF", meaning: "Exchange-traded fund: a fund that trades like a stock." },
          { term: "Index fund", meaning: "A fund that copies an index." },
          { term: "Holdings", meaning: "The investments inside a fund." },
        ],
        warmUp: {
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
        example: { title: "Pick or copy?", body: "Mr. Kim's class pretends to invest $1,000. Half the class picks stocks, and half uses an index fund. After a year, a few pickers beat the fund and most don't. The next year, different students are on top. It's hard to win every year, and harder still to know in advance who will." },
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
            id: "index-fund-1",
            prompt: "The S&P 500 rises 8% this year. About what should a low-fee fund that tracks it do?",
            choices: [
              { text: "Rise about 15%", why: "Trying to beat the index is an active fund's goal." },
              { text: "Rise just under 8%", why: "Before its small fee, it should move almost exactly with the index." },
              { text: "Stay flat to be safe", why: "It isn't built to stay still. It rises and falls with the index." },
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
        ],
      },
    },
    {
      slug: "small-fees-big-bites",
      title: "Small Fees, Big Bites",
      content: {
        minutes: 4,
        objectives: ["Turn a fee percent into dollars", "Find the fees before you invest"],
        opening: {
          kind: "scenario",
          prompt: "Two funds own the same 500 companies. One charges 0.05% a year, and the other 1%. Does it matter?",
          choices: [
            { text: "Not really, it's under 1% apart", outcome: "It looks tiny. Over 30 years it can eat more than a fifth of what you'd have." },
            { text: "Yes, I'll take 0.05%", outcome: "Same companies, more money left for you." },
            { text: "The 1% one must be better", outcome: "They own the same things. You'd pay more for nothing extra." },
          ],
        },
        explanation: [
          "Every fund has an expense ratio: the share of your money it takes each year. To see it in dollars, multiply. On $5,000, a 1% fee is $50 a year, and a 0.05% fee is $2.50. You never get a bill. It's taken out quietly, so many people don't notice.",
          "The real cost is bigger, because money you pay in fees can't grow. The government's investor site shows what happens to $100,000 that earns 4% a year for 20 years. With a 0.25% fee it grows to about $208,000. With a 1% fee it's about $179,000. That small difference costs around $29,000.",
          "Look for other costs too: a charge to buy or sell, called a sales load, a yearly account fee, and a fee for advice. You can't control the market, but you can control what you pay. A fund's fees are listed in its prospectus and on its web page.",
        ],
        vocabulary: [
          { term: "Expense ratio", meaning: "The yearly fee for a fund, as a percent of your money." },
          { term: "Sales load", meaning: "A charge some funds take when you buy or sell." },
          { term: "Prospectus", meaning: "The document that explains what a fund owns, its risks and its fees." },
        ],
        example: { title: "The $12,600 difference", body: "Two made-up funds each earn 6% a year before fees. Uma puts $10,000 in one that charges 0.1%, and Ty puts $10,000 in one that charges 1%. After 30 years, Uma has about $55,800 and Ty has about $43,200. They took the same risk. The fee made the difference." },
        activity: {
          kind: "dial",
          prompt: "Turn fee percents into dollars",
          sliders: [{ name: "Money in the fund", unit: "dollars", max: 40000, step: 1000, start: 0 }],
          lines: [
            { name: "Cheap fund takes 0.05% a year", unit: "cents", per: [0.0005] },
            { name: "Costly fund takes 1% a year", unit: "cents", per: [0.01] },
            { name: "Extra you'd pay each year", unit: "cents", per: [0.0095] },
          ],
          rounds: [
            {
              text: "How much is in the costly fund if it takes $100 a year?",
              goals: [
                {
                  on: "Costly fund takes 1% a year",
                  min: { at: 99.99, no: "It takes less than $100 at this amount." },
                  max: { at: 100.01, no: "It takes more than $100 at this amount." },
                },
              ],
              why: "1% of $10,000 is $100. Every year.",
            },
            {
              text: "Stop as soon as choosing the costly fund wastes at least $190 a year.",
              goals: [
                { on: "Extra you'd pay each year", min: { at: 189.99, no: "The extra cost is still under $190." } },
                { on: "Money in the fund", max: { at: 20000, no: "You're past $190. A smaller amount gets there." } },
              ],
              why: "At $20,000 you'd pay $200 instead of $10, for the same companies.",
            },
            {
              text: "Now find the amount where even the cheap fund costs $15 a year.",
              goals: [
                {
                  on: "Cheap fund takes 0.05% a year",
                  min: { at: 14.99, no: "The cheap fund still takes less than $15." },
                  max: { at: 15.01, no: "The cheap fund takes more than $15 here." },
                },
              ],
              why: "It takes $30,000 before the cheap fund costs $15. The costly one would take $300.",
            },
          ],
          ending: "A percent hides the price. Turn it into dollars, and remember that you pay it every year.",
        },
        questions: [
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
            id: "fees-1",
            prompt: "You have $8,000 in a fund with a 0.75% expense ratio. About how much is that a year?",
            choices: [
              { text: "$6", why: "Move the decimal: 0.75% is 0.0075." },
              { text: "$600", why: "That would be 7.5%." },
              { text: "$60", why: "$8,000 × 0.0075." },
            ],
            answer: 2,
          },
          {
            id: "fees-2",
            prompt: "Why does a 1% fee cost you more than 1% over 30 years?",
            choices: [
              { text: "You lose the growth on the money you paid", why: "It adds up year after year." },
              { text: "The fee doubles every year", why: "The rate stays the same. The effect builds." },
              { text: "Taxes are added to it", why: "That isn't why." },
            ],
            answer: 0,
          },
          {
            id: "fees-3",
            prompt: "You never got a bill from your fund. What does that mean?",
            choices: [
              { text: "It's free", why: "Nearly every fund costs something." },
              { text: "The fee comes out before you see your balance", why: "Check the expense ratio to find it." },
              { text: "The bill was lost", why: "Funds don't send bills for this." },
            ],
            answer: 1,
          },
        ],
        simulator: "compound-interest",
      },
    },
    {
      slug: "what-is-diversification",
      title: "Don't Bet It All on One",
      content: {
        minutes: 4,
        objectives: [
          "Explain how spreading money out lowers risk",
          "Tell a diversified mix from one that only looks diversified",
        ],
        opening: {
          kind: "scenario",
          prompt: "You work at a tech company you love. You can put all your savings into its stock. What do you do?",
          choices: [
            { text: "All in", outcome: "If the company has a bad year, you could lose your job and your savings at the same time." },
            { text: "A small part", outcome: "You share in the wins, and a crash won't wreck you." },
            { text: "None of it", outcome: "Your paycheck already depends on the company. Your savings don't have to." },
          ],
        },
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
        example: { title: "One stock or many", body: "A made-up company, SnapSoda, goes bankrupt. Kai had $1,000 in it and lost everything. Lena had $1,000 in a fund that owns 500 companies, with 0.2% in SnapSoda. She lost $2 from it." },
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
        simulator: "portfolio",
      },
    },
    {
      slug: "risk-vs-potential-return",
      title: "How Much Risk Can You Live With?",
      content: {
        minutes: 5,
        objectives: ["Explain why higher possible returns come with more risk", "Match a mix to a person"],
        opening: {
          kind: "scenario",
          prompt: "Your $1,000 drops to $700 in a month. Be honest. What do you do?",
          choices: [
            { text: "Sell before it gets worse", outcome: "You lock in a $300 loss. If you'd really do this, a calmer mix may suit you better." },
            { text: "Nothing", outcome: "If the goal is far away, you have time. That's easier to say than to do." },
            { text: "Buy more", outcome: "It's cheaper now. It could still get cheaper, so only use money you won't need." },
          ],
        },
        explanation: [
          "Risk and possible return usually go together. If two investments offered the same return and one was safer, everyone would pick the safer one. So the riskier one has to offer a chance at more. \"Chance\" matters: more risk means a wider range of results, from very good to very bad.",
          "Losses are harder to undo than they look. If $100 falls 50%, you have $50, and it takes a 100% gain to get back. So don't invest money you can't afford to lose.",
          "Two things decide how much risk fits you. Risk capacity is how much loss you can afford, based on your time, income and savings. Risk tolerance is how much you can stand without panicking. Follow whichever is lower. And no real investment is both risk-free and high-return. That promise is a sign of fraud.",
        ],
        vocabulary: [
          { term: "Potential return", meaning: "What an investment could earn, not what it will earn." },
          { term: "Risk capacity", meaning: "How much loss you can afford." },
          { term: "Risk tolerance", meaning: "How much loss you can handle emotionally." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "From safest to riskiest",
          buckets: ["Lower risk", "Medium risk", "Higher risk"],
          items: [
            { text: "An insured savings account", bucket: 0, why: "It won't fall because of the market." },
            { text: "A broad fund of stocks and bonds", bucket: 1, why: "It can fall, but it's spread out." },
            { text: "One small, new company's stock", bucket: 2, why: "A single failure could cost you everything." },
            { text: "A coin that people online are hyping", bucket: 2, why: "Prices built on hype can vanish overnight." },
          ],
        },
        example: { title: "Three places for $1,000", body: "After one made-up year, savings turns $1,000 into $1,030. A broad stock fund ends somewhere between $750 and $1,300. One small company's stock ends between $200 and $2,000. The last one has the best possible result, and the worst." },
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
            id: "risk-return-2",
            prompt: "$200 falls 50%, then gains 50%. What do you have?",
            choices: [
              { text: "$200", why: "The gain is worked out on a smaller amount." },
              { text: "$250", why: "It fell first, to $100." },
              { text: "$150", why: "$200 falls to $100, and 50% of $100 is $50." },
            ],
            answer: 2,
          },
          {
            id: "risk-return-3",
            prompt: "What does \"higher risk\" really mean?",
            choices: [
              { text: "A wider range of results, good and bad", why: "You could do much better or much worse." },
              { text: "You're sure to earn more if you wait", why: "Nothing is sure." },
              { text: "You'll definitely lose money", why: "You might not. The chance and size of a loss are bigger." },
            ],
            answer: 0,
          },
          {
            id: "risk-return-4",
            prompt: "An investment drops 20%. How much must it gain to get back to where it started?",
            choices: [
              { text: "20%", why: "From $100 to $80, a 20% gain only gets you to $96." },
              { text: "25%", why: "$80 × 1.25 = $100." },
              { text: "10%", why: "That gets you only to $88." },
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
        ],
      },
    },
    {
      slug: "what-is-market-volatility",
      title: "Your Brain on a Bad Market Day",
      content: {
        minutes: 5,
        objectives: ["Know what a normal drop looks like", "Use a plan that beats panic"],
        opening: {
          kind: "scenario",
          prompt: "Your phone buzzes: \"STOCKS PLUNGE.\" Your retirement account is down 8% this week. You're 24. What do you do?",
          choices: [
            { text: "Open the app and sell", outcome: "It feels like doing something. You'd turn a dip on paper into a real loss." },
            { text: "Put the phone down", outcome: "You won't need this money for 40 years. Weeks like this are part of the deal." },
            { text: "Check it again every hour", outcome: "It won't help the price, and it makes a bad choice more likely." },
          ],
        },
        explanation: [
          "Volatility is how much and how quickly prices move. A bull market is a long stretch of rising prices. A bear market is usually a drop of 20% or more from a recent high. It isn't the same as a recession, which is when the whole economy shrinks.",
          "The US stock market has fallen 10% or more many times. Until now it has recovered each time, though sometimes it took years. That isn't a promise, and a single company may never recover.",
          "The hardest part is you. People buy when they're excited and prices are high, and sell when they're scared and prices are low. One fix is dollar-cost averaging: putting in the same amount on a schedule. You get more shares when prices are low. Another is a plan you wrote while you were calm.",
        ],
        vocabulary: [
          { term: "Volatility", meaning: "How much and how fast prices move." },
          { term: "Bull market", meaning: "A long period of rising prices." },
          { term: "Bear market", meaning: "A drop of 20% or more from a recent high." },
          { term: "Dollar-cost averaging", meaning: "Investing the same amount on a regular schedule." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Bull or bear?",
          buckets: ["Bull", "Bear"],
          items: [
            { text: "An index falls from 4,000 to 3,000", bucket: 1, why: "That's a 25% drop." },
            { text: "Prices have climbed for three years, with small dips", bucket: 0, why: "A long rise is a bull market, even with bumps." },
            { text: "News reports say stocks are down 24% from their high", bucket: 1, why: "That's past the 20% mark." },
            { text: "People feel sure that prices only go up", bucket: 0, why: "That feeling is common late in a bull market. It's also risky." },
          ],
        },
        example: { title: "Ivy's three months", body: "Ivy invests $60 a month in a fund. The price is $20, then $12, then $15. She buys 3 shares, then 5, then 4. That's 12 shares for $180, or $15 each, even though the average of the three prices is about $15.67. The low month got her the most shares." },
        activity: {
          kind: "scenario",
          prompt: "You invested $500 for a goal 20 years away. In one month it falls to $400. What do you do?",
          choices: [
            { text: "Sell it all to stop the losses", outcome: "You lock in a $100 loss. If prices recover, you miss it, and you'd have to decide when to get back in." },
            { text: "Leave it alone", outcome: "It may fall further or recover, and nobody knows when. With 20 years to go, you have time to wait." },
            { text: "Keep adding $25 a month as planned", outcome: "Your next $25 buys more shares than before. It feels uncomfortable, and it only makes sense if your bills and emergency fund are covered." },
          ],
        },
        questions: [
          {
            id: "volatility-2",
            prompt: "You invest $100 a month. In which month do you buy the most shares?",
            choices: [
              { text: "When the price is $25", why: "That's 4 shares." },
              { text: "When the price is $20", why: "That's 5 shares." },
              { text: "When the price is $10", why: "That's 10 shares." },
            ],
            answer: 2,
          },
          {
            id: "volatility-3",
            prompt: "Why do many people lose money by trying to time the market?",
            choices: [
              { text: "Markets close when prices are low", why: "They stay open." },
              { text: "They buy when excited and sell when scared", why: "That often means buying high and selling low." },
              { text: "It's illegal to buy at a low price", why: "It's just hard to know when the low is." },
            ],
            answer: 1,
          },
          {
            id: "volatility-4",
            prompt: "What does history show about drops in the US stock market?",
            choices: [
              { text: "They're common, and recovery has sometimes taken years", why: "That's why it's no place for money you need soon." },
              { text: "They never last more than a week", why: "Some have lasted much longer." },
              { text: "Every company comes back stronger", why: "Some companies never recover." },
            ],
            answer: 0,
          },
          {
            id: "bull-bear-1",
            prompt: "An index falls from 2,000 to 1,700. Is it a bear market?",
            choices: [
              { text: "Yes, any drop counts", why: "The usual mark is 20%." },
              { text: "No, that's a 15% drop", why: "300 ÷ 2,000 = 0.15. It's a correction." },
              { text: "Yes, because it fell by 300 points", why: "Percent matters, not points." },
            ],
            answer: 1,
          },
          {
            id: "bull-bear-2",
            prompt: "How is a bear market different from a recession?",
            choices: [
              { text: "One is about stock prices, and the other is about the economy", why: "They often overlap, but not always." },
              { text: "A recession only affects rich people", why: "It can cost many people their jobs." },
              { text: "They're the same thing", why: "Stocks can fall without a recession." },
            ],
            answer: 0,
          },
        ],
      },
    },
  ],
  simulation: { slug: "grow-it-simulation-2", title: "Don't Panic" },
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
  ],
};
