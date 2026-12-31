import type { Section } from "../schema";

export const section2: Section = {
  title: "Make it work harder",
  lessons: [
    {
      slug: "understanding-apy",
      title: "Shop for a Savings Rate",
      content: {
        minutes: 4,
        objectives: ["Explain what APY includes", "Compare two savings accounts fairly"],
        opening: {
          kind: "scenario",
          prompt: "Bank A: \"5% APY!\" Bank B: \"4% APY, no fees.\" You have $500. What do you check?",
          choices: [
            { text: "Nothing, 5% is bigger", outcome: "If Bank A charges $2 a month, the fee eats $24 of your $25." },
            { text: "The fees", outcome: "That's the one that changes the answer most on a small balance." },
            { text: "How long the rate lasts", outcome: "Good thinking. Some high rates are only for new customers or a few months." },
          ],
        },
        explanation: [
          "APY stands for annual percentage yield. It shows how much a balance would grow in one year with compounding included. The plain interest rate leaves compounding out, so the two numbers can differ.",
          "For example, a 4% rate compounded monthly has an APY of about 4.07%. Leave $1,000 there for a year and you'd earn about $40.74, not $40. Banks have to tell you the APY, so you can compare accounts that compound in different ways.",
          "APY doesn't include fees. An account with a high APY and a monthly fee can leave you worse off. Also check if the rate is only for new customers or a few months, and if you need a certain balance to get it. For loans you'll see APR instead, which is what borrowing costs you per year. With APR, lower is better.",
        ],
        vocabulary: [
          { term: "APY", meaning: "Annual percentage yield: one year of growth, with compounding included." },
          { term: "APR", meaning: "Annual percentage rate: the yearly cost of borrowing." },
        ],
        example: { title: "Sam reads past the big number", body: "Sam has $500 to save. Bank A advertises 5% APY, but charges $2 a month unless you keep $1,000 there. Bank B pays 4% APY with no fee. In a year, Bank A would pay about $25 and charge $24, so Sam would keep about $1. Bank B would pay $20, and Sam would keep all of it." },
        activity: {
          kind: "sort",
          prompt: "Does the APY already include it?",
          buckets: ["Included in APY", "Check separately"],
          items: [
            { text: "How often interest compounds", bucket: 0, why: "That's what makes APY different from the plain interest rate." },
            { text: "A $5 monthly fee", bucket: 1, why: "APY counts interest only. Subtract the fees yourself." },
            { text: "The yearly interest rate", bucket: 0, why: "APY starts with the rate, then adds the effect of compounding." },
            { text: "What the rate drops to after a 3-month offer", bucket: 1, why: "Read the details. The big number may be the offer, so ask what you'd earn afterward." },
          ],
        },
        questions: [
          {
            id: "apy-1",
            prompt: "What does APY include that a plain interest rate doesn't?",
            choices: [
              { text: "Monthly fees", why: "Neither number includes fees, so check them separately." },
              { text: "Taxes", why: "Neither number includes taxes." },
              { text: "Compounding", why: "It shows a full year of growth, with interest on interest." },
            ],
            answer: 2,
          },
          {
            id: "apy-2",
            prompt: "Neither account has fees or special conditions. Which pays more: 3.9% APY compounded daily, or 4.0% APY compounded yearly?",
            choices: [
              { text: "The 4.0% APY account", why: "APY already includes compounding, so the higher APY wins." },
              { text: "The 3.9% APY account, because daily is more often", why: "The daily compounding is already counted in the 3.9%." },
              { text: "You can't tell without knowing both plain interest rates", why: "Comparing without that extra math is what APY is for." },
            ],
            answer: 0,
          },
          {
            id: "apy-3",
            prompt: "You leave $1,000 in an account at 3% APY for a year. The fee is $4 a month. What happens to your balance?",
            choices: [
              { text: "It grows by about $30", why: "That leaves out the fees, which add up to $48." },
              { text: "It drops by about $18", why: "About $30 of interest minus $48 in fees." },
              { text: "It grows by about $26", why: "That subtracts only one month of fees. There are 12." },
            ],
            answer: 1,
          },
          {
            id: "apy-4",
            prompt: "An ad says \"6% APY!\" What's the smartest next step?",
            choices: [
              { text: "Open it before the offer runs out", why: "Hurrying is how people miss the conditions." },
              { text: "Skip it, because any high rate is a scam", why: "Some are real. Check that the bank is insured and read the details." },
              { text: "Look for fees, limits and an end date", why: "The rate may cover only a small balance or a few months." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "cds-and-money-market-accounts",
      title: "CDs and Money Market Accounts",
      content: {
        minutes: 4,
        objectives: ["Compare savings accounts, CDs and money market accounts", "Pick one by when you need the money"],
        opening: {
          kind: "scenario",
          prompt: "You have $1,000 for a car you'll buy in a year. A bank offers more interest if you promise not to touch it for 12 months. Deal?",
          choices: [
            { text: "Yes", outcome: "You earn more, and the rate can't drop. If you need the money early, you'll pay a penalty." },
            { text: "No, I might need it", outcome: "You keep the freedom to use it. The rate is probably lower, and it can change." },
            { text: "Half and half", outcome: "Half earns more, and half stays easy to reach. Plenty of people do this." },
          ],
        },
        explanation: [
          "A certificate of deposit, or CD, is a deal: you leave money for a set time, such as 6 months or 2 years, and the bank usually pays a fixed rate. Take it out early and you'll normally pay a penalty, often some months of interest.",
          "A money market account is a savings account that often pays more for a bigger balance, and may let you write a few checks or use a card. Its rate can change. At an insured bank, both it and a CD are covered by the FDIC, up to the limit.",
          "Watch the names. A money market fund is an investment, not a deposit, so the FDIC doesn't cover it. When a CD ends, many banks put the money straight into a new one. Mark the date so you can choose.",
        ],
        vocabulary: [
          { term: "CD", meaning: "A certificate of deposit: savings you leave alone for a set time at a set rate." },
          { term: "Maturity date", meaning: "The day a CD ends and you can take the money with no penalty." },
          { term: "Money market account", meaning: "A savings account that may pay more for a bigger balance and allow a few checks." },
          { term: "Early withdrawal penalty", meaning: "What you pay for taking money out of a CD before it ends." },
        ],
        example: { title: "Tomas breaks a CD", body: "Tomas puts $2,000 in a one-year CD at 4%, which would pay $80. After six months his car needs work, and he takes the money out. He has earned about $40, and the penalty is three months of interest, about $20. He ends up with about $2,020. His $500 emergency fund would have saved him the trouble, if he'd had one." },
        activity: {
          kind: "sort",
          prompt: "Where does this money fit best?",
          buckets: ["Savings account", "CD"],
          items: [
            { text: "$600 for emergencies", bucket: 0, why: "You can't plan the date, so keep it easy to reach." },
            { text: "$1,500 for tuition due in exactly 12 months", bucket: 1, why: "You know the date and won't need it before then." },
            { text: "$200 you add to every week", bucket: 0, why: "Most CDs don't let you add money after you open them." },
            { text: "$3,000 for a move two years from now, and you worry rates will fall", bucket: 1, why: "A CD can lock in today's rate for the whole time." },
          ],
        },
        questions: [
          {
            id: "cd-1",
            prompt: "You put $1,000 in a one-year CD at 5%. How much interest do you earn if you leave it alone?",
            choices: [
              { text: "$5", why: "That's half a percent." },
              { text: "$500", why: "That's 50%." },
              { text: "$50", why: "$1,000 × 0.05 = $50." },
            ],
            answer: 2,
          },
          {
            id: "cd-2",
            prompt: "Why does a bank often pay more on a CD?",
            choices: [
              { text: "It can count on having the money for a set time", why: "You give up easy access, and that's worth something to the bank." },
              { text: "CDs are riskier than savings", why: "At an insured bank, both are covered up to the limit." },
              { text: "CDs are for rich people", why: "Some start at $500 or less." },
            ],
            answer: 0,
          },
          {
            id: "cd-3",
            prompt: "Your CD ends on Friday, and you do nothing. What often happens?",
            choices: [
              { text: "The bank closes your account and keeps the money", why: "It's still yours." },
              { text: "It renews into a new CD", why: "Then you'd pay a penalty to get out. You usually have a few days to change your mind." },
              { text: "The rate doubles", why: "No bank does that." },
            ],
            answer: 1,
          },
          {
            id: "cd-4",
            prompt: "Which one isn't covered by deposit insurance?",
            choices: [
              { text: "A CD at an insured bank", why: "It's a deposit, so it's covered." },
              { text: "A money market fund", why: "It's an investment. A money market account at a bank is different." },
              { text: "A money market account at an insured bank", why: "It's a deposit, so it's covered." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "the-shrinking-dollar",
      title: "The Shrinking Dollar",
      content: {
        minutes: 4,
        objectives: ["Explain what inflation does to savings", "Tell if a raise or a savings rate keeps up with prices"],
        opening: {
          kind: "scenario",
          prompt: "You find $20 your grandfather hid in a book 40 years ago. What did he lose by leaving it there?",
          choices: [
            { text: "Nothing, it's still $20", outcome: "The number is the same. What it buys is much smaller." },
            { text: "What it could buy", outcome: "Right. Prices rose while it sat still. Interest could have helped it keep up." },
            { text: "It's worth more, because it's old", outcome: "Only a rare bill is. Most old $20 bills are worth $20." },
          ],
        },
        explanation: [
          "Inflation is a rise in prices in general, not just for one thing. If it's 3% this year, what cost $100 now costs about $103. The government tracks it with the Consumer Price Index, which follows the cost of a big basket of things people buy.",
          "So compare your money with prices. If savings pay 2% and prices rise 3%, your balance grows but buys a bit less. That gap is your real return: about −1%. The same goes for pay. A 2% raise in a 3% year is a small cut in what you can buy.",
          "You can't stop inflation, but you can plan for it. Shop for a good savings rate, keep only what you need in cash, and expect long-term goals to cost more by the time you get there. Money you won't need for many years may need to grow faster than savings can.",
        ],
        vocabulary: [
          { term: "Inflation", meaning: "A general rise in prices, which means each dollar buys less." },
          { term: "Consumer Price Index (CPI)", meaning: "A measure of how the prices of common goods and services change." },
          { term: "Real return", meaning: "What you earn after taking away inflation." },
          { term: "Purchasing power", meaning: "How much your money can buy." },
        ],
        example: { title: "Amira's raise", body: "Amira earned $15.00 an hour last year. She got a raise to $15.30, which is 2%. But rent, food and gas went up about 4%. To buy the same things, she'd need $15.60. She has a bigger number on her check, and it buys less." },
        activity: {
          kind: "spot",
          prompt: "What happened to prices?",
          title: "The same shopping list, ten years apart",
          lines: [
            { text: "Loaf of bread", value: "$2.00 → $2.50", about: "It rose 50 cents on $2.00, which is 25%." },
            { text: "Movie ticket", value: "$8.00 → $12.00", about: "It rose $4 on $8, which is 50%." },
            { text: "Basic TV", value: "$300 → $210", about: "It fell $90. Some things get cheaper even when most prices rise." },
            { text: "Bus fare", value: "$2.00 → $2.20", about: "It rose 20 cents on $2.00, which is 10%." },
            { text: "Whole list", value: "$400 → $500", about: "It rose $100 on $400, or 25% over ten years." },
          ],
          finds: [
            { ask: "Which single item went up by the biggest percent?", line: 1 },
            { ask: "Which one got cheaper?", line: 2 },
            { ask: "You had $400 in a drawer all ten years. Which line shows why it isn't enough now?", line: 4 },
          ],
          ending: "Inflation is about the whole list, not one price. The prices here are made up, but the pattern is real: some rise fast, some slowly, and a few fall.",
        },
        questions: [
          {
            id: "inflation-1",
            prompt: "Prices rise 4%. About what will a $50 cart of groceries cost?",
            choices: [
              { text: "$54", why: "That's an 8% rise." },
              { text: "$52", why: "$50 × 0.04 = $2." },
              { text: "$50", why: "Prices went up, so it costs more." },
            ],
            answer: 1,
          },
          {
            id: "inflation-2",
            prompt: "Your savings pay 4%, and inflation is 3%. What's your real return?",
            choices: [
              { text: "About 1%", why: "You're a little ahead of prices." },
              { text: "About 7%", why: "Take inflation away. Don't add it." },
              { text: "4%", why: "That's before prices are counted." },
            ],
            answer: 0,
          },
          {
            id: "inflation-3",
            prompt: "Gas jumps in price, but everything else stays the same. Is that inflation?",
            choices: [
              { text: "Yes, any price rise is", why: "Inflation means prices in general." },
              { text: "Yes, if it lasts a week", why: "Time isn't the test." },
              { text: "Not by itself", why: "It's one price. If it spreads to many others, that's inflation." },
            ],
            answer: 2,
          },
          {
            id: "inflation-4",
            prompt: "You're saving for college in ten years. What does inflation mean for your target?",
            choices: [
              { text: "Aim higher than today's price", why: "It will probably cost more by then." },
              { text: "Aim lower", why: "Prices rarely fall in general." },
              { text: "Nothing changes", why: "Ten years of small rises add up." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "sharing-money-with-someone",
      title: "Sharing Money With Someone",
      content: {
        minutes: 4,
        objectives: ["Know the risks of a joint account", "Agree on money before it becomes a fight"],
        opening: {
          kind: "scenario",
          prompt: "You and a friend are getting an apartment. How do you handle the bills?",
          choices: [
            { text: "One person pays, the other pays them back", outcome: "It's simple until someone pays late. Then one of you is covering for both." },
            { text: "Open a joint account just for bills", outcome: "You both put in the same amount. Either of you can take out all of it, so trust matters." },
            { text: "Split each bill in an app", outcome: "Everyone sees who owes what. The company still blames whoever's name is on the bill." },
          ],
        },
        explanation: [
          "People share money with parents, roommates and partners. It goes better when you talk first. Ask four things: what do we pay together, how do we split it, what happens if someone can't pay, and how do we end it?",
          "A split doesn't have to be even. If one person earns $3,000 and the other $2,000, paying 60% and 40% may feel fairer than half each. What matters is that you both agree.",
          "Know what your name means. In a joint account, either person can usually take out everything, and one person's debts can put it at risk. If both names are on a lease, the landlord can ask either of you for all of the rent. Many couples keep a shared account for bills and separate ones for the rest.",
        ],
        vocabulary: [
          { term: "Joint account", meaning: "A bank account owned by two or more people, who can each use all of it." },
          { term: "Financial values", meaning: "What matters most to you when you spend, save or give." },
          { term: "Shared expense", meaning: "A cost that two or more people have agreed to pay together." },
        ],
        example: { title: "Sixty-forty", body: "Mei takes home $3,000 a month, and her partner Cal takes home $2,000. Shared bills are $1,500. Half each would be $750, which is a quarter of Mei's pay but more than a third of Cal's. They go with 60/40: Mei pays $900 and Cal pays $600. Each is putting in 30% of their pay." },
        activity: {
          kind: "sort",
          prompt: "Good idea, or asking for trouble?",
          buckets: ["Good idea", "Trouble"],
          items: [
            { text: "Writing down who pays which bill before you move in", bucket: 0, why: "It takes ten minutes and prevents most arguments." },
            { text: "Putting all your savings in an account with someone you met last month", bucket: 1, why: "They could take out every dollar, and the bank would allow it." },
            { text: "Telling your partner about a $4,000 debt before you get a place", bucket: 0, why: "It's hard to say, but it affects both of you." },
            { text: "Hiding purchases from the person you share bills with", bucket: 1, why: "The bill shows up sooner or later, and so does the lost trust." },
          ],
        },
        questions: [
          {
            id: "sharing-1",
            prompt: "Two roommates are both on a $1,400 lease. One moves out and stops paying. What can the landlord do?",
            choices: [
              { text: "Only ask for half", why: "Not if you both signed for the whole rent." },
              { text: "Nothing until the lease ends", why: "Rent is still due each month." },
              { text: "Ask the one who stayed for all of it", why: "On many shared leases, each person is responsible for the full amount." },
            ],
            answer: 2,
          },
          {
            id: "sharing-2",
            prompt: "Who can usually take money out of a joint account?",
            choices: [
              { text: "Either owner, up to all of it", why: "So share one only with someone you trust." },
              { text: "Only the person who put it in", why: "The bank doesn't track whose dollar it is." },
              { text: "Both, but only together", why: "A few accounts need two signatures. Most don't." },
            ],
            answer: 0,
          },
          {
            id: "sharing-3",
            prompt: "Ana earns $2,400 and Bo earns $1,600. They split $1,000 of bills by income. What does Ana pay?",
            choices: [
              { text: "$500", why: "That's an even split." },
              { text: "$600", why: "She earns 60% of their $4,000, so she pays 60%." },
              { text: "$240", why: "That's 10% of her pay." },
            ],
            answer: 1,
          },
          {
            id: "sharing-4",
            prompt: "You love to save, and your partner loves to travel. What's a good first step?",
            choices: [
              { text: "Keep it secret and hope", why: "It will come up with the first big bill." },
              { text: "Talk about your goals and set an amount for each", why: "You can fund both when you plan together." },
              { text: "Let whoever earns more decide", why: "You both live with the result." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "build-your-savings-plan-challenge",
      title: "Challenge: Reach One Goal",
      content: {
        minutes: 8,
        objectives: ["Build a monthly plan that reaches two savings goals", "Use everything you learned in this unit"],
        explanation: [
          "This is the last stop in this unit. You'll build a savings plan for a student with a part-time job, then answer nine questions from across the unit.",
          "A savings plan answers four questions. How much do you need? When do you need it? Where will you keep it? How will the money get there?",
          "Take each target and divide it by the number of months. Cover the bills first, then both goals, and leave a cushion in checking so an automatic transfer can't overdraw the account.",
        ],
        vocabulary: [
          { term: "Savings plan", meaning: "A target, a date, an account and a regular amount." },
          { term: "Cushion", meaning: "Extra money left in checking so a payment doesn't overdraw it." },
        ],
        example: { title: "Meet Nadia", body: "Nadia is 17, lives at home and takes home $600 a month from a bakery. She has two goals for the next six months: a $600 emergency fund and $720 for a laptop. That's $100 a month for the first and $120 for the second. She pays for her own phone, bus rides and lunches." },
        activity: {
          kind: "allocate",
          prompt: "Build Nadia's plan. Give all $600 a job.",
          income: 600,
          categories: [
            { name: "Phone", min: 40, why: "Her share of the family plan is $40." },
            { name: "Bus rides", min: 60, why: "Getting to school and work costs about $60." },
            { name: "Lunches", min: 80, why: "About $20 a week, or $80 for four weeks." },
            { name: "Emergency fund", min: 100, why: "$600 ÷ 6 months = $100." },
            { name: "Laptop", min: 120, why: "$720 ÷ 6 months = $120." },
            { name: "Checking cushion", min: 30, why: "At least $30 stays put, so a payment can't overdraw the account." },
            { name: "Fun", min: 0, why: "Nothing is required, but a plan with some fun is easier to keep." },
          ],
        },
        questions: [
          {
            id: "u2-challenge-1",
            prompt: "Nadia wants $720 for a laptop in six months. Then she learns she needs it in four. How much a month does that take?",
            choices: [
              { text: "$120", why: "That's the six-month plan. She has two fewer months now." },
              { text: "$180", why: "$720 ÷ 4 months = $180." },
              { text: "$240", why: "That would get her there in three months." },
            ],
            answer: 1,
          },
          {
            id: "u2-challenge-2",
            prompt: "Where should Nadia keep her emergency fund?",
            choices: [
              { text: "In checking, so she can tap to spend it", why: "It would be easy to spend by accident and earn little or nothing." },
              { text: "In stocks, so it can grow", why: "Prices could be down on the day she needs the money." },
              { text: "In an insured savings account", why: "It's protected, it earns interest, and she can still reach it." },
            ],
            answer: 2,
          },
          {
            id: "u2-challenge-3",
            prompt: "Bank A pays 4% APY and charges $2 a month. Bank B pays 3% APY with no fee. Nadia leaves $600 there for a year. Which is better?",
            choices: [
              { text: "Bank B, by about $18", why: "B pays $18. A pays about $24 and charges $24, so nothing is left." },
              { text: "Bank A, because its APY is higher", why: "Its $24 of fees cancel out about $24 of interest." },
              { text: "Neither, since banks don't pay interest on small balances", why: "Many do. Check if there's a minimum balance." },
            ],
            answer: 0,
          },
          {
            id: "ssa-challenge-1",
            prompt: "Nadia's laptop fund earns 3%, and laptop prices rise 3% this year. What happened to what her money can buy?",
            choices: [
              { text: "It grew by 3%", why: "Prices grew just as much." },
              { text: "It stayed about the same", why: "3% earned minus 3% inflation is about zero." },
              { text: "It fell by 6%", why: "The two cancel out. They don't add." },
            ],
            answer: 1,
          },
          {
            id: "u2-challenge-5",
            prompt: "When should Nadia schedule her automatic transfer to savings?",
            choices: [
              { text: "The day before payday", why: "Her balance is lowest then, so an overdraft is more likely." },
              { text: "Just after payday", why: "The money is there, and it's saved before she can spend it." },
              { text: "On a different day each month", why: "She'd have to keep changing it, and some days her balance will be low." },
            ],
            answer: 1,
          },
          {
            id: "ssa-challenge-2",
            prompt: "Nadia might need her emergency fund any day. Which is a poor place for it?",
            choices: [
              { text: "An insured savings account", why: "It's safe and easy to reach." },
              { text: "An insured money market account", why: "It's easy to reach, and it may pay a bit more." },
              { text: "A two-year CD", why: "She'd pay a penalty to take it out early." },
            ],
            answer: 2,
          },
          {
            id: "u2-challenge-8",
            prompt: "Nadia leaves $1,000 alone at 4%, compounded once a year. How much does she have after two years?",
            choices: [
              { text: "$1,081.60", why: "$1,040 after year 1, then 4% of $1,040 adds $41.60." },
              { text: "$1,080", why: "That's simple interest. Her first $40 earns interest too." },
              { text: "$1,040", why: "That's after one year." },
            ],
            answer: 0,
          },
          {
            id: "u2-challenge-9",
            prompt: "In month three, Nadia spends $150 of her emergency fund to fix her glasses. What should she do now?",
            choices: [
              { text: "Give up on both goals", why: "The fund did its job. She only needs to adjust the plan." },
              { text: "Refill the fund, even if the laptop takes longer", why: "Another surprise could come. Laptop plans can move by a month or two." },
              { text: "Use a credit card for the next surprise", why: "That could mean paying interest. A refilled fund avoids it." },
            ],
            answer: 1,
          },
          {
            id: "ssa-challenge-3",
            prompt: "Nadia's cousin suggests one joint account for both of their savings. What should Nadia know?",
            choices: [
              { text: "Her cousin could take out all of it", why: "Either owner usually can." },
              { text: "The bank would keep their money apart", why: "It's one balance." },
              { text: "Joint accounts can't earn interest", why: "They can." },
            ],
            answer: 0,
          },
        ],
      },
    },
  ],
  simulation: { slug: "set-some-aside-simulation-2", title: "Time Machine" },
};
