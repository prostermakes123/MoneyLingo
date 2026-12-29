import type { Section } from "../schema";

export const section3: Section = {
  title: "How savings grow",
  lessons: [
    {
      slug: "what-is-interest",
      title: "What Is Interest?",
      content: {
        minutes: 4,
        objectives: ["Explain why banks pay interest", "Work out one year of interest on savings"],
        explanation: [
          "Interest is the price of using someone else's money. When you save, the bank uses your money to make loans, so it pays you. When you borrow, you're using the lender's money, so you pay.",
          "The amount depends on a rate, written as a percent for one year. To find a year of interest, multiply the money by the rate. At 3%, $200 earns $200 × 0.03 = $6. To turn a percent into a decimal, divide it by 100.",
          "Most savings accounts have a variable rate, which means the bank can raise or lower it at any time. Rates also differ a lot between banks, so it's worth comparing. The rates in these lessons are made up to keep the math clear.",
        ],
        vocabulary: [
          { term: "Interest", meaning: "Money paid for the use of someone else's money." },
          { term: "Principal", meaning: "The amount you first save or borrow, before any interest." },
          { term: "Variable rate", meaning: "An interest rate that can change over time." },
        ],
        example: {
          title: "Amara's two rates",
          body: "Amara has $400 in savings that pays 3% a year. If she leaves it alone, she earns $12. Her cousin borrows $400 on a credit card that charges 24% a year. If he owed the full $400 all year, the interest would be about $96. It's the same $400, but one of them gets paid and the other one pays.",
        },
        activity: {
          kind: "sort",
          prompt: "Do you earn interest or pay it?",
          buckets: ["You earn it", "You pay it"],
          items: [
            { text: "You keep $300 in a savings account", bucket: 0, why: "The bank is using your money, so it pays you." },
            { text: "You take out a loan to buy a used car", bucket: 1, why: "You're using the lender's money." },
            { text: "You put $500 in a certificate of deposit at a credit union", bucket: 0, why: "You're the one supplying the money, so you earn." },
            { text: "You pay only part of a credit card bill", bucket: 1, why: "The part you didn't pay is money you still owe, and it's charged interest." },
          ],
        },
        questions: [
          {
            id: "interest-1",
            prompt: "Why does a bank pay you interest on savings?",
            choices: [
              { text: "The government makes every bank pay the same rate", why: "Each bank picks its own rate, which is why comparing helps." },
              { text: "It uses your money to make loans", why: "Interest is what the bank pays you for that use." },
              { text: "It's a prize for opening an account", why: "Some banks offer a sign-up bonus, but interest is paid for as long as you save." },
            ],
            answer: 1,
          },
          {
            id: "interest-2",
            prompt: "You save $600 at 2% a year. How much interest do you earn in one year?",
            choices: [
              { text: "$12", why: "$600 × 0.02 = $12." },
              { text: "$120", why: "That's 20%. As a decimal, 2% is 0.02, not 0.2." },
              { text: "$1,200", why: "That multiplies by 2. Divide the percent by 100 first." },
            ],
            answer: 0,
          },
          {
            id: "interest-3",
            prompt: "You deposit $250 and earn $5 of interest. Which part is the principal?",
            choices: [
              { text: "$255", why: "That's your new balance: principal plus interest." },
              { text: "$5", why: "That's the interest." },
              { text: "$250", why: "Principal is the amount you started with." },
            ],
            answer: 2,
          },
          {
            id: "interest-4",
            prompt: "Your savings account has a variable rate of 4%. What does that tell you?",
            choices: [
              { text: "You'll earn 4% for as long as you keep the account", why: "Only a fixed rate stays put, and usually just for a set time." },
              { text: "The rate can go up or down later", why: "Check it now and then, and compare if it drops." },
              { text: "Your balance could drop because of the rate", why: "A lower rate means you earn less. It doesn't take away money you've saved." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "simple-interest-explained",
      title: "Simple Interest Explained",
      content: {
        minutes: 4,
        objectives: ["Use the simple interest formula", "Find the total after interest is added"],
        explanation: [
          "Simple interest is worked out on the principal only. The interest you've already earned doesn't earn anything itself, so you get the same amount every year.",
          "The formula is interest = principal × rate × time. Write the rate as a decimal and the time in years. For $500 at 4% for 3 years, that's $500 × 0.04 × 3 = $60.",
          "Watch the time. Six months is half a year, so use 0.5. And remember that the formula gives you only the interest. To find the total, add the principal back: $500 + $60 = $560.",
        ],
        vocabulary: [
          { term: "Simple interest", meaning: "Interest worked out on the principal only." },
          { term: "Rate", meaning: "The percent charged or paid for one year." },
        ],
        example: {
          title: "Diego's laptop loan",
          body: "Diego borrows $600 from his aunt for a laptop. They agree on 5% simple interest, all paid back at the end of 2 years. The interest is $600 × 0.05 × 2 = $60, so he'll owe $660. If he waited a third year, he'd owe another $30, the same as each year before.",
        },
        activity: {
          kind: "sort",
          prompt: "How much simple interest is it?",
          buckets: ["$10", "$20", "$40"],
          items: [
            { text: "$200 at 5% for 2 years", bucket: 1, why: "$200 × 0.05 × 2 = $20." },
            { text: "$1,000 at 2% for 6 months", bucket: 0, why: "Six months is 0.5 years: $1,000 × 0.02 × 0.5 = $10." },
            { text: "$400 at 10% for 1 year", bucket: 2, why: "$400 × 0.10 × 1 = $40." },
            { text: "$100 at 4% for 5 years", bucket: 1, why: "$100 × 0.04 × 5 = $20." },
          ],
        },
        questions: [
          {
            id: "simple-interest-1",
            prompt: "What does simple interest use to work out each year's interest?",
            choices: [
              { text: "The principal only", why: "That's why the interest is the same every year." },
              { text: "The principal plus all the interest so far", why: "That's compound interest, which comes next." },
              { text: "Only the interest from last year", why: "It always goes back to the amount you started with." },
            ],
            answer: 0,
          },
          {
            id: "simple-interest-2",
            prompt: "You save $300 at 4% simple interest for 2 years. How much interest do you earn?",
            choices: [
              { text: "$12", why: "That's one year. Multiply by 2 years." },
              { text: "$324", why: "That's the total. The question asks for the interest." },
              { text: "$24", why: "$300 × 0.04 × 2 = $24." },
            ],
            answer: 2,
          },
          {
            id: "simple-interest-3",
            prompt: "You borrow $800 at 6% simple interest for 1 year. How much do you pay back in total?",
            choices: [
              { text: "$48", why: "That's only the interest. You also return the $800." },
              { text: "$848", why: "$800 × 0.06 = $48 of interest, plus the $800 you borrowed." },
              { text: "$806", why: "That adds $6. The rate is 6 percent, not 6 dollars." },
            ],
            answer: 1,
          },
          {
            id: "simple-interest-4",
            prompt: "Which number do you use for a time of 3 months?",
            choices: [
              { text: "3", why: "That would mean 3 years." },
              { text: "0.3", why: "A year has 12 months, not 10." },
              { text: "0.25", why: "3 ÷ 12 = 0.25 of a year." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "compound-interest-explained",
      title: "Compound Interest Explained",
      content: {
        minutes: 5,
        objectives: ["Explain how interest can earn interest", "Compare simple and compound growth"],
        explanation: [
          "With compound interest, the interest you earn is added to your balance. Next time, you earn interest on the bigger balance. In other words, your interest earns interest.",
          "Say you save $1,000 at 5%, added once a year. After year 1 you have $1,050. In year 2 you earn 5% of $1,050, which is $52.50, so you have $1,102.50. Simple interest would have paid $50 both years.",
          "Most savings accounts compound daily or monthly, which adds a little more than once a year does. Compounding also works against you. On many credit cards, unpaid interest is added to what you owe, and then you're charged interest on that too.",
        ],
        vocabulary: [
          { term: "Compound interest", meaning: "Interest worked out on the principal plus the interest already added." },
          { term: "Compounding", meaning: "Adding interest to the balance so that it earns interest too." },
        ],
        example: {
          title: "The same $1,000, two ways",
          body: "Lena imagines leaving $1,000 alone at 5% for 30 years. With simple interest she'd get $50 a year and end with $2,500. With interest compounded once a year she'd end with about $4,322. After 2 years the two were only $2.50 apart. The gap comes from giving it time.",
        },
        activity: {
          kind: "sort",
          prompt: "Is it simple or compound?",
          buckets: ["Simple", "Compound"],
          items: [
            { text: "Earns exactly $20 every year on $400", bucket: 0, why: "The same amount each year means only the principal earns." },
            { text: "Earns $20 the first year and $21 the next, with no new deposits", bucket: 1, why: "The first $20 joined the balance and earned $1 of its own." },
            { text: "A savings account adds interest to your balance each month", bucket: 1, why: "Each month starts from a slightly bigger balance." },
            { text: "A family loan charges 5% of the original amount each year", bucket: 0, why: "It always goes back to the original amount." },
          ],
        },
        simulator: "compound-interest",
        questions: [
          {
            id: "compound-interest-1",
            prompt: "What makes compound interest different from simple interest?",
            choices: [
              { text: "It always has a higher rate", why: "The rate can be the same. What differs is the amount the rate is applied to." },
              { text: "Your interest earns interest too", why: "Interest joins the balance, and the next round is worked out on the bigger number." },
              { text: "It's only for borrowing", why: "It applies to both savings and debt." },
            ],
            answer: 1,
          },
          {
            id: "compound-interest-2",
            prompt: "You save $100 at 10%, compounded once a year. How much do you have after 2 years?",
            choices: [
              { text: "$120", why: "That's simple interest: $10 each year." },
              { text: "$110", why: "That's after 1 year." },
              { text: "$121", why: "$110 after year 1, then 10% of $110 adds $11." },
            ],
            answer: 2,
          },
          {
            id: "compound-interest-3",
            prompt: "Two accounts pay the same rate and have no fees. One compounds monthly and one compounds yearly. Which earns more over a year?",
            choices: [
              { text: "The monthly one, by a little", why: "Interest joins the balance sooner. The difference is usually small." },
              { text: "The yearly one, because it pays in one big amount", why: "Until it's added, that interest isn't earning anything." },
              { text: "They earn exactly the same amount", why: "They would with simple interest. Compounding more often adds a bit." },
            ],
            answer: 0,
          },
          {
            id: "compound-interest-4",
            prompt: "How can compounding hurt you?",
            choices: [
              { text: "It can shrink your savings balance", why: "Interest adds to savings. Fees and withdrawals are what shrink them." },
              { text: "It makes unpaid debt grow faster", why: "Interest is charged on the interest you didn't pay." },
              { text: "It can't, because it only applies to money you save", why: "Many credit cards compound the balance you owe." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "how-time-affects-your-savings",
      title: "How Time Affects Your Savings",
      content: {
        minutes: 4,
        objectives: ["Explain why starting early helps", "Estimate how long money takes to double"],
        explanation: [
          "Compound growth starts slowly and speeds up, because each year's interest is worked out on a bigger balance. That means the early years matter: they give your money more rounds of growth.",
          "The rule of 72 is a quick way to estimate it. Divide 72 by the yearly rate, and you get about how many years money takes to double. At 4%, that's 72 ÷ 4 = 18 years. At 6%, it's 12.",
          "Growth isn't the whole story. Prices usually rise over time, so $100 will likely buy less in 18 years than it does today. And for a goal that's only a year or two away, how much you put in matters far more than the rate.",
        ],
        vocabulary: [
          { term: "Rule of 72", meaning: "72 divided by the yearly rate is about how many years money takes to double." },
          { term: "Inflation", meaning: "A general rise in prices, which means each dollar buys less." },
        ],
        example: {
          title: "Maya and Jonah",
          body: "Maya saves $50 a month from age 16 to 26, then stops and leaves it alone. Jonah does exactly the same from 26 to 36. Each puts in $6,000. If both earn a steady 4%, compounded monthly, Maya has about $16,400 at age 46 and Jonah has about $11,000. The only difference is that Maya's money had 10 more years.",
        },
        activity: {
          kind: "scenario",
          prompt: "You're 16 and can save $20 a month. When do you start?",
          choices: [
            { text: "Start now with $20 a month", outcome: "At a steady 4%, you'd have about $1,330 when you turn 21. You put in $1,200 of that, and it's there if something comes up." },
            { text: "Wait until 18, then save $20 a month", outcome: "At a steady 4%, you'd have about $760 when you turn 21. You put in $720. Most of the gap is the $480 you didn't save in those two years." },
            { text: "Wait until 18, then save $35 a month to catch up", outcome: "At a steady 4%, you'd have about $1,340 when you turn 21. You can catch up, but you put in $1,260 instead of $1,200, and each month is harder to afford." },
          ],
        },
        questions: [
          {
            id: "savings-time-1",
            prompt: "About how long does money take to double at 3% a year?",
            choices: [
              { text: "3 years", why: "That's the rate. Divide 72 by it." },
              { text: "24 years", why: "72 ÷ 3 = 24." },
              { text: "72 years", why: "72 is the number you divide, not the answer." },
            ],
            answer: 1,
          },
          {
            id: "savings-time-2",
            prompt: "Why does compound growth speed up over time?",
            choices: [
              { text: "The bank raises your rate each year you stay", why: "Banks don't usually reward you this way. Growth speeds up even at the same rate." },
              { text: "You're charged fewer fees as you get older", why: "Fees depend on the account, not on compounding." },
              { text: "The same rate applies to a bigger balance", why: "4% of $2,000 is twice as much as 4% of $1,000." },
            ],
            answer: 2,
          },
          {
            id: "savings-time-3",
            prompt: "Ana and Ben each save $1,000 at the same rate. Ana starts 10 years earlier, and neither touches it. Who has more when Ben's money has been in for 10 years?",
            choices: [
              { text: "Ana, because her money had more time", why: "Hers has been growing for 20 years, and his for 10." },
              { text: "Ben, because his deposit is newer", why: "New money doesn't grow faster. It has simply had less time." },
              { text: "Neither, because they put in the same amount", why: "They put in the same, but Ana's had more rounds of compounding." },
            ],
            answer: 0,
          },
          {
            id: "savings-time-4",
            prompt: "You need $600 for a trip in one year. What will help you most?",
            choices: [
              { text: "Finding an account that pays 1% more", why: "On $600 that adds $6 at most in a year. It's nice, but it won't pay for the trip." },
              { text: "Saving $50 every month", why: "$50 × 12 = $600. Over a short time, deposits do nearly all the work." },
              { text: "Waiting for compounding to speed up", why: "That takes many years. You only have one." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "understanding-apy",
      title: "Understanding APY",
      content: {
        minutes: 4,
        objectives: ["Explain what APY includes", "Compare two savings accounts fairly"],
        explanation: [
          "APY stands for annual percentage yield. It shows how much a balance would grow in one year with compounding included. The plain interest rate leaves compounding out, so the two numbers can differ.",
          "For example, a 4% rate compounded monthly has an APY of about 4.07%. Leave $1,000 there for a year and you'd earn about $40.74, not $40. Banks have to tell you the APY, so you can compare accounts that compound in different ways.",
          "APY doesn't include fees. An account with a high APY and a monthly fee can leave you worse off. Also check if the rate is only for new customers or a few months, and if you need a certain balance to get it. For loans you'll see APR instead, which is what borrowing costs you per year. With APR, lower is better.",
        ],
        vocabulary: [
          { term: "APY", meaning: "Annual percentage yield: one year of growth, with compounding included." },
          { term: "APR", meaning: "Annual percentage rate: the yearly cost of borrowing." },
        ],
        example: {
          title: "Sam reads past the big number",
          body: "Sam has $500 to save. Bank A advertises 5% APY, but charges $2 a month unless you keep $1,000 there. Bank B pays 4% APY with no fee. In a year, Bank A would pay about $25 and charge $24, so Sam would keep about $1. Bank B would pay $20, and Sam would keep all of it.",
        },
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
  ],
  checkpoint: [
    {
      id: "u2c3-1",
      prompt: "Who pays interest on a savings account?",
      choices: [
        { text: "You pay the bank for keeping your money safe", why: "You might pay a fee, but interest goes the other way." },
        { text: "The bank pays you", why: "It's using your money, so it pays you for it." },
        { text: "The government pays both of you", why: "Interest on savings comes from the bank." },
      ],
      answer: 1,
    },
    {
      id: "u2c3-2",
      prompt: "You save $700 at 3% a year. How much interest do you earn in one year?",
      choices: [
        { text: "$2.10", why: "That uses 0.3%. As a decimal, 3% is 0.03." },
        { text: "$210", why: "That's 30%. As a decimal, 3% is 0.03." },
        { text: "$21", why: "$700 × 0.03 = $21." },
      ],
      answer: 2,
    },
    {
      id: "u2c3-3",
      prompt: "You borrow $500 at 8% simple interest for 6 months. How much interest do you owe?",
      choices: [
        { text: "$20", why: "$500 × 0.08 × 0.5 = $20." },
        { text: "$40", why: "That's a full year. Six months is 0.5 years." },
        { text: "$240", why: "That uses 6 for the time. The formula needs years." },
      ],
      answer: 0,
    },
    {
      id: "u2c3-4",
      prompt: "An account earns $30 in year 1 and $30.90 in year 2, with no deposits and the same rate. What's happening?",
      choices: [
        { text: "It's paying simple interest", why: "Simple interest would pay $30 both years." },
        { text: "Interest is compounding", why: "The first $30 earned 90 cents of its own." },
        { text: "The bank added a bonus for staying", why: "The extra is exactly 3% of the first $30, so it's interest on interest." },
      ],
      answer: 1,
    },
    {
      id: "u2c3-5",
      prompt: "You save $200 at 10%, compounded once a year. How much do you have after 2 years?",
      choices: [
        { text: "$242", why: "$220 after year 1, then 10% of $220 adds $22." },
        { text: "$240", why: "That's simple interest: $20 each year." },
        { text: "$220", why: "That's after 1 year." },
      ],
      answer: 0,
    },
    {
      id: "u2c3-6",
      prompt: "Use the rule of 72. About how long does money take to double at 6%?",
      choices: [
        { text: "6 years", why: "That's the rate. Divide 72 by it." },
        { text: "About 17 years", why: "That's 100 ÷ 6, which is how long simple interest would take." },
        { text: "12 years", why: "72 ÷ 6 = 12." },
      ],
      answer: 2,
    },
    {
      id: "u2c3-7",
      prompt: "Two friends each save $1,000 at 4% and leave it until age 40. One starts at 15 and the other at 25. Who ends up with more?",
      choices: [
        { text: "The one who started at 25, because they earned more by then", why: "Both put in the same $1,000, whatever their pay was." },
        { text: "The one who started at 15", why: "Their money had 10 more years to compound." },
        { text: "They end up with the same, because the rate is the same", why: "The rate is the same, but the time isn't." },
      ],
      answer: 1,
    },
    {
      id: "u2c3-8",
      prompt: "Which number is best for comparing two savings accounts that compound differently?",
      choices: [
        { text: "APY", why: "It includes compounding, so the comparison is fair. Then check the fees." },
        { text: "The plain interest rate", why: "It leaves compounding out." },
        { text: "APR", why: "That's for the cost of borrowing." },
      ],
      answer: 0,
    },
    {
      id: "u2c3-9",
      prompt: "You have $400. Account A pays 5% APY and charges $1 a month. Account B pays 3% APY with no fee. Which leaves you with more after a year?",
      choices: [
        { text: "Account A, because 5% is higher", why: "It pays about $20 but charges $12, so you keep about $8." },
        { text: "They come out the same", why: "A leaves you about $8 and B leaves you $12." },
        { text: "Account B", why: "You keep all $12. With A you'd keep about $8." },
      ],
      answer: 2,
    },
    {
      id: "u2c3-10",
      prompt: "You carry a balance on a credit card that compounds interest. What happens if you don't pay the interest?",
      choices: [
        { text: "It's forgiven at the end of the year", why: "Unpaid interest stays on your balance." },
        { text: "You're charged interest on it too", why: "It joins what you owe, so the debt grows faster." },
        { text: "Nothing changes, because interest is only charged on purchases", why: "With compounding, it's charged on unpaid interest as well." },
      ],
      answer: 1,
    },
  ],
};
