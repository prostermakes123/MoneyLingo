import type { Section } from "../schema";

export const section2: Section = {
  title: "Careers and net worth",
  lessons: [
    {
      slug: "choosing-between-college-and-career-paths",
      title: "Choosing Between College and Career Paths",
      content: {
        minutes: 4,
        objectives: ["Compare two paths using cost, pay and time", "Explain why averages don't tell the whole story"],
        explanation: [
          "On average, people with more education earn more and are out of work less often. But an average hides a wide range. Some skilled trades pay more than some college degrees, and what you study matters as well as where.",
          "Compare paths with numbers. How much will you pay or borrow? How many years before you earn full pay? What's typical starting pay, and pay after ten years? Then add what the numbers miss: what you enjoy, what you're good at, your health and where you want to live.",
          "One way to check is to work out how long a path takes to pay off. If training costs $12,000 and raises your pay by $6,000 a year, it takes about two years to earn it back, before taxes. Be sure to use typical pay, not the best case from an ad.",
        ],
        vocabulary: [
          { term: "Return on investment", meaning: "What you gain compared with what you put in." },
          { term: "Median pay", meaning: "The middle amount: half of workers earn more, and half earn less." },
          { term: "Credential", meaning: "Proof of a skill, such as a degree, license or certificate." },
        ],
        example: {
          title: "Nursing or HVAC?",
          body: "Eli compares two made-up offers. A nursing degree would cost him $36,000 over four years and lead to about $70,000 a year. An HVAC program costs $8,000, takes one year and leads to about $48,000. By age 22 he'd be ahead with HVAC. By his thirties, nursing would likely pull ahead. He shadows someone in each job for a day before deciding.",
        },
        activity: {
          kind: "sort",
          prompt: "Does it belong in the numbers or in personal fit?",
          buckets: ["Numbers", "Personal fit"],
          items: [
            { text: "Typical starting pay", bucket: 0, why: "You can look it up and compare it." },
            { text: "Whether you like working outdoors", bucket: 1, why: "It matters, but it isn't a dollar amount." },
            { text: "How much you'd have to borrow", bucket: 0, why: "Loan payments come out of your future pay." },
            { text: "If the work matches your strengths", bucket: 1, why: "You're more likely to stick with work that suits you." },
          ],
        },
        questions: [
          {
            id: "career-path-1",
            prompt: "A $9,000 course raises your pay by $3,000 a year. About how long until it pays for itself, before taxes?",
            choices: [
              { text: "1 year", why: "You'd have earned back $3,000." },
              { text: "3 years", why: "$9,000 ÷ $3,000 = 3." },
              { text: "27 years", why: "Divide. Don't multiply." },
            ],
            answer: 1,
          },
          {
            id: "career-path-2",
            prompt: "Why is median pay more useful than the pay in a success story?",
            choices: [
              { text: "It's always higher", why: "It's usually lower than the story." },
              { text: "It's based on one famous person", why: "That's the success story." },
              { text: "It shows what a typical worker earns", why: "A story may be about one of the luckiest." },
            ],
            answer: 2,
          },
          {
            id: "career-path-3",
            prompt: "\"College graduates earn more on average.\" What does that mean for one person?",
            choices: [
              { text: "It's likely, but not certain", why: "It depends on the field, the job and the person." },
              { text: "Every graduate earns more than everyone else", why: "Many skilled workers out-earn some graduates." },
              { text: "College is the only good choice", why: "Trades and other paths can pay well." },
            ],
            answer: 0,
          },
          {
            id: "career-path-4",
            prompt: "What's a cheap way to test a career before you pay for training?",
            choices: [
              { text: "Borrow money and hope", why: "You could spend a lot to learn that you dislike it." },
              { text: "Shadow someone who does the job", why: "One day can tell you a lot, and it's free." },
              { text: "Pick the one with the best TV show", why: "Real workdays are different." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "understanding-salary-vs-hourly-pay",
      title: "Understanding Salary vs. Hourly Pay",
      content: {
        minutes: 4,
        objectives: ["Turn hourly pay into yearly pay and back", "Explain who gets overtime"],
        explanation: [
          "Hourly workers are paid for each hour they work. Salaried workers get a set amount for the year, split into equal checks. To compare, use 2,080 hours, which is 40 hours × 52 weeks. $20 an hour full time is about $41,600 a year.",
          "Federal law sets a minimum wage of $7.25 an hour, and many states and cities set a higher one. Most hourly workers must get overtime pay, at least 1.5 times their rate, for hours over 40 in a week. At $16 an hour, that's $24 for each extra hour.",
          "Many salaried workers don't get overtime. It depends on their pay and duties, not only on being salaried. A salary is steadier, but long weeks lower what you earn per hour. A $52,000 salary is $25 an hour at 40 hours a week, but only $20 at 50.",
        ],
        vocabulary: [
          { term: "Salary", meaning: "A set yearly pay, split into equal checks." },
          { term: "Overtime", meaning: "Extra pay for working over 40 hours in a week." },
          { term: "Exempt employee", meaning: "A worker the overtime rules don't cover. It isn't the same as \"exempt\" on a W-4." },
        ],
        example: {
          title: "Which job pays more?",
          body: "Job A pays $22 an hour for 40 hours a week, with overtime when it's busy. Job B is a $50,000 salary with no overtime, and people there work about 50 hours. A comes to about $45,760 a year. B works out to about $19.23 an hour. B pays more in total, but A pays more for each hour.",
        },
        activity: {
          kind: "sort",
          prompt: "More like hourly or salary?",
          buckets: ["Hourly", "Salary"],
          items: [
            { text: "Your check is smaller in a week when you work less", bucket: 0, why: "You're paid for the hours you work." },
            { text: "Every check is the same, even in a slow week", bucket: 1, why: "The yearly amount is split evenly." },
            { text: "You clock in and out", bucket: 0, why: "Your hours decide your pay." },
            { text: "The offer letter says \"$48,000 a year\"", bucket: 1, why: "It's a set yearly amount." },
          ],
        },
        questions: [
          {
            id: "salary-hourly-1",
            prompt: "You earn $18 an hour and work 40 hours a week all year. About how much is that a year?",
            choices: [
              { text: "$18,000", why: "Use 2,080 hours, not 1,000." },
              { text: "$37,440", why: "$18 × 2,080 = $37,440." },
              { text: "$72,000", why: "That would be about $35 an hour." },
            ],
            answer: 1,
          },
          {
            id: "salary-hourly-2",
            prompt: "You earn $14 an hour and work 45 hours this week, with overtime. What's your gross pay?",
            choices: [
              { text: "$665", why: "40 × $14 = $560, plus 5 × $21 = $105." },
              { text: "$630", why: "That pays the extra 5 hours at the regular rate." },
              { text: "$945", why: "Only the hours over 40 get the higher rate." },
            ],
            answer: 0,
          },
          {
            id: "salary-hourly-3",
            prompt: "A $60,000 salary needs about 55 hours a week. What should you compare it with?",
            choices: [
              { text: "Nothing, since $60,000 is the biggest number", why: "Time matters too." },
              { text: "Only the length of the drive to work", why: "It counts, but so do your hours." },
              { text: "What it pays per hour", why: "$60,000 ÷ (55 × 52) is about $21 an hour." },
            ],
            answer: 2,
          },
          {
            id: "salary-hourly-4",
            prompt: "The federal minimum is $7.25, and your state's is $13. What must a covered employer pay you?",
            choices: [
              { text: "$7.25", why: "The higher one applies." },
              { text: "$13", why: "When two minimums apply, you get the higher one." },
              { text: "$20.25", why: "They aren't added together." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "comparing-job-benefits",
      title: "Comparing Job Benefits",
      content: {
        minutes: 4,
        objectives: ["Name common job benefits", "Compare offers by their total value"],
        explanation: [
          "Pay is only part of an offer. Many jobs add benefits: health insurance, paid time off, a retirement match, help with tuition, and more. Together with pay, they make up your total compensation.",
          "Put a dollar value on what you can. If an employer pays $400 a month toward your health plan, that's worth $4,800 a year. A match of 3% on a $40,000 salary is up to $1,200. Ten paid days off are worth two weeks of pay.",
          "Read the details. Some benefits start only after a few months. Matched money may take years to become fully yours, which is called vesting. Part-time and contract work often comes with few or no benefits, so the pay may need to be higher to come out even.",
        ],
        vocabulary: [
          { term: "Benefits", meaning: "Things of value a job gives you besides pay." },
          { term: "Total compensation", meaning: "Pay plus the value of benefits." },
          { term: "Vesting", meaning: "The time you must stay before matched money is fully yours." },
        ],
        example: {
          title: "The lower offer wins",
          body: "Offer A pays $44,000 with no benefits. Offer B pays $40,000, puts $4,200 a year toward health insurance and matches $1,200 for retirement. B comes to $45,400. Monique would have to buy her own health plan with A, so she picks B.",
        },
        activity: {
          kind: "sort",
          prompt: "Pay or benefit?",
          buckets: ["Pay", "Benefit"],
          items: [
            { text: "$17 for each hour you work", bucket: 0, why: "That's your wage." },
            { text: "Your employer pays part of your health insurance", bucket: 1, why: "It's worth money, even though it isn't in your check." },
            { text: "Two weeks of paid vacation", bucket: 1, why: "You're paid for days you don't work." },
            { text: "A $500 bonus in December", bucket: 0, why: "It's extra pay, and it's taxed like pay." },
          ],
        },
        questions: [
          {
            id: "benefits-1",
            prompt: "Job A pays $38,000 with $6,000 in benefits. Job B pays $42,000 with $500 in benefits. Which has the higher total?",
            choices: [
              { text: "B, because its pay is higher", why: "Its total is $42,500." },
              { text: "They're equal", why: "Add the benefits to each." },
              { text: "A, at $44,000", why: "$38,000 + $6,000 = $44,000." },
            ],
            answer: 2,
          },
          {
            id: "benefits-2",
            prompt: "Your employer matches up to 4% of a $35,000 salary. What's the most the match can be?",
            choices: [
              { text: "$1,400", why: "$35,000 × 0.04 = $1,400." },
              { text: "$140", why: "That's 0.4%." },
              { text: "$35,000", why: "The match is a small percent of your pay." },
            ],
            answer: 0,
          },
          {
            id: "benefits-3",
            prompt: "You get a $1,000 match and leave after three months. The match vests after two years. What do you keep?",
            choices: [
              { text: "The match, but not your own savings", why: "Your own money is always yours." },
              { text: "Your own savings, but not the match", why: "You left before the match became yours." },
              { text: "Nothing at all", why: "What you put in is yours." },
            ],
            answer: 1,
          },
          {
            id: "benefits-4",
            prompt: "You're offered contract work at $25 an hour, or an employee job at $22 with benefits. What should you check?",
            choices: [
              { text: "Only the hourly rate", why: "The higher rate may not be the better deal." },
              { text: "Which office has better snacks", why: "Nice, but not worth much." },
              { text: "The value of the benefits and the extra tax", why: "Contract workers pay both halves of payroll tax and buy their own insurance." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "what-is-net-worth",
      title: "What Is Net Worth?",
      content: {
        minutes: 4,
        objectives: ["Work out net worth", "Explain why income and net worth are different"],
        explanation: [
          "Net worth is what you own minus what you owe. If you have $3,000 in savings and a car worth $5,000, and you owe $2,500, your net worth is $8,000 − $2,500 = $5,500.",
          "It isn't the same as income. Someone who earns $120,000 and spends it all may have less than someone who earns $45,000 and saves a little each month. Income is water flowing into a tub. Net worth is how much is in it.",
          "It can be below zero, and that's common for young adults with student loans. What matters is the direction. Check it once or twice a year. Paying down debt raises it just as saving does. It measures money, not your worth as a person.",
        ],
        vocabulary: [
          { term: "Net worth", meaning: "What you own minus what you owe." },
          { term: "Negative net worth", meaning: "Owing more than you own." },
        ],
        example: {
          title: "Two neighbors",
          body: "Mr. Hall earns $110,000. He has $6,000 in savings and a $40,000 truck, and owes $58,000. His net worth is −$12,000. Ms. Ortiz earns $48,000. She has $31,000 saved, a $7,000 car and no debt. Hers is $38,000.",
        },
        activity: {
          kind: "sort",
          prompt: "What happens to your net worth?",
          buckets: ["Goes up", "Goes down", "Stays the same"],
          items: [
            { text: "You save $200 from your paycheck", bucket: 0, why: "You own more and owe the same." },
            { text: "You charge a $90 dinner and don't pay it off", bucket: 1, why: "You owe more, and the dinner is gone." },
            { text: "You use $500 of savings to pay off $500 of debt", bucket: 2, why: "You own $500 less and owe $500 less. But you'll save on interest." },
            { text: "Your car loses $1,000 of its value", bucket: 1, why: "What you own is worth less." },
          ],
        },
        questions: [
          {
            id: "net-worth-1",
            prompt: "You own $9,000 and owe $3,500. What's your net worth?",
            choices: [
              { text: "$12,500", why: "Subtract what you owe." },
              { text: "$5,500", why: "$9,000 − $3,500 = $5,500." },
              { text: "−$5,500", why: "You own more than you owe, so it's above zero." },
            ],
            answer: 1,
          },
          {
            id: "net-worth-2",
            prompt: "A new graduate has $2,000 and owes $24,000. What's their net worth?",
            choices: [
              { text: "−$22,000", why: "$2,000 − $24,000 = −$22,000. It's common, and it can improve." },
              { text: "$26,000", why: "Debt is subtracted." },
              { text: "$22,000", why: "Watch the sign. They owe more than they own." },
            ],
            answer: 0,
          },
          {
            id: "net-worth-3",
            prompt: "Who has the higher net worth?",
            choices: [
              { text: "Someone who earns $90,000 and owes more than they own", why: "Their net worth is below zero." },
              { text: "Someone who earns $60,000 and has $0 saved and no debt", why: "Theirs is about zero." },
              { text: "Someone who earns $35,000 and has $10,000 saved and no debt", why: "Theirs is at least $10,000." },
            ],
            answer: 2,
          },
          {
            id: "net-worth-4",
            prompt: "You pay $300 of principal on a loan from this month's paycheck. What happens to your net worth?",
            choices: [
              { text: "It drops by $300", why: "The money lowered what you owe." },
              { text: "It's $300 higher than if you'd spent it", why: "Paying down debt counts, just like saving." },
              { text: "It has no effect, since the money is gone", why: "You owe less now." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "assets-vs-liabilities",
      title: "Assets vs. Liabilities",
      content: {
        minutes: 4,
        objectives: ["Sort what you have into assets and liabilities", "Judge which assets are likely to gain value"],
        explanation: [
          "An asset is something you own that has value: cash, savings, investments, a home, a car. A liability is something you owe: a card balance, a student loan, a mortgage. Assets minus liabilities is your net worth.",
          "Some things have both sides. If a car is worth $9,000 and the loan is $6,000, the car is a $9,000 asset and the loan is a $6,000 liability. Only $3,000 of the car is really yours.",
          "Assets behave differently. Some may grow or pay you, such as savings and investments. Others usually lose value, such as cars, phones and clothes. Use what something would sell for today, not what you paid. And a job or a skill isn't on the list, though it helps you build everything that is.",
        ],
        vocabulary: [
          { term: "Asset", meaning: "Something you own that has value." },
          { term: "Liability", meaning: "Money you owe." },
          { term: "Balance sheet", meaning: "A list of assets and liabilities at one point in time." },
        ],
        example: {
          title: "Malik makes a list",
          body: "Malik, 20, writes down what he has: $1,400 in savings, a car he could sell for $4,000 and a $300 laptop. That's $5,700. He owes $2,800 on the car and $400 on a card, which is $3,200. His net worth is $2,500. He sees that paying off the card would be the fastest thing to fix.",
        },
        activity: {
          kind: "sort",
          prompt: "Asset or liability?",
          buckets: ["Asset", "Liability"],
          items: [
            { text: "$700 in a savings account", bucket: 0, why: "You own it." },
            { text: "A $1,900 credit card balance", bucket: 1, why: "You owe it." },
            { text: "A bike you could sell for $150", bucket: 0, why: "It has value today, even if you paid more." },
            { text: "What you still owe on a phone plan", bucket: 1, why: "The phone is an asset, and the debt is a liability." },
          ],
        },
        questions: [
          {
            id: "assets-1",
            prompt: "A home is worth $240,000, and its mortgage is $190,000. How much does it add to net worth?",
            choices: [
              { text: "$240,000", why: "Subtract the mortgage." },
              { text: "$430,000", why: "Debt is subtracted, not added." },
              { text: "$50,000", why: "$240,000 − $190,000 = $50,000." },
            ],
            answer: 2,
          },
          {
            id: "assets-2",
            prompt: "Which asset usually loses value over time?",
            choices: [
              { text: "A car", why: "Most lose value every year." },
              { text: "A savings account", why: "The balance grows with interest, though prices may rise too." },
              { text: "A broad stock fund held for decades", why: "It can fall, but over long periods it has usually grown." },
            ],
            answer: 0,
          },
          {
            id: "assets-3",
            prompt: "You paid $1,100 for a laptop two years ago. It would sell for $350 today. What goes on your list?",
            choices: [
              { text: "$1,100", why: "That's what it cost, not what it's worth." },
              { text: "$350", why: "Use what you could sell it for now." },
              { text: "$750", why: "That's how much value it lost." },
            ],
            answer: 1,
          },
          {
            id: "assets-4",
            prompt: "You take out a $5,000 loan to buy a car worth $5,000. What happens to your net worth that day?",
            choices: [
              { text: "It goes up by $5,000", why: "You owe $5,000 as well." },
              { text: "It goes down by $5,000", why: "You have a car worth $5,000." },
              { text: "It doesn't change", why: "The asset and the liability are equal. It will fall as the car loses value." },
            ],
            answer: 2,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u6c2-1",
      prompt: "A $6,000 certificate raises your pay by $3,000 a year. How long until it pays for itself, before taxes?",
      choices: [
        { text: "6 months", why: "You'd have earned back about $1,500." },
        { text: "2 years", why: "$6,000 ÷ $3,000 = 2." },
        { text: "18 years", why: "Divide the cost by the raise." },
      ],
      answer: 1,
    },
    {
      id: "u6c2-2",
      prompt: "$25 an hour, full time, is about how much a year?",
      choices: [
        { text: "$25,000", why: "Full time is about 2,080 hours." },
        { text: "$100,000", why: "That would be about $48 an hour." },
        { text: "$52,000", why: "$25 × 2,080 = $52,000." },
      ],
      answer: 2,
    },
    {
      id: "u6c2-3",
      prompt: "You earn $20 an hour and get overtime for 4 hours. How much is that overtime pay?",
      choices: [
        { text: "$120", why: "$20 × 1.5 = $30, and $30 × 4 = $120." },
        { text: "$80", why: "That's the regular rate." },
        { text: "$160", why: "That would be double time." },
      ],
      answer: 0,
    },
    {
      id: "u6c2-4",
      prompt: "Offer A is $40,000 plus $7,000 in benefits. Offer B is $45,000 with none. Which is worth more in total?",
      choices: [
        { text: "B, by $5,000", why: "Add A's benefits." },
        { text: "A, by $2,000", why: "$47,000 compared with $45,000." },
        { text: "They're the same", why: "Add them up again." },
      ],
      answer: 1,
    },
    {
      id: "u6c2-5",
      prompt: "What does vesting mean?",
      choices: [
        { text: "Getting a discount on clothes", why: "It's about retirement money." },
        { text: "Paying tax on a bonus", why: "That's withholding." },
        { text: "Waiting until matched money is fully yours", why: "If you leave early, you could lose some or all of it." },
      ],
      answer: 2,
    },
    {
      id: "u6c2-6",
      prompt: "You own $15,000 and owe $11,000. What's your net worth?",
      choices: [
        { text: "$26,000", why: "Subtract what you owe." },
        { text: "$4,000", why: "$15,000 − $11,000 = $4,000." },
        { text: "−$4,000", why: "You own more than you owe." },
      ],
      answer: 1,
    },
    {
      id: "u6c2-7",
      prompt: "Which of these is a liability?",
      choices: [
        { text: "A student loan", why: "It's money you owe." },
        { text: "A savings bond", why: "It's an asset." },
        { text: "A paid-off car", why: "You own it, so it's an asset." },
      ],
      answer: 0,
    },
    {
      id: "u6c2-8",
      prompt: "Why can a high earner have a low net worth?",
      choices: [
        { text: "High earners aren't allowed to save", why: "They can save like anyone else." },
        { text: "Net worth only counts income", why: "It doesn't count income at all." },
        { text: "They may spend or owe as much as they make", why: "Income only helps if you keep some of it." },
      ],
      answer: 2,
    },
    {
      id: "u6c2-9",
      prompt: "Which source best shows what a job typically pays?",
      choices: [
        { text: "An ad for a training program", why: "It may show only the best cases." },
        { text: "Median pay from a government source", why: "Half of workers earn more, and half earn less." },
        { text: "One person's post online", why: "One case can't show what's typical." },
      ],
      answer: 1,
    },
    {
      id: "u6c2-10",
      prompt: "You use $1,000 of savings to pay off a $1,000 card balance. What changes?",
      choices: [
        { text: "Your net worth drops by $1,000", why: "You owe less, too." },
        { text: "Your net worth rises by $1,000", why: "You have less in savings, too." },
        { text: "Nothing today, but you stop paying interest", why: "Over time, that leaves you better off." },
      ],
      answer: 2,
    },
  ],
};
