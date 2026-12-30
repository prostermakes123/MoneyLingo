import type { Section } from "../schema";

export const section2: Section = {
  title: "Reading a paycheck",
  lessons: [
    {
      slug: "what-is-a-w-2-form",
      title: "What Is a W-2 Form?",
      content: {
        minutes: 4,
        objectives: ["Explain what a W-2 shows", "Know what to do when you get one"],
        explanation: [
          "A W-2 is a form from your employer that sums up your year: how much you were paid and how much was taken out for taxes. You use it to fill out your tax return. The IRS gets a copy too, so the numbers need to match.",
          "Employers must send it by about the end of January for the year before. You get one from each job, even if you only worked there for a month. Box 1 shows your taxable wages, and Box 2 shows the federal income tax that was withheld.",
          "Keep it safe, because it has your Social Security number on it. If it's wrong or hasn't come by mid-February, ask your employer. People who work for themselves don't get a W-2. They may get a 1099 form, which usually has no tax taken out.",
        ],
        vocabulary: [
          { term: "W-2", meaning: "A yearly form showing your pay and the taxes taken out." },
          { term: "Withheld", meaning: "Taken out of your pay and sent to the government for you." },
          { term: "1099", meaning: "A form that reports income other than wages, such as freelance pay or bank interest." },
        ],
        example: {
          title: "Two jobs, two forms",
          body: "Mina scooped ice cream all summer and worked at a bookstore in December. In January she gets two W-2s. One shows $3,200 in wages and $90 of federal tax withheld. The other shows $400 and $0. She needs both to file: her wages were $3,600, and $90 was withheld.",
        },
        activity: {
          kind: "sort",
          prompt: "W-2 or 1099?",
          buckets: ["W-2", "1099"],
          items: [
            { text: "You work shifts at a pizza place and get paychecks", bucket: 0, why: "You're an employee, so your employer sends a W-2." },
            { text: "You design logos for clients as a freelancer", bucket: 1, why: "A client may send a 1099. No tax is usually taken out." },
            { text: "Your bank paid you $40 in interest", bucket: 1, why: "Banks report interest on a type of 1099." },
            { text: "You were a paid camp counselor for one month", bucket: 0, why: "Even a short job gets one." },
          ],
        },
        questions: [
          {
            id: "w2-1",
            prompt: "What does a W-2 tell you?",
            choices: [
              { text: "How many hours you're expected to work next year", why: "It looks back, not ahead." },
              { text: "Your pay and what was withheld", why: "You need both to file your taxes." },
              { text: "Your credit score", why: "That comes from credit reports." },
            ],
            answer: 1,
          },
          {
            id: "w2-2",
            prompt: "You had three jobs last year. How many W-2s should you expect?",
            choices: [
              { text: "One, from your favorite job", why: "Every employer has to send its own." },
              { text: "None, if you worked part time", why: "Part-time jobs count too." },
              { text: "Three", why: "You get one from each employer." },
            ],
            answer: 2,
          },
          {
            id: "w2-3",
            prompt: "It's February 20, and your W-2 hasn't arrived. What should you do first?",
            choices: [
              { text: "Ask your employer", why: "They may have an old address, or it may be online." },
              { text: "Guess the numbers", why: "The IRS has the real ones, so a guess could cause trouble." },
              { text: "Skip filing this year", why: "You could miss a refund, or a deadline." },
            ],
            answer: 0,
          },
          {
            id: "w2-4",
            prompt: "Why should you keep your W-2 private?",
            choices: [
              { text: "It shows your boss's salary", why: "It only shows yours." },
              { text: "It has your Social Security number", why: "A thief could use it to steal your identity." },
              { text: "It's against the law to show your parents", why: "They may need it if they're helping you file." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-a-w-4-form",
      title: "What Is a W-4 Form?",
      content: {
        minutes: 4,
        objectives: ["Explain what a W-4 does", "Predict what happens if too much or too little is withheld"],
        explanation: [
          "You fill out a W-4 when you start a job. It tells your employer how much federal income tax to take out of each check. It doesn't change how much tax you owe for the year. It changes how much you pay along the way.",
          "If too much is withheld, you get the extra back as a refund after you file. If too little is withheld, you owe the difference, and maybe a penalty. The goal is to come out close to even.",
          "Most teens with one job fill in their name, address, Social Security number and filing status, then sign. If you owed no federal income tax last year and expect to owe none this year, you may be able to claim exempt, so none is withheld. It only lasts a year, and Social Security and Medicare are still taken out. Fill out a new W-4 when your life changes, such as when you add a second job.",
        ],
        vocabulary: [
          { term: "W-4", meaning: "The form that tells your employer how much income tax to withhold." },
          { term: "Withholding", meaning: "Tax taken out of each check during the year." },
          { term: "Exempt", meaning: "Having no federal income tax withheld, if you qualify." },
        ],
        example: {
          title: "Noah checks the box",
          body: "Noah, 16, expects to earn about $5,000 this year, and owed no federal income tax last year. He qualifies to claim exempt. His checks are a little bigger, though Social Security and Medicare still come out. His sister earns $40,000. She can't claim it, because she'll owe tax.",
        },
        activity: {
          kind: "sort",
          prompt: "W-2 or W-4?",
          buckets: ["W-2", "W-4"],
          items: [
            { text: "You fill it out on your first day", bucket: 1, why: "Your employer needs it to set your withholding." },
            { text: "It arrives in January", bucket: 0, why: "It sums up the year before." },
            { text: "You use it to fill out your tax return", bucket: 0, why: "It has your wages and withholding." },
            { text: "You change it when you get married", bucket: 1, why: "Your filing status affects how much to withhold." },
          ],
        },
        questions: [
          {
            id: "w4-1",
            prompt: "What does a W-4 change?",
            choices: [
              { text: "The total tax you owe for the year", why: "That depends on your income and the law." },
              { text: "How much tax comes out of each check", why: "It's about timing, not the total." },
              { text: "Your hourly pay", why: "Your employer sets that." },
            ],
            answer: 1,
          },
          {
            id: "w4-2",
            prompt: "You owe $800 for the year, but $1,100 was withheld. What happens after you file?",
            choices: [
              { text: "You get $300 back", why: "$1,100 − $800 = $300." },
              { text: "You owe $300 more", why: "You already paid more than you owed." },
              { text: "Nothing, because it's close enough", why: "The extra $300 is yours." },
            ],
            answer: 0,
          },
          {
            id: "w4-3",
            prompt: "Too little was withheld all year. What should you expect?",
            choices: [
              { text: "A bigger refund", why: "You'd need to have paid too much for that." },
              { text: "A new job offer", why: "The two aren't connected." },
              { text: "A bill when you file", why: "You still owe the full tax." },
            ],
            answer: 2,
          },
          {
            id: "w4-4",
            prompt: "Who might be able to claim exempt?",
            choices: [
              { text: "Anyone who'd like a bigger check each payday", why: "You have to qualify." },
              { text: "Anyone under 18", why: "Age isn't the rule." },
              { text: "Someone with no tax last year or this year", why: "Both have to be true." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "understanding-your-pay-stub",
      title: "Understanding Your Pay Stub",
      content: {
        minutes: 5,
        objectives: ["Find gross pay, deductions and net pay", "Check a pay stub for mistakes"],
        explanation: [
          "A pay stub explains how your pay was worked out. Start with gross pay: hours × rate. If you worked 20 hours at $15, that's $300. Then come deductions, which are the amounts taken out. What's left is net pay, the amount you actually receive.",
          "Common lines include federal income tax, state income tax, Social Security and Medicare. Those last two may be listed together as FICA. You may also see things you chose, such as health insurance or retirement savings.",
          "Many stubs have two columns. \"Current\" is this pay period, and \"YTD\" means year to date, the total since January. Check your hours, your rate and the math every time. Mistakes happen, and they're easier to fix right away.",
        ],
        vocabulary: [
          { term: "Gross pay", meaning: "What you earned before anything is taken out." },
          { term: "Net pay", meaning: "What you take home after deductions." },
          { term: "YTD", meaning: "Year to date: the total since January 1." },
        ],
        example: {
          title: "Checking Ella's stub",
          body: "Ella worked 24 hours at $14, so her gross pay should be $336. Her stub says 22 hours and $308. She's missing 2 hours, or $28. She shows her manager her schedule, and the money is added to her next check. If she hadn't looked, she'd have lost it.",
        },
        activity: {
          kind: "sort",
          prompt: "Where does it belong?",
          buckets: ["Gross pay", "Deductions", "Net pay"],
          items: [
            { text: "25 hours × $16 = $400", bucket: 0, why: "This is what you earned before anything came out." },
            { text: "$24.80 for Social Security", bucket: 1, why: "It's taken out of your pay." },
            { text: "$342 lands in your checking account", bucket: 2, why: "This is what's left to use." },
            { text: "$20 for a retirement plan", bucket: 1, why: "You chose it, but it still comes out of the check." },
          ],
        },
        questions: [
          {
            id: "pay-stub-1",
            prompt: "You work 18 hours at $13 an hour. What's your gross pay?",
            choices: [
              { text: "$234", why: "18 × $13 = $234." },
              { text: "$31", why: "Multiply. Don't add." },
              { text: "$180", why: "That would be $10 an hour." },
            ],
            answer: 0,
          },
          {
            id: "pay-stub-2",
            prompt: "Your gross pay is $420, and deductions add up to $68. What's your net pay?",
            choices: [
              { text: "$488", why: "Subtract the deductions." },
              { text: "$420", why: "That's before anything is taken out." },
              { text: "$352", why: "$420 − $68 = $352." },
            ],
            answer: 2,
          },
          {
            id: "pay-stub-3",
            prompt: "What does \"YTD\" show?",
            choices: [
              { text: "Yesterday's total", why: "It covers much more than a day." },
              { text: "The total since January 1", why: "Your last stub of the year should be close to your W-2." },
              { text: "Your taxes for next year", why: "It looks back, not ahead." },
            ],
            answer: 1,
          },
          {
            id: "pay-stub-4",
            prompt: "Your stub shows fewer hours than you worked. What's the best move?",
            choices: [
              { text: "Wait and see if it happens again next month", why: "It gets harder to prove as time goes by." },
              { text: "Take the money from the register", why: "That's theft, even if you're owed it." },
              { text: "Show your manager your own records", why: "Keep track yourself, so you can check every stub." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "what-is-payroll-tax",
      title: "What Is Payroll Tax?",
      content: {
        minutes: 4,
        objectives: ["Explain what payroll taxes pay for", "Work out the Social Security and Medicare taxes on a paycheck"],
        explanation: [
          "Payroll taxes pay for two programs. Social Security pays monthly benefits to retired and disabled workers, and to some family members after a worker dies. Medicare is health insurance, mostly for people 65 and older. On a pay stub, they may be labeled FICA.",
          "You pay 6.2% for Social Security and 1.45% for Medicare, or 7.65% together. Your employer pays the same amount on top. On $400 of pay, your part is $400 × 0.0765 = $30.60. The Social Security part stops above a yearly limit, which is $184,500 in 2026.",
          "There's no standard deduction for payroll tax. It starts with your first dollar, so you'll see it even if you owe no income tax, and you usually don't get it back. People who work for themselves pay both halves, about 15.3%, which is called self-employment tax.",
        ],
        vocabulary: [
          { term: "FICA", meaning: "The law behind Social Security and Medicare taxes, and a label for them on pay stubs." },
          { term: "Social Security", meaning: "A program that pays benefits to retired and disabled workers, and some families." },
          { term: "Medicare", meaning: "Health insurance, mostly for people 65 and older." },
        ],
        example: {
          title: "Why Sam's check is short",
          body: "Sam earned $200 and expected $200. He knows he won't owe income tax, since he'll earn only $3,000 this year. But his stub shows $12.40 for Social Security and $2.90 for Medicare. That's $15.30, so he takes home $184.70. Those hours also count toward his future benefits.",
        },
        activity: {
          kind: "sort",
          prompt: "Income tax or payroll tax?",
          buckets: ["Income tax", "Payroll tax"],
          items: [
            { text: "It pays for Social Security and Medicare", bucket: 1, why: "That's what payroll tax is for." },
            { text: "A standard deduction can bring it to zero", bucket: 0, why: "Payroll tax has no standard deduction." },
            { text: "It starts with the first dollar you earn at a job", bucket: 1, why: "There's no amount you can earn first." },
            { text: "The rates go up in brackets", bucket: 0, why: "Payroll tax rates are flat for most workers." },
          ],
        },
        questions: [
          {
            id: "payroll-tax-1",
            prompt: "You earn $300. How much is the 6.2% Social Security tax?",
            choices: [
              { text: "$62", why: "That's 6.2% of $1,000." },
              { text: "$18.60", why: "$300 × 0.062 = $18.60." },
              { text: "$1.86", why: "Check the decimal. 1% of $300 is $3." },
            ],
            answer: 1,
          },
          {
            id: "payroll-tax-2",
            prompt: "You'll earn $2,500 this year at a part-time job. Which tax will probably still come out?",
            choices: [
              { text: "Social Security and Medicare", why: "They apply from the first dollar." },
              { text: "Federal income tax you'll never get back", why: "You'd owe none, and you could get any withholding back." },
              { text: "Property tax", why: "That's for people who own property." },
            ],
            answer: 0,
          },
          {
            id: "payroll-tax-3",
            prompt: "Your part of FICA is $30.60. How much does your employer pay for the same check?",
            choices: [
              { text: "Nothing", why: "Employers have to pay too." },
              { text: "$15.30", why: "They match your full amount." },
              { text: "$30.60", why: "Each side pays the same share." },
            ],
            answer: 2,
          },
          {
            id: "payroll-tax-4",
            prompt: "You mow lawns for yourself. How is payroll tax different for you?",
            choices: [
              { text: "You don't have to pay it", why: "You generally do, once your profit reaches $400 for the year." },
              { text: "You pay both halves", why: "It's called self-employment tax, and it's about 15.3%." },
              { text: "Your customers send it in for you", why: "You're the business, so it's your job." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-a-tax-refund",
      title: "What Is a Tax Refund?",
      content: {
        minutes: 4,
        objectives: ["Explain where a refund comes from", "Weigh a big refund against bigger paychecks"],
        explanation: [
          "A refund is usually your own money coming back. During the year, tax was taken from your checks. When you file, you work out what you really owed. If you paid too much, you get the difference. Some tax credits can add to it.",
          "A big refund can feel like a bonus, but it often means you lent the government money all year with no interest. A refund of $1,200 is $100 a month you could have used. Some people like it as forced savings. If you'd rather have the money sooner, update your W-4.",
          "To get a refund, you have to file. Choose direct deposit, since it's the fastest and safest way. You generally have three years from the due date to claim one. After that, the money is gone.",
        ],
        vocabulary: [
          { term: "Tax refund", meaning: "Money you get back when you paid more tax than you owed." },
          { term: "Balance due", meaning: "What you still owe if too little was withheld." },
          { term: "Direct deposit", meaning: "Money sent straight to your bank account." },
        ],
        example: {
          title: "Three workers, three results",
          body: "Each of these workers owes $900 for the year. Jin had $1,300 withheld, so he gets $400 back. Kat had $900 withheld, so she's even. Leo had $650 withheld, so he owes $250. All three paid exactly $900 in the end.",
        },
        activity: {
          kind: "scenario",
          prompt: "You get a $600 refund. What do you do with it?",
          choices: [
            { text: "Put all of it in your emergency fund", outcome: "That could cover many common surprises. If you have a debt at a high rate, paying it down might save you more." },
            { text: "Pay $400 on a credit card and spend $200", outcome: "At 24% APR, paying $400 saves about $96 in interest over a year. You also get to enjoy some of it." },
            { text: "Spend it all on a new game system", outcome: "You'd have fun with it. The next surprise would have to come from your paycheck, or a card." },
          ],
        },
        questions: [
          {
            id: "refund-1",
            prompt: "You owed $500 for the year, and $740 was withheld. What's your refund?",
            choices: [
              { text: "$240", why: "$740 − $500 = $240." },
              { text: "$740", why: "You did owe $500 of it." },
              { text: "$1,240", why: "Subtract what you owed." },
            ],
            answer: 0,
          },
          {
            id: "refund-2",
            prompt: "Why isn't a big refund always good news?",
            choices: [
              { text: "You have to give it all back next year", why: "It's yours to keep." },
              { text: "You could have used it all year", why: "The government doesn't pay you interest for the wait." },
              { text: "It means you broke the law", why: "It only means too much was withheld." },
            ],
            answer: 1,
          },
          {
            id: "refund-3",
            prompt: "You earned $4,000 and had $120 of federal income tax withheld, but you owe none. What if you don't file?",
            choices: [
              { text: "The IRS mails you the $120 anyway", why: "It usually won't unless you file." },
              { text: "You go to jail", why: "You can lose the refund, but that's not a crime." },
              { text: "You don't get the $120 back", why: "You have about three years to claim it." },
            ],
            answer: 2,
          },
          {
            id: "refund-4",
            prompt: "You always get a $2,400 refund and want bigger paychecks. What should you do?",
            choices: [
              { text: "Stop filing your taxes", why: "Then you'd lose the refund." },
              { text: "Ask for a lower salary", why: "That would leave you with less." },
              { text: "Update your W-4", why: "Less withheld could mean about $200 more each month." },
            ],
            answer: 2,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u5c2-1",
      prompt: "Which form do you fill out when you start a job?",
      choices: [
        { text: "A W-2", why: "Your employer sends you that in January." },
        { text: "A W-4", why: "It tells your employer how much income tax to withhold." },
        { text: "A 1099", why: "That reports income such as freelance pay." },
      ],
      answer: 1,
    },
    {
      id: "u5c2-2",
      prompt: "What do you find in Box 2 of a W-2?",
      choices: [
        { text: "Federal income tax withheld", why: "Box 1 has your taxable wages." },
        { text: "Your bank account number", why: "It isn't on the form." },
        { text: "Your job title", why: "The boxes are about pay and taxes." },
      ],
      answer: 0,
    },
    {
      id: "u5c2-3",
      prompt: "You work 30 hours at $15. Deductions are $62. What's your net pay?",
      choices: [
        { text: "$450", why: "That's gross pay." },
        { text: "$512", why: "Subtract the deductions." },
        { text: "$388", why: "30 × $15 = $450, and $450 − $62 = $388." },
      ],
      answer: 2,
    },
    {
      id: "u5c2-4",
      prompt: "How much are Social Security and Medicare taxes together on $1,000 of wages?",
      choices: [
        { text: "$76.50", why: "$1,000 × 0.0765 = $76.50." },
        { text: "$7.65", why: "That's the tax on $100." },
        { text: "$765", why: "That's the tax on $10,000." },
      ],
      answer: 0,
    },
    {
      id: "u5c2-5",
      prompt: "What does Medicare pay for?",
      choices: [
        { text: "School lunches", why: "Another program pays for those." },
        { text: "Health care, mostly for people 65 and older", why: "Some younger people with disabilities qualify too." },
        { text: "Gas for government cars", why: "That comes from other money." },
      ],
      answer: 1,
    },
    {
      id: "u5c2-6",
      prompt: "You owed $1,000 and had $850 withheld. What happens?",
      choices: [
        { text: "You get $850 back", why: "You owed more than you'd paid." },
        { text: "You get $150 back", why: "It's the other way around." },
        { text: "You owe $150", why: "$1,000 − $850 = $150." },
      ],
      answer: 2,
    },
    {
      id: "u5c2-7",
      prompt: "What does claiming exempt on a W-4 stop?",
      choices: [
        { text: "All taxes on your check", why: "Social Security and Medicare still come out." },
        { text: "Federal income tax withholding", why: "You have to qualify, and it lasts only a year." },
        { text: "The need to ever file", why: "You may still need to file." },
      ],
      answer: 1,
    },
    {
      id: "u5c2-8",
      prompt: "Your December stub says $9,400 for YTD gross pay. What does that mean?",
      choices: [
        { text: "You've earned $9,400 since January", why: "That's before deductions." },
        { text: "You'll earn $9,400 next year", why: "YTD looks back." },
        { text: "You owe $9,400 in taxes", why: "It's your pay, not your tax." },
      ],
      answer: 0,
    },
    {
      id: "u5c2-9",
      prompt: "Where does most of a typical refund come from?",
      choices: [
        { text: "A prize for filing early", why: "There's no prize." },
        { text: "Your employer's profits", why: "They aren't involved." },
        { text: "Your own extra withholding", why: "You paid too much, so you get it back." },
      ],
      answer: 2,
    },
    {
      id: "u5c2-10",
      prompt: "Ava works as an employee. Ben freelances. What's the difference at tax time?",
      choices: [
        { text: "Ben never owes taxes", why: "Freelance profit is taxed." },
        { text: "Ben sets aside his own tax money", why: "Nobody withholds it, and he pays both halves of payroll tax." },
        { text: "Ava pays all of her tax in cash in April", why: "It's taken from her checks." },
      ],
      answer: 1,
    },
  ],
};
