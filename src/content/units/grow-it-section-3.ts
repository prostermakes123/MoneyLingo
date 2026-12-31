import type { Section } from "../schema";

export const section3: Section = {
  title: "Play the long game",
  lessons: [
    {
      slug: "crypto-cards-and-other-long-shots",
      title: "Crypto, Cards and Other Long Shots",
      content: {
        minutes: 4,
        objectives: ["Tell an investment from a bet on the next buyer", "Name risks that come with crypto and collectibles"],
        opening: {
          kind: "scenario",
          prompt: "A classmate made $900 on a coin in one week. He says you should put in your $400. What do you do?",
          choices: [
            { text: "Put in $400", outcome: "You might win too. You're hearing from the person who won, not from the ones who lost." },
            { text: "Put in $20 for fun", outcome: "If it goes to zero, you're out one pizza." },
            { text: "Ask what makes it go up", outcome: "If the only answer is \"more people buy it,\" the price depends on finding the next buyer." },
          ],
        },
        explanation: [
          "A company can earn profit, and a bond pays interest. Some things pay you nothing while you own them. Gold, trading cards, sneakers and most crypto only make you money if someone later pays more. That's called speculation.",
          "Crypto is digital money or tokens recorded on a shared computer ledger. Its price can drop by half in weeks. It isn't insured by the FDIC, and if you lose your password or send it to the wrong place, it's usually gone. It's also a favorite of scammers. When you sell for a gain, you generally owe tax.",
          "Collectibles have their own problems: fakes, damage, fees to sell, and tastes that change. You don't have to avoid any of this. Just know what it is. If you try it, use a small amount you could lose completely, after your emergency fund and high-rate debt are handled.",
        ],
        vocabulary: [
          { term: "Speculation", meaning: "Buying something only because you hope to sell it for more." },
          { term: "Cryptocurrency", meaning: "Digital money or tokens recorded on a shared computer ledger, not issued by a government." },
          { term: "Collectible", meaning: "Something people buy because it's rare, such as cards or coins." },
        ],
        example: { title: "The $300 card", body: "Jo buys a trading card for $300 because prices doubled last year. Then the company prints more cards. The best offer Jo gets is $120, and the website keeps 13%. Jo ends up with $104.40. While Jo owned it, the card never paid a cent." },
        activity: {
          kind: "quick-call",
          prompt: "Is it investing, or hoping for the next buyer?",
          jobs: [
            { name: "Investing", icon: "invest", term: "Investment", hint: "Does it earn profit, rent or interest while you own it?" },
            { name: "Long shot", icon: "want", term: "Speculation", hint: "Could it pay you even if nobody ever bought it from you?" },
          ],
          moments: [
            { text: "A fund that owns 3,000 companies", job: 0, why: "The companies earn profits, and many pay dividends." },
            { text: "A new coin named after a dog", job: 1, why: "It earns nothing. You need someone to pay more." },
            { text: "A Treasury bond paying interest twice a year", job: 0, why: "You get paid just for holding it." },
            { text: "Limited sneakers you'll never wear", job: 1, why: "They pay only if a buyer shows up." },
            { text: "An apartment you rent to a tenant", job: 0, why: "Rent comes in every month, though so do repairs." },
            { text: "A stock you're buying only because it's trending", job: 1, why: "It's a real company, but you're betting on the crowd." },
          ],
          ending: "Ask one question: what does it pay me if nobody buys it from me? If the answer is nothing, keep the amount small.",
        },
        questions: [
          {
            id: "long-shot-1",
            prompt: "You put $50 in a coin and it falls 80%. What do you have?",
            choices: [
              { text: "$40", why: "That's how much you lost." },
              { text: "$10", why: "$50 × 0.20." },
              { text: "$30", why: "An 80% drop leaves 20%." },
            ],
            answer: 1,
          },
          {
            id: "long-shot-2",
            prompt: "You send crypto to the wrong address. What usually happens?",
            choices: [
              { text: "Your bank refunds it", why: "No bank was involved." },
              { text: "The FDIC pays you", why: "It covers deposits at insured banks that fail." },
              { text: "It's gone", why: "Most transfers can't be undone." },
            ],
            answer: 2,
          },
          {
            id: "long-shot-3",
            prompt: "Why do you mostly hear from people who won?",
            choices: [
              { text: "People who lost don't post about it", why: "So winning looks more common than it is." },
              { text: "Nobody loses", why: "Many do, quietly." },
              { text: "It's against the law to talk about losses", why: "It isn't. People are just embarrassed." },
            ],
            answer: 0,
          },
          {
            id: "long-shot-4",
            prompt: "Kim has $2,000 on a card at 25% and wants to buy $500 of crypto. What makes more sense first?",
            choices: [
              { text: "Pay $500 toward the card", why: "She saves about $125 a year in interest, for sure." },
              { text: "Buy the crypto", why: "It would have to gain more than 25% a year to beat paying the card." },
              { text: "Buy it with the card", why: "She'd pay 25% to make a bet." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "who-can-you-trust-with-this",
      title: "Who Can You Trust With This?",
      content: {
        minutes: 4,
        objectives: ["Check a person or firm before handing over money", "Ask how they get paid"],
        opening: {
          kind: "scenario",
          prompt: "A man in a nice suit offers to manage your grandmother's savings. He says he's \"certified.\" What do you do?",
          choices: [
            { text: "He looks professional", outcome: "So did many people who stole millions. A suit costs $200." },
            { text: "Look him up on BrokerCheck", outcome: "It's free. You'll see if he's registered, and if anyone has complained." },
            { text: "Ask how he's paid", outcome: "Great question. If he earns more when she buys a certain product, she should know." },
          ],
        },
        explanation: [
          "Anyone can call themselves a financial expert. People who sell investments or give paid advice about them generally have to be registered. Look them up for free at BrokerCheck.org or Investor.gov. You'll see their record, including complaints. If they aren't there, stop.",
          "Ask how they're paid. Some charge a flat or hourly fee. Some take a percent of your money each year. Others earn a commission when you buy, which can push them toward products that pay them more. A fiduciary has to put your interests first. Ask, \"Are you a fiduciary all the time?\" and get the answer in writing.",
          "Protection has limits. SIPC can replace missing investments, up to $500,000, if a member brokerage fails. It never covers a drop in price. Watch for promises of steady high returns, pressure to act today, and secrets. Online stars who tell you what to buy may be paid to say it, or may be selling while you buy.",
        ],
        vocabulary: [
          { term: "BrokerCheck", meaning: "A free site that shows the record of brokers and firms." },
          { term: "Fiduciary", meaning: "Someone who has to put your interests ahead of their own." },
          { term: "Commission", meaning: "Pay someone earns for each sale." },
          { term: "SIPC", meaning: "A group that helps protect customers if a brokerage fails. It doesn't cover market losses." },
        ],
        example: { title: "Two advisers", body: "Both help with $50,000. Pat charges $400 once for a written plan. Lee charges nothing, and suggests a fund with a 5% sales load that pays Lee a commission. That \"free\" advice costs $2,500 on day one. Both are registered and both are polite. Only one question showed the difference: \"How do you get paid?\"" },
        activity: {
          kind: "spot",
          prompt: "Something is wrong with this offer. Find it.",
          title: "Message from \"Apex Wealth Club\"",
          lines: [
            { text: "Who we are", value: "Private team of 5 traders", about: "There are no names to look up." },
            { text: "Returns", value: "3% a week, guaranteed", about: "That would turn $1,000 into about $4,650 in a year. Nobody can guarantee it." },
            { text: "Registration", value: "Pending", about: "That means they aren't registered. You can't check their record." },
            { text: "How to pay", value: "Crypto only", about: "Crypto is almost impossible to get back." },
            { text: "Withdrawals", value: "After a 15% release fee", about: "Scammers often ask for a fee to give back money you'll never see." },
            { text: "Support", value: "24/7 by chat", about: "It sounds helpful. It tells you nothing about who they are." },
          ],
          finds: [
            { ask: "Which line promises something no real investment can?", line: 1 },
            { ask: "Which line would make them take even more money when you try to leave?", line: 4 },
            { ask: "Which line tells you that BrokerCheck won't find them?", line: 2 },
          ],
          ending: "One of these is enough to walk away. This offer has at least four. You can report it at SEC.gov/tcr.",
        },
        questions: [
          {
            id: "trust-1",
            prompt: "An adviser charges 1% a year on $40,000. How much is that?",
            choices: [
              { text: "$40", why: "That's 0.1%." },
              { text: "$4,000", why: "That's 10%." },
              { text: "$400", why: "$40,000 × 0.01. It's due every year." },
            ],
            answer: 2,
          },
          {
            id: "trust-2",
            prompt: "Which question tells you the most about an adviser's advice?",
            choices: [
              { text: "\"How do you get paid?\"", why: "It shows what they gain from what you choose." },
              { text: "\"How long have you had this office?\"", why: "It's nice to know, but it says little about advice." },
              { text: "\"What car do you drive?\"", why: "A fancy car could mean high fees." },
            ],
            answer: 0,
          },
          {
            id: "trust-3",
            prompt: "A star with 2 million followers says to buy a tiny stock today. What might be going on?",
            choices: [
              { text: "It must be good, with that many followers", why: "Popular isn't the same as right." },
              { text: "They may own it and plan to sell when you buy", why: "That's a pump and dump, and it's illegal." },
              { text: "The SEC approved the video", why: "It doesn't approve videos." },
            ],
            answer: 1,
          },
          {
            id: "trust-4",
            prompt: "Your brokerage is an SIPC member and fails. Your shares are missing. What could SIPC do?",
            choices: [
              { text: "Pay you for last month's price drop", why: "It doesn't cover losses from the market." },
              { text: "Help replace them, up to a limit", why: "That's what it's for." },
              { text: "Nothing at all", why: "Missing shares are what it covers." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "apps-that-invest-for-you",
      title: "Apps That Invest for You",
      content: {
        minutes: 4,
        objectives: ["Explain what a robo-advisor does", "Spot app features that nudge you to trade"],
        opening: {
          kind: "scenario",
          prompt: "You open an investing app. It asks your age and goal, then offers to do the rest for 0.25% a year. Confetti falls when you deposit $50. What do you think?",
          choices: [
            { text: "Sounds easy", outcome: "It can be a fine way to start. You'd pay $2.50 a year on every $1,000, plus the fees of the funds inside." },
            { text: "Why the confetti?", outcome: "Sharp eye. Some apps are designed to make you trade more, because that's how they earn." },
            { text: "I could do that myself", outcome: "You can. One broad fund does much of the same job, if you stick with it." },
          ],
        },
        explanation: [
          "A robo-advisor is software that asks about your goal, your timeline and how you feel about risk. Then it picks a mix of funds, and keeps it in balance for you. Many charge around 0.25% a year, on top of the funds' own fees. A person often costs about 1%.",
          "It's good at simple, steady plans. It isn't good at messy questions, like how to split money in a divorce or if you should start a business. It only knows what you type, so a careless answer gives you the wrong mix. It can't stop the market from falling either.",
          "Other apps let you trade by yourself. \"No commission\" doesn't mean free: they may earn from your trades, your cash or upgrades. Watch for features that make it feel like a game, such as alerts, streaks and lists of hot stocks. Trading on margin means borrowing to invest, and you can lose more than you put in.",
        ],
        vocabulary: [
          { term: "Robo-advisor", meaning: "Software that picks and manages a mix of funds for you." },
          { term: "Rebalance", meaning: "Bring your investments back to the mix you planned." },
          { term: "Margin", meaning: "Money borrowed from a brokerage to buy investments." },
        ],
        example: { title: "Same $2,000, two apps", body: "Ines puts $2,000 in a robo-advisor at 0.25%. It costs her about $5 a year, and she checks it twice. Her brother puts $2,000 in a trading app with no fee. It sends him alerts, and he makes 90 trades. After the year Ines is up $120. He's down $210, and all of his \"free\" trades cost him sleep." },
        activity: {
          kind: "sort",
          prompt: "Who fits best?",
          buckets: ["A simple fund or robo-advisor", "A person who gives advice", "Nobody, walk away"],
          items: [
            { text: "You're 22 and want to save $50 a month for retirement", bucket: 0, why: "It's a simple, long goal." },
            { text: "You inherit $200,000 and a house, and owe back taxes", bucket: 1, why: "There are several hard questions here at once." },
            { text: "An app promises its AI \"never has a losing month\"", bucket: 2, why: "No software can promise that." },
            { text: "You forget to rebalance, and want it done for you", bucket: 0, why: "That's what a robo-advisor is good at." },
          ],
        },
        questions: [
          {
            id: "robo-1",
            prompt: "A robo-advisor charges 0.25% on $4,000. How much is that a year?",
            choices: [
              { text: "$10", why: "$4,000 × 0.0025." },
              { text: "$100", why: "That's 2.5%." },
              { text: "$1", why: "That's 0.025%." },
            ],
            answer: 0,
          },
          {
            id: "robo-2",
            prompt: "You tell the app you won't need the money for 30 years, but you need it next year. What could happen?",
            choices: [
              { text: "It will notice", why: "It only knows what you typed." },
              { text: "It may pick a mix that's too risky for you", why: "A drop could hit right before you need it." },
              { text: "It will refuse to open the account", why: "It has no way to know." },
            ],
            answer: 1,
          },
          {
            id: "robo-3",
            prompt: "An app has free trades, streaks and a \"top movers\" list. What should you ask?",
            choices: [
              { text: "How to get a longer streak", why: "That's what it wants." },
              { text: "Which mover to buy", why: "A stock that jumped today may not tomorrow." },
              { text: "How the app makes money", why: "It may earn more when you trade more." },
            ],
            answer: 2,
          },
          {
            id: "robo-4",
            prompt: "You buy $1,000 of stock with $500 of your own and $500 borrowed on margin. It falls 60%. Where are you?",
            choices: [
              { text: "You lost all $500 and still owe $100", why: "The stock is worth $400, and you owe $500 plus interest." },
              { text: "You lost $300", why: "You lose on the borrowed part too." },
              { text: "You're even", why: "It fell by $600." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "understanding-long-term-investing",
      title: "Forty Years Is a Superpower",
      content: {
        minutes: 5,
        objectives: ["Explain why starting early matters so much", "Build a habit that runs without you"],
        opening: {
          kind: "scenario",
          prompt: "Ana starts at 20 and puts in $50 a month. Ben starts at 30 with the same $50. Who's better off at 65?",
          choices: [
            { text: "Ana, by a little", outcome: "She's ahead, but it's not a little. She could have nearly twice as much." },
            { text: "Ana, by a lot", outcome: "Yes. Her first ten years have the longest time to grow." },
            { text: "About the same", outcome: "Ana put in only $6,000 more. Time did the rest." },
          ],
        },
        explanation: [
          "Long-term investing means holding for many years, usually ten or more. It gives compounding time to work, and it gives you time to recover from bad years. Most of the growth comes late, so starting early matters more than starting big.",
          "Make it run without you. Set up an automatic amount for every payday. If your job adds money when you save, called an employer match, try to get all of it. Few things pay as well.",
          "Then keep it simple. Use broad low-cost funds and don't check every day. Once in a while you may rebalance, which means going back to the mix you planned. No one can promise a rate of return, so treat any future number as an example.",
        ],
        vocabulary: [
          { term: "Employer match", meaning: "Money your employer adds when you save for retirement." },
          { term: "Rebalance", meaning: "Bring your investments back to the mix you planned." },
          { term: "Contribution", meaning: "Money you put into an account." },
        ],
        example: { title: "The ten-year head start", body: "Suppose investments grew a steady 6% a year, which real ones don't. Ana invests $50 a month from age 20 to 65 and ends with about $138,000. Ben starts at 30 and ends with about $71,000. Ana put in only $6,000 more than Ben, and ended with about $67,000 more." },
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
          {
            id: "long-term-5",
            prompt: "You're 18 and can only invest $20 a month. Is it worth it?",
            choices: [
              { text: "No, wait until you can do $500", why: "You'd lose years you can't get back." },
              { text: "Yes, the early years count the most", why: "You can raise the amount as you earn more." },
              { text: "Only if the market is up today", why: "Today hardly matters over 40 years." },
            ],
            answer: 1,
          },
        ],
        simulator: "compound-interest",
      },
    },
    {
      slug: "accounts-built-for-retirement",
      title: "Accounts Built for Retirement",
      content: {
        minutes: 5,
        objectives: ["Tell traditional and Roth accounts apart", "Know what happens if you take money out early"],
        opening: {
          kind: "scenario",
          prompt: "You're 17 and earned $2,000 this summer. Your aunt says, \"Open a Roth IRA.\" You think: retirement? What do you do?",
          choices: [
            { text: "Laugh", outcome: "Fair. But money you put in now has almost 50 years to grow." },
            { text: "Put in $200", outcome: "With pay from a job, you can. An adult will probably have to open it with you." },
            { text: "Ask what a Roth IRA is", outcome: "Good. It's an account, not an investment. You still choose what goes inside." },
          ],
        },
        explanation: [
          "The government wants people to save for retirement, so some accounts get a tax break. A 401(k) comes through a job. An IRA is one you open yourself, and you need pay from work to use it. These are containers. You still choose the funds that go inside.",
          "There are two kinds. With a traditional account, you usually skip the tax now and pay it when you take money out. With a Roth, you pay tax now, and withdrawals in retirement are generally tax-free. Roth often suits people who earn little today and expect to earn more later.",
          "There are limits. For 2027 you can put up to $25,500 of your pay in a 401(k) and $7,500 in an IRA if you're under 50, but never more in an IRA than you earned. Take money out before 59½ and you'll often owe a 10% penalty plus tax. You can usually take back what you put into a Roth IRA, but not the growth. New job? Move your old 401(k) with a rollover so nothing gets lost.",
        ],
        vocabulary: [
          { term: "401(k)", meaning: "A retirement account offered through a job." },
          { term: "IRA", meaning: "A retirement account you open yourself." },
          { term: "Roth IRA", meaning: "A retirement account you fund with money that's already been taxed." },
          { term: "Rollover", meaning: "Moving money from one retirement account to another without owing tax." },
        ],
        example: { title: "Tax now or tax later", body: "Sam earns $18,000 while in college and pays very little income tax. A Roth makes sense: pay a small tax now and none later. Sam's mom earns $120,000. She uses a traditional 401(k), skips a 22% tax today, and expects to pay a lower rate when she retires." },
        activity: {
          kind: "order",
          prompt: "You start your first full-time job. Put these steps in a sensible order.",
          first: "What comes first?",
          next: "What's next?",
          items: [
            { text: "Save a small emergency fund", when: "Months 1 and 2", why: "So a flat tire doesn't end up on a card.", hint: "One surprise could undo this if you have no cushion." },
            { text: "Get the full employer match", when: "As soon as you can", why: "It's extra pay. Skipping it leaves money behind.", hint: "Get a small cushion in place before this." },
            { text: "Pay off high-rate debt", when: "Next", why: "A card at 25% costs more than most investments earn.", hint: "There's free money from your job to collect before this." },
            { text: "Put more in a Roth IRA", when: "After the debt", why: "Now your extra money can grow for decades.", hint: "High interest is still eating your money." },
          ],
          ending: "It's a common order, not a law. Your own debts, job and goals might change it.",
        },
        questions: [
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
            id: "retire-1",
            prompt: "You earned $900 this year. What's the most you can put in a Roth IRA?",
            choices: [
              { text: "$7,500", why: "That's the top limit, but you can't put in more than you earned." },
              { text: "$0", why: "Any pay from work counts." },
              { text: "$900", why: "It's your pay or the yearly limit, whichever is less." },
            ],
            answer: 2,
          },
          {
            id: "retire-2",
            prompt: "When do you pay income tax with a Roth IRA?",
            choices: [
              { text: "Before the money goes in", why: "Then withdrawals in retirement are generally tax-free." },
              { text: "Only when you retire", why: "That's a traditional account." },
              { text: "Twice", why: "You pay it once." },
            ],
            answer: 0,
          },
          {
            id: "retire-3",
            prompt: "At 30 you take $5,000 out of a traditional 401(k) for a trip. What will you likely owe?",
            choices: [
              { text: "Nothing, it's your money", why: "It's yours, but you skipped the tax on it." },
              { text: "Income tax plus a $500 penalty", why: "The penalty is 10% before 59½, with a few exceptions." },
              { text: "Only $5", why: "The penalty is a percent." },
            ],
            answer: 1,
          },
          {
            id: "retire-4",
            prompt: "You open an IRA and put in $300. A year later it has earned almost nothing. What might have happened?",
            choices: [
              { text: "IRAs can't grow", why: "They can, once the money is invested." },
              { text: "You never chose an investment", why: "The account is a container. The money may be sitting in cash." },
              { text: "The government took the growth", why: "It doesn't do that." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "build-a-hypothetical-portfolio-challenge",
      title: "Challenge: Build a Practice Mix",
      content: {
        minutes: 8,
        objectives: ["Match a mix of investments to a goal", "Use everything you learned in this unit"],
        explanation: [
          "This is the last stop in this unit. You'll choose a mix for a pretend $10,000, then answer ten questions from across the unit. At the end, you can build your own mix in the portfolio simulator and live through ten made-up years.",
          "A good plan starts with the goal, not with the investment. What is the money for? When will you need it? How would you feel, and what would you do, if it dropped by a third?",
          "Then pick a mix that fits, spread it out, keep the fees low and write down when you'd change it. Nothing here is real money or a recommendation. The point is to practice how to think about it.",
        ],
        vocabulary: [
          { term: "Portfolio", meaning: "All the investments you own, taken together." },
          { term: "Hypothetical", meaning: "Made up for practice." },
        ],
        example: { title: "Meet Riley", body: "Riley is 24, has a steady job, three months of expenses in savings and no card debt. Riley wants to practice with a pretend $10,000 for retirement, about 40 years away. Riley also needs $4,000 for a car next year, and keeps that in savings, separate from the pretend portfolio." },
        activity: {
          kind: "scenario",
          prompt: "Pick a mix for Riley's pretend $10,000. Then a made-up bad year hits: one company −60%, broad stocks −30%, bonds +2%, cash +2%.",
          choices: [
            { text: "90% broad stock fund, 10% bond fund", outcome: "You'd have $7,320. It's a big drop, but the goal is 40 years away. This mix has the most room to grow of the three, if Riley can sit through years like this." },
            { text: "60% broad stock fund, 30% bond fund, 10% cash", outcome: "You'd have $8,280. The fall is smaller and easier to live with. In good years this mix would usually grow more slowly." },
            { text: "100% in one exciting company", outcome: "You'd have $4,000. It would take a 150% gain to get back to $10,000, and one company may never recover." },
          ],
        },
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
        simulator: "portfolio",
      },
    },
  ],
};
