import type { Section } from "../schema";

export const section4: Section = {
  title: "The long game",
  lessons: [
    {
      slug: "risk-vs-potential-return",
      title: "Risk vs. Potential Return",
      content: {
        minutes: 4,
        objectives: ["Explain why riskier investments have to offer more", "Compare a possible gain with a possible loss"],
        explanation: [
          "Risk and possible return usually go together. If two investments offered the same return and one was safer, everyone would pick the safer one. So the riskier one has to offer a chance at more.",
          "The word \"chance\" matters. More risk doesn't mean you'll earn more. It means the range of results is wider, from very good to very bad. Savings might earn 3%, almost for sure. A single stock could gain 60% or lose 80%.",
          "Losses are also harder to undo than they look. If $100 falls 50%, you have $50. To get back to $100, it has to gain 100%, not 50%. That's why big losses matter so much, and why you shouldn't invest money you can't afford to lose.",
        ],
        vocabulary: [
          { term: "Potential return", meaning: "What an investment could earn, not what it will earn." },
          { term: "Risk premium", meaning: "The extra return investors want for taking more risk." },
        ],
        example: {
          title: "Three places for $1,000",
          body: "After one made-up year, savings turns $1,000 into $1,030. A broad stock fund ends somewhere between $750 and $1,300. One small company's stock ends between $200 and $2,000. The last one has the best possible result, and the worst.",
        },
        activity: {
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
        questions: [
          {
            id: "risk-return-1",
            prompt: "Why do riskier investments usually offer higher possible returns?",
            choices: [
              { text: "The government sets it that way", why: "Markets do, not the government." },
              { text: "Investors wouldn't take the risk otherwise", why: "They'd pick something safer." },
              { text: "Risky companies are more generous", why: "They have to offer more to attract money." },
            ],
            answer: 1,
          },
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
        ],
      },
    },
    {
      slug: "what-is-market-volatility",
      title: "What Is Market Volatility?",
      content: {
        minutes: 4,
        objectives: ["Explain what volatility is", "Choose a calm response to a drop"],
        explanation: [
          "Volatility is how much and how quickly prices move. A stock that swings 5% a day is more volatile than one that moves 0.5%. High volatility means a bumpier ride, both up and down.",
          "Bumps are normal. The US stock market has fallen 10% or more many times, and until now it has recovered each time, though sometimes it took years. That history isn't a promise, and a single company may never recover.",
          "The hardest part is how you react. People often buy when prices are high because they're excited, and sell when they're low because they're scared. One way to avoid that is dollar-cost averaging: putting in the same amount on a schedule. You buy more shares when prices are low and fewer when they're high.",
        ],
        vocabulary: [
          { term: "Volatility", meaning: "How much and how fast prices move." },
          { term: "Correction", meaning: "A drop of 10% or more from a recent high." },
          { term: "Dollar-cost averaging", meaning: "Investing the same amount on a regular schedule." },
        ],
        example: {
          title: "Ivy's three months",
          body: "Ivy invests $60 a month in a fund. The price is $20, then $12, then $15. She buys 3 shares, then 5, then 4. That's 12 shares for $180, or $15 each, even though the average of the three prices is about $15.67. The low month got her the most shares.",
        },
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
            id: "volatility-1",
            prompt: "Which investment is more volatile?",
            choices: [
              { text: "One that often moves 6% in a day", why: "Bigger, faster moves mean more volatility." },
              { text: "One that rarely moves more than 1%", why: "That's a steadier ride." },
              { text: "A savings account with a fixed rate", why: "Its balance doesn't swing at all." },
            ],
            answer: 0,
          },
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
        ],
      },
    },
    {
      slug: "bull-markets-vs-bear-markets",
      title: "Bull Markets vs. Bear Markets",
      content: {
        minutes: 4,
        objectives: ["Tell a bull market from a bear market", "Explain how a bear market can affect everyday life"],
        explanation: [
          "A bull market is a long stretch when prices are rising. A bear market is usually a drop of 20% or more from a recent high. One way to remember: a bull thrusts its horns up, and a bear swipes its paws down.",
          "Both are part of how markets work, and you only know for sure when one started by looking back. A bear market isn't the same as a recession, which is when the whole economy shrinks. They often come close together, but not always.",
          "Feelings run high in both. In a bull market, people may take on too much risk because it seems easy. In a bear market, they may sell at the bottom. A plan you made when you were calm helps with both.",
        ],
        vocabulary: [
          { term: "Bull market", meaning: "A long period of rising prices." },
          { term: "Bear market", meaning: "A drop of 20% or more from a recent high." },
          { term: "Recession", meaning: "A period when the economy shrinks and jobs are often lost." },
        ],
        example: {
          title: "From peak to bottom",
          body: "A made-up index peaks at 5,000 and slides to 3,900 over eight months. The drop is 1,100 ÷ 5,000 = 22%, so it's a bear market. Two years later it's back at 5,000. Someone who sold at 3,900 lost 22%. Someone who held on was back where they started.",
        },
        activity: {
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
        questions: [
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
          {
            id: "bull-bear-3",
            prompt: "What's a common mistake in a bull market?",
            choices: [
              { text: "Keeping an emergency fund", why: "That's always a good idea." },
              { text: "Spreading money across many companies", why: "That's smart in any market." },
              { text: "Taking too much risk because it seems easy", why: "Long rises can make people forget that prices fall." },
            ],
            answer: 2,
          },
          {
            id: "bull-bear-4",
            prompt: "When can you be sure a bear market has ended?",
            choices: [
              { text: "On the day an expert says so", why: "Experts are often wrong about timing." },
              { text: "Only later, looking back", why: "Prices can rise for weeks and then fall again." },
              { text: "After exactly one year", why: "They don't follow a schedule." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "understanding-long-term-investing",
      title: "Understanding Long-Term Investing",
      content: {
        minutes: 5,
        objectives: ["Explain how time and regular investing work together", "Name accounts made for long-term goals"],
        explanation: [
          "Long-term investing means holding for many years, usually ten or more. It gives compounding time to work, and it gives you time to recover from bad years. Most of the growth comes late, so starting early matters more than starting big.",
          "Some accounts help with this. A 401(k) comes through a job, and many employers add money when you do, which is called a match. An IRA is one you open yourself. With a Roth IRA, you put in money you've already paid tax on, and withdrawals in retirement are generally tax-free. You need income from work to contribute.",
          "Keep it simple. Pay yourself first, use broad low-cost funds, and don't check every day. Once in a while you may rebalance, which means going back to the mix you planned. No one can promise a rate of return, so treat any future number as an example.",
        ],
        vocabulary: [
          { term: "401(k)", meaning: "A retirement account offered through a job." },
          { term: "Roth IRA", meaning: "A retirement account you fund with money that's already been taxed." },
          { term: "Employer match", meaning: "Money your employer adds when you save for retirement." },
          { term: "Rebalance", meaning: "Bring your investments back to the mix you planned." },
        ],
        example: {
          title: "The ten-year head start",
          body: "Suppose investments grew a steady 6% a year, which real ones don't. Ana invests $50 a month from age 20 to 65 and ends with about $138,000. Ben starts at 30 and ends with about $71,000. Ana put in only $6,000 more than Ben, and ended with about $67,000 more.",
        },
        activity: {
          kind: "sort",
          prompt: "Long-term habit or short-term gamble?",
          buckets: ["Long-term habit", "Short-term gamble"],
          items: [
            { text: "Putting $50 a month into a broad fund for years", bucket: 0, why: "Time and regular investing do the work." },
            { text: "Buying a stock this morning to sell by lunch", bucket: 1, why: "You're guessing at tiny moves." },
            { text: "Saving enough at work to get the full match", bucket: 0, why: "The match is extra pay for your future." },
            { text: "Moving everything into last month's best stock", bucket: 1, why: "Last month's winner is often not next month's." },
          ],
        },
        simulator: "compound-interest",
        questions: [
          {
            id: "long-term-1",
            prompt: "Your employer matches every dollar you save, up to $1,000 a year. You save $1,000. How much goes in?",
            choices: [
              { text: "$1,000", why: "That's only your part." },
              { text: "$2,000", why: "Your $1,000 plus the $1,000 match." },
              { text: "$500", why: "The match adds money. It doesn't take any." },
            ],
            answer: 1,
          },
          {
            id: "long-term-2",
            prompt: "You want to put money in a Roth IRA. What do you need?",
            choices: [
              { text: "Income from work", why: "A paycheck counts, and so does pay from babysitting or mowing if you report it. A gift doesn't." },
              { text: "To be at least 65", why: "Teens with earned income can have one, with an adult managing it." },
              { text: "A house", why: "It has nothing to do with owning a home." },
            ],
            answer: 0,
          },
          {
            id: "long-term-3",
            prompt: "Why does starting early help so much?",
            choices: [
              { text: "Young people get higher rates", why: "The market doesn't know your age." },
              { text: "You can't lose money if you start before 20", why: "Anyone can lose money." },
              { text: "Compounding has more years to work", why: "The biggest growth usually comes in the last years." },
            ],
            answer: 2,
          },
          {
            id: "long-term-4",
            prompt: "Stocks did well, and your 70/30 mix is now 85/15. What does rebalancing mean?",
            choices: [
              { text: "Selling everything", why: "You're adjusting, not quitting." },
              { text: "Moving back toward 70/30", why: "Otherwise you're taking more risk than you planned." },
              { text: "Buying more of whatever went up", why: "That would move you further from your plan." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "build-a-hypothetical-portfolio-challenge",
      title: "Build a Hypothetical Portfolio Challenge",
      content: {
        minutes: 8,
        objectives: ["Match a mix of investments to a goal", "Use everything you learned in Unit 4"],
        explanation: [
          "This is the last stop in Unit 4. You'll choose a mix for a pretend $10,000, then answer ten questions from across the unit. At the end, you can build your own mix in the portfolio simulator and live through ten made-up years.",
          "A good plan starts with the goal, not with the investment. What is the money for? When will you need it? How would you feel, and what would you do, if it dropped by a third?",
          "Then pick a mix that fits, spread it out, keep the fees low and write down when you'd change it. Nothing here is real money or a recommendation. The point is to practice how to think about it.",
        ],
        vocabulary: [
          { term: "Portfolio", meaning: "All the investments you own, taken together." },
          { term: "Hypothetical", meaning: "Made up for practice." },
        ],
        example: {
          title: "Meet Riley",
          body: "Riley is 24, has a steady job, three months of expenses in savings and no card debt. Riley wants to practice with a pretend $10,000 for retirement, about 40 years away. Riley also needs $4,000 for a car next year, and keeps that in savings, separate from the pretend portfolio.",
        },
        activity: {
          kind: "scenario",
          prompt: "Pick a mix for Riley's pretend $10,000. Then a made-up bad year hits: one company −60%, broad stocks −30%, bonds +2%, cash +2%.",
          choices: [
            { text: "90% broad stock fund, 10% bond fund", outcome: "You'd have $7,320. It's a big drop, but the goal is 40 years away. This mix has the most room to grow of the three, if Riley can sit through years like this." },
            { text: "60% broad stock fund, 30% bond fund, 10% cash", outcome: "You'd have $8,280. The fall is smaller and easier to live with. In good years this mix would usually grow more slowly." },
            { text: "100% in one exciting company", outcome: "You'd have $4,000. It would take a 150% gain to get back to $10,000, and one company may never recover." },
          ],
        },
        simulator: "portfolio",
        questions: [
          {
            id: "u4-challenge-1",
            prompt: "Riley needs $4,000 for a car next year. Why keep it in savings?",
            choices: [
              { text: "Stocks can't be used to buy cars", why: "You could sell them for cash, but maybe at a bad time." },
              { text: "A drop could come just before it's needed", why: "One year isn't long enough to count on a recovery." },
              { text: "Savings always earns more than stocks", why: "Over long periods, stocks have usually earned more." },
            ],
            answer: 1,
          },
          {
            id: "u4-challenge-2",
            prompt: "Riley compares two broad funds that hold the same stocks. One charges 0.03%, and the other 0.9%. On $10,000, how much more does the second cost each year?",
            choices: [
              { text: "$9", why: "0.9% of $10,000 is $90, not $9." },
              { text: "$900", why: "That would be 9%." },
              { text: "$87", why: "$90 − $3 = $87." },
            ],
            answer: 2,
          },
          {
            id: "u4-challenge-3",
            prompt: "Riley owns 25 shares of a fund at $80 each. What are they worth?",
            choices: [
              { text: "$2,000", why: "25 × $80 = $2,000." },
              { text: "$105", why: "Multiply the shares by the price." },
              { text: "$80", why: "That's one share." },
            ],
            answer: 0,
          },
          {
            id: "u4-challenge-4",
            prompt: "What makes a broad index fund less risky than a single stock?",
            choices: [
              { text: "It can't go down", why: "It can, along with the market." },
              { text: "One company failing would barely matter", why: "Each one is only a small part." },
              { text: "The FDIC insures it", why: "FDIC insurance covers deposits, not investments." },
            ],
            answer: 1,
          },
          {
            id: "u4-challenge-5",
            prompt: "A bond in the portfolio pays 4% on $1,500. How much interest is that in a year?",
            choices: [
              { text: "$6", why: "Check the decimal. 1% of $1,500 is $15." },
              { text: "$600", why: "That would be 40%." },
              { text: "$60", why: "$1,500 × 0.04 = $60." },
            ],
            answer: 2,
          },
          {
            id: "u4-challenge-6",
            prompt: "Riley's job matches retirement savings up to $1,500 a year. Riley saves $900. How much of the match is missed?",
            choices: [
              { text: "$600", why: "$1,500 − $900 = $600 that Riley could have had." },
              { text: "$900", why: "That's what Riley saved, and what was matched." },
              { text: "Nothing", why: "Riley could have had up to $1,500." },
            ],
            answer: 0,
          },
          {
            id: "u4-challenge-7",
            prompt: "The market falls 22% from its high. What is that called?",
            choices: [
              { text: "A correction", why: "A correction starts at 10%. At 20% it has another name." },
              { text: "A bear market", why: "The usual mark is a drop of 20% or more." },
              { text: "A dividend", why: "That's a payment to shareholders." },
            ],
            answer: 1,
          },
          {
            id: "u4-challenge-8",
            prompt: "A video promises \"10% a month, no risk.\" What should Riley do?",
            choices: [
              { text: "Try it with a little money", why: "Even a little is likely to be lost, and scammers come back for more." },
              { text: "Send it to friends so they can join", why: "That's how these scams spread." },
              { text: "Walk away and report it", why: "High returns with no risk don't exist." },
            ],
            answer: 2,
          },
          {
            id: "u4-challenge-9",
            prompt: "Riley's $10,000 falls 10% one year, then gains 10% the next. What's it worth?",
            choices: [
              { text: "$10,000", why: "The gain is worked out on a smaller amount." },
              { text: "$9,900", why: "It falls to $9,000, and 10% of $9,000 is $900." },
              { text: "$11,000", why: "That leaves out the drop." },
            ],
            answer: 1,
          },
          {
            id: "u4-challenge-10",
            prompt: "Which plan fits Riley's 40-year goal best?",
            choices: [
              { text: "Check prices every hour and trade on the news", why: "That usually adds costs and stress." },
              { text: "Wait for the perfect day to start", why: "Nobody can spot it, and waiting costs time." },
              { text: "Put it all in whatever did best last year", why: "Last year's winner may not repeat." },
              { text: "Invest regularly in broad, low-cost funds", why: "Time, low fees and spreading out do most of the work." },
            ],
            answer: 3,
          },
        ],
      },
    },
  ],
};
