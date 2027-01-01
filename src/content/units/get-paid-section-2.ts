import type { Section } from "../schema";

export const section2: Section = {
  title: "Your paycheck",
  lessons: [
    {
      slug: "what-is-a-w-4-form",
      title: "First-Day Paperwork",
      content: {
        minutes: 5,
        objectives: ["Know what each first-day form is for", "Predict what happens if too much or too little tax is withheld"],
        opening: {
          kind: "scenario",
          prompt: "It's your first day. Your manager hands you three forms and says, “Just sign these.” What do you do?",
          choices: [
            { text: "Sign them all and get to work", outcome: "It's quick, but a wrong box could mean a surprise tax bill, or pay sent to the wrong account." },
            { text: "Read each one and ask about the parts you don't know", outcome: "It takes 15 minutes. You know what you agreed to, and managers get these questions all the time." },
            { text: "Ask to take them home", outcome: "Fair for most forms. Some have deadlines in your first days, so ask when each one is due." },
          ],
        },
        explanation: [
          "Three forms are common on day one. Form I-9 shows you're allowed to work in the U.S., and you choose which of the accepted documents to show. Form W-4 sets how much federal income tax comes out of each check. A direct deposit form says where to send your pay.",
          "A W-4 doesn't change how much tax you owe for the year, only how much you pay along the way. If too much is withheld, you get the extra back after you file. If too little is withheld, you owe the difference, and maybe a penalty.",
          "If you owed no federal income tax last year and expect to owe none this year, you may be able to claim exempt, so none is withheld. It only lasts for the calendar year, and Social Security and Medicare still come out. Fill out a new W-4 when your life changes, such as when you add a second job.",
        ],
        vocabulary: [
          { term: "W-4", meaning: "The form that tells your employer how much federal income tax to withhold." },
          { term: "I-9", meaning: "The form that shows who you are and that you can work in the U.S." },
          { term: "Withholding", meaning: "Tax taken out of each check during the year." },
          { term: "Exempt", meaning: "Having no federal income tax withheld, if you qualify." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Which form is it for?",
          buckets: ["I-9", "W-4", "Direct deposit"],
          items: [
            { text: "You show your passport", bucket: 0, why: "A U.S. passport shows both who you are and that you can work here." },
            { text: "You write down your bank's routing number", bucket: 2, why: "Your employer needs it to send your pay to your account." },
            { text: "You say you have a second job", bucket: 1, why: "Two jobs together can mean more tax, so more may need to be withheld." },
            { text: "You bring a driver's license and a Social Security card", bucket: 0, why: "One shows who you are, and the other shows you can work." },
            { text: "You claim exempt from income tax withholding", bucket: 1, why: "You can do this only if you qualify." },
          ],
        },
        example: {
          title: "Noah qualifies, his sister doesn't",
          body: "Noah, 16, expects to earn about $5,000 this year, and owed no federal income tax last year. He qualifies to claim exempt. His checks are a little bigger, though Social Security and Medicare still come out. His sister earns $40,000. She can't claim it, because she'll owe tax.",
        },
        activity: {
          kind: "spot",
          prompt: "Check Priya's forms before she hands them in",
          title: "Priya's first-day forms",
          lines: [
            { text: "Name", value: "Priya Shah", about: "It should match her Social Security card." },
            { text: "W-4: filing status", value: "Single", about: "She isn't married, so this is right." },
            { text: "W-4: more than one job?", value: "No", about: "She also works weekends at a gym. Leaving that out could mean too little tax is withheld." },
            { text: "W-4: signed and dated", value: "Yes", about: "A W-4 doesn't count until it's signed." },
            { text: "I-9: documents shown", value: "U.S. passport", about: "One document is enough here, because a passport shows who she is and that she can work." },
            { text: "Deposit: account type", value: "Checking", about: "Her pay will go to the account she uses for spending." },
            { text: "Deposit: account number", value: "Left blank", about: "Without it, her pay has nowhere to go." },
          ],
          finds: [
            { ask: "Priya has a second job on weekends. Which line is wrong?", line: 2 },
            { ask: "Which line could keep her first pay from arriving?", line: 6 },
            { ask: "Which line shows that she's allowed to work in the U.S.?", line: 4 },
          ],
          ending: "Five minutes of checking saved Priya a late paycheck and a possible tax bill. Real forms ask for private details, so hand them only to your employer.",
        },
        questions: [
          {
            id: "first-day-1",
            prompt: "Your manager says you must show a passport for the I-9. You have a driver's license and a Social Security card. What's true?",
            choices: [
              { text: "You can't start without a passport", why: "Many people don't have one. Other documents are accepted." },
              { text: "Those two together are accepted", why: "One proves who you are, and the other that you can work. The choice is yours." },
              { text: "You can skip the I-9", why: "Every new employee has to complete one." },
            ],
            answer: 1,
          },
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
      title: "Where Did the Rest of My Pay Go?",
      content: {
        minutes: 5,
        objectives: ["Find gross pay, deductions and net pay", "Check a pay stub for mistakes"],
        opening: {
          kind: "scenario",
          prompt: "You worked 20 hours at $15, so you expected $300. Your first check is $267. What do you do?",
          choices: [
            { text: "Tell your manager you were cheated", outcome: "Look at the stub first. It may show exactly where the $33 went." },
            { text: "Read the pay stub", outcome: "It lists $18.60 for Social Security, $4.35 for Medicare and $10.05 for federal income tax. That's $33." },
            { text: "Shrug and spend it", outcome: "The money may be right this time. If your hours are ever wrong, you won't notice." },
          ],
        },
        explanation: [
          "Gross pay is hours × rate, before anything comes out. Deductions are what's taken out. Net pay is what's left, and it's the only part you can spend.",
          "Some deductions are required, such as Social Security, Medicare and income tax. Others you choose, such as health insurance or retirement savings. “Current” means this pay period, and “YTD” means the total since January 1.",
          "Check your hours, your rate and the math on every stub. Then plan with net pay. One common goal is to save 20% of it before you spend the rest, but any amount you can keep up is a good start.",
        ],
        vocabulary: [
          { term: "Gross pay", meaning: "What you earned before anything is taken out." },
          { term: "Net pay", meaning: "What you take home after deductions." },
          { term: "Deduction", meaning: "Money taken out of your pay, such as for taxes or insurance." },
          { term: "YTD", meaning: "Year to date: the total since January 1." },
        ],
        warmUp: {
          kind: "dial",
          prompt: "Set Eli's hours and watch his paycheck",
          sliders: [
            { name: "Hours this week, at $16 an hour", unit: "hours", max: 30, step: 1, start: 0 },
            { name: "Retirement savings", unit: "dollars", max: 60, step: 5, start: 0 },
          ],
          lines: [
            { name: "Gross pay", unit: "cents", per: [16, 0] },
            { name: "Social Security, 6.2%", unit: "cents", per: [-0.992, 0] },
            { name: "Medicare, 1.45%", unit: "cents", per: [-0.232, 0] },
            { name: "Federal income tax, 5% here", unit: "cents", per: [-0.8, 0] },
            { name: "Retirement savings taken out", unit: "cents", per: [0, -1] },
            { name: "Net pay", unit: "cents", per: [13.976, -1] },
          ],
          rounds: [
            {
              text: "Eli's job ad said “$240 a week.” Set his hours to match, with nothing for retirement yet.",
              goals: [
                {
                  on: "Gross pay",
                  min: { at: 240, no: "Job ads talk about gross pay, and his is still under $240." },
                  max: { at: 240, no: "Job ads talk about gross pay, and his is over $240 now." },
                },
                { on: "Retirement savings", max: { at: 0, no: "Set retirement savings back to $0 for this one." } },
              ],
              why: "At 15 hours the ad is true, but only $209.64 reaches Eli. The rest goes to taxes.",
            },
            {
              text: "Eli needs to take home at least $300. What's the fewest hours he can work?",
              goals: [
                { on: "Net pay", min: { at: 300, no: "Look at net pay, the last line. It's under $300." } },
                { on: "Hours this week, at $16 an hour", max: { at: 22, no: "That's enough money, but he can get there in fewer hours." } },
              ],
              why: "He needs 22 hours. At 19 hours his gross pay is already $304, but he'd only take home $265.54.",
            },
            {
              text: "Now Eli works 25 hours. Save as much as you can for retirement and still take home at least $320.",
              goals: [
                {
                  on: "Hours this week, at $16 an hour",
                  min: { at: 25, no: "Set his hours to 25 first." },
                  max: { at: 25, no: "Set his hours to 25 first." },
                },
                { on: "Net pay", min: { at: 320, no: "His net pay fell below $320. Save a little less." } },
                { on: "Retirement savings", min: { at: 25, no: "He's over $320, so there's room to save more." } },
              ],
              why: "He can save $25. Taxes are required, but this deduction is his choice, and he keeps that money for later.",
            },
          ],
          ending: "Each hour adds $16 to Eli's gross pay but only about $14 to his net pay. The income tax here is made up to keep it simple. Real amounts depend on your pay and the forms you fill out.",
        },
        example: {
          title: "Checking Ella's stub",
          body: "Ella worked 24 hours at $14, so her gross pay should be $336. Her stub says 22 hours and $308. She's missing 2 hours, or $28. She shows her manager her schedule, and the money is added to her next check. If she hadn't looked, she'd have lost it.",
        },
        activity: {
          kind: "spot",
          prompt: "Read Nina's pay stub",
          title: "Nina's pay stub, one week",
          lines: [
            { text: "Hours", value: "20 at $18", about: "This is how her pay was worked out: 20 hours at $18 each." },
            { text: "Gross pay", value: "$360.00", about: "It's everything she earned this week, before anything came out." },
            { text: "Social Security", value: "−$22.32", about: "This is a required tax: 6.2% of her gross pay." },
            { text: "Medicare", value: "−$5.22", about: "This is a required tax: 1.45% of her gross pay." },
            { text: "Federal income tax", value: "−$12.46", about: "This tax depends on how much she earns and the form she filled out for her employer." },
            { text: "Health insurance", value: "−$20.00", about: "She signed up for this plan through work, so her share comes out of her pay." },
            { text: "Net pay", value: "$300.00", about: "It's her take-home pay: $360 minus $60 of deductions. This is what reaches her bank account." },
            { text: "Gross pay this year", value: "$1,440.00", about: "This adds up her gross pay for the whole year so far, not just this week." },
          ],
          finds: [
            { ask: "What did Nina earn this week, before anything came out?", line: 1 },
            { ask: "Which deduction did Nina choose to sign up for?", line: 5 },
            { ask: "Nina is planning what to spend. Which number should she use?", line: 6 },
          ],
          ending: "A pay stub has several big numbers, and only net pay is yours to spend. Nina earned $360, but a plan built on $360 would be $60 short every week.",
        },
        questions: [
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
              { text: "The total since January 1", why: "It keeps adding up until your last check of the year." },
              { text: "Your taxes for next year", why: "It looks back, not ahead." },
            ],
            answer: 1,
          },
          {
            id: "gross-net-2",
            prompt: "Which number should you use to plan your spending?",
            choices: [
              { text: "Net income", why: "Net income is the money that actually reaches you." },
              { text: "Gross income", why: "Part of it goes to taxes and other deductions, so you'd plan to spend money you won't have." },
              { text: "The two added together", why: "Net is already part of gross, so adding them counts the same money twice." },
            ],
            answer: 0,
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
          {
            id: "gross-net-4",
            prompt: "Two coworkers have the same gross pay, but one takes home less. What could explain it?",
            choices: [
              { text: "One pays for health insurance through work", why: "Choices like insurance and retirement savings change your deductions, so net pay can differ." },
              { text: "One worked more hours", why: "At the same wage, more hours would make the gross pay different. Theirs is the same." },
              { text: "That can't happen", why: "It happens a lot. Deductions vary from person to person." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "what-is-payroll-tax",
      title: "What FICA Buys",
      content: {
        minutes: 4,
        objectives: ["Explain what payroll taxes pay for", "Work out the Social Security and Medicare taxes on a paycheck"],
        opening: {
          kind: "scenario",
          prompt: "Your friend looks at his stub and says, “I'm 16. Why am I paying for Medicare?” What do you tell him?",
          choices: [
            { text: "“It pays for people who use it now.”", outcome: "That's how it works. Today's workers help pay for today's older and disabled people." },
            { text: "“You're earning it for later.”", outcome: "That's true as well. Years of paid work count toward your own benefits." },
            { text: "“Ask them to stop taking it.”", outcome: "He can ask, but his employer can't agree. The law requires it for almost every job." },
          ],
        },
        explanation: [
          "Payroll taxes pay for two programs. Social Security sends monthly benefits to retired and disabled workers, and to some families after a worker dies. Medicare is health insurance, mostly for people 65 and older. A pay stub may call them FICA.",
          "You pay 6.2% for Social Security and 1.45% for Medicare, or 7.65% together. Your employer pays the same amount on top. The Social Security part stops above a yearly limit, which is $192,300 in 2027. People who work for themselves generally pay both halves.",
          "Payroll tax starts with your first dollar at a job. Federal income tax usually doesn't. It skips part of what you earn, called the standard deduction, so many teens with part-time jobs pay payroll tax but owe no federal income tax.",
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
          kind: "dial",
          prompt: "Find the paycheck behind the tax",
          sliders: [{ name: "Gross pay for the week", unit: "dollars", max: 1000, step: 50, start: 0 }],
          lines: [
            { name: "Your Social Security, 6.2%", unit: "cents", per: [0.062] },
            { name: "Your Medicare, 1.45%", unit: "cents", per: [0.0145] },
            { name: "Your employer's matching share", unit: "cents", per: [0.0765] },
            { name: "Sent in for you, both halves", unit: "cents", per: [0.153] },
          ],
          rounds: [
            {
              text: "A stub shows $31 for Social Security. How much was the gross pay?",
              goals: [
                {
                  on: "Your Social Security, 6.2%",
                  min: { at: 30.99, no: "Social Security is under $31. The gross pay must be higher." },
                  max: { at: 31.01, no: "Social Security is over $31. The gross pay must be lower." },
                },
              ],
              why: "6.2% of $500 is $31.",
            },
            {
              text: "Raise your pay until your employer adds at least $50. Stop as soon as you get there.",
              goals: [
                { on: "Your employer's matching share", min: { at: 50, no: "Your employer's share is still under $50." } },
                { on: "Gross pay for the week", max: { at: 700, no: "You're there, but a smaller paycheck would do it." } },
              ],
              why: "On $700, your employer adds $53.55. You pay the same amount from your check.",
            },
            {
              text: "What's the most you can earn with under $50 going to Social Security?",
              goals: [
                { on: "Your Social Security, 6.2%", max: { at: 49.99, no: "More than $50 is going to Social Security now." } },
                { on: "Gross pay for the week", min: { at: 800, no: "You can earn more than that and stay under $50." } },
              ],
              why: "On $800 it's $49.60. For most workers, payroll tax takes the same share of every dollar.",
            },
          ],
          ending: "Your stub shows only your half. Your employer sends in the same amount again, and all of it goes to Social Security and Medicare.",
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
      id: "u1c2-5",
      prompt: "Lily works 15 hours at $16 an hour and has $28 taken out. What's her net pay?",
      choices: [
        { text: "$240", why: "That's her gross pay: 15 × $16. The $28 still has to come out." },
        { text: "$268", why: "Deductions are subtracted from gross pay, not added." },
        { text: "$212", why: "Gross is 15 × $16 = $240, and $240 − $28 = $212." },
        { text: "$28", why: "That's the deductions. Net pay is what's left." },
      ],
      answer: 2,
    },
    {
      id: "u1c2-6",
      prompt: "Which one is taken out of most U.S. paychecks?",
      choices: [
        { text: "Social Security tax", why: "Most workers pay 6.2% of their wages toward Social Security." },
        { text: "Rent", why: "Most people pay rent themselves, out of their net pay." },
        { text: "Sales tax", why: "You pay that at the store when you buy something." },
      ],
      answer: 0,
    },
  ],
};
