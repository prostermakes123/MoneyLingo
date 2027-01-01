import type { Section } from "../schema";

export const section2: Section = {
  title: "What you get back",
  lessons: [
    {
      slug: "what-is-a-tax-refund",
      title: "Refund or Bill?",
      content: {
        minutes: 4,
        objectives: ["Explain where a refund comes from", "Weigh a big refund against bigger paychecks"],
        opening: {
          kind: "scenario",
          prompt: "You did your taxes. The last line says you get $900 back. How do you feel?",
          choices: [
            { text: "Rich", outcome: "It's nice to have. But most of it was your own pay, held all year without interest." },
            { text: "Annoyed", outcome: "Fair. That's $75 a month you could have used. A new W-4 can change it." },
            { text: "Fine with it", outcome: "Some people like it as a way to save. Just know that a savings account would pay you." },
          ],
        },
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
        example: { title: "Three workers, three results", body: "Each of these workers owes $900 for the year. Jin had $1,300 withheld, so he gets $400 back. Kat had $900 withheld, so she's even. Leo had $650 withheld, so he owes $250. All three paid exactly $900 in the end." },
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
    {
      slug: "tax-credits-explained",
      title: "Deductions Shrink Income, Credits Shrink Tax",
      content: {
        minutes: 5,
        objectives: ["Work out what a deduction or credit saves", "Tell refundable credits from nonrefundable ones"],
        opening: {
          kind: "scenario",
          prompt: "You can have a $500 deduction or a $500 credit. You're in the 12% bracket and owe $1,000. Which one?",
          choices: [
            { text: "The deduction", outcome: "It lowers your taxable income by $500, which saves you $60." },
            { text: "The credit", outcome: "It comes straight off your tax, so you save the full $500." },
            { text: "They're the same", outcome: "The words sound alike, but here one is worth $440 more." },
          ],
        },
        explanation: [
          "A deduction lowers the income you're taxed on. In the 12% bracket, a $100 deduction saves you $12. Most people take the standard deduction, one set amount. Others itemize, adding up costs such as mortgage interest and gifts to charity, when their own list is larger.",
          "A credit comes straight off your tax. A $100 credit saves you $100. A nonrefundable credit can bring your tax to zero but no lower. With a refundable credit, you can get what's left as a refund.",
          "Common credits include the Child Tax Credit, the Earned Income Tax Credit for people with low to moderate pay, and the American Opportunity Tax Credit for college costs. Rules change, so check IRS.gov. Never spend money just for a deduction: spending $100 to save $12 leaves you $88 poorer.",
        ],
        vocabulary: [
          { term: "Deduction", meaning: "On a tax return, an amount that comes off the income you're taxed on." },
          { term: "Itemize", meaning: "To list your own deductible costs instead of taking the standard deduction." },
          { term: "Tax credit", meaning: "An amount taken straight off the tax you owe." },
          { term: "Refundable credit", meaning: "A credit you can get as a refund even if you owe no tax." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Standard or itemize?",
          buckets: ["Standard is better", "Itemizing is better"],
          items: [
            { text: "Your deductible costs add up to $2,000, and the standard deduction is $16,100", bucket: 0, why: "The standard one is much larger." },
            { text: "Your deductible costs add up to $24,000, and the standard deduction is $16,100", bucket: 1, why: "Your own list takes off $7,900 more." },
            { text: "You rent, have one job and give $50 to charity", bucket: 0, why: "Your list would be far below the standard amount." },
            { text: "You have large mortgage interest and big gifts to charity that top the standard amount", bucket: 1, why: "When your total is higher, itemize." },
          ],
        },
        example: { title: "The same $1,000, two ways", body: "Mei owes $700 in tax and qualifies for a $1,000 credit. If it's nonrefundable, her tax drops to $0 and the other $300 is lost. If it's refundable, her tax drops to $0 and she gets $300 as a refund." },
        activity: {
          kind: "sort",
          prompt: "Deduction or credit?",
          buckets: ["Deduction", "Credit"],
          items: [
            { text: "It takes $400 off the tax you owe", bucket: 1, why: "Credits come straight off the tax." },
            { text: "It takes $400 off the income you're taxed on", bucket: 0, why: "That saves only a percent of the $400." },
            { text: "You could get part of it as a refund, even with no tax due", bucket: 1, why: "That's a refundable credit." },
            { text: "The standard amount most people subtract from their income", bucket: 0, why: "It's the standard deduction." },
          ],
        },
        questions: [
          {
            id: "deductions-1",
            prompt: "You're in the 12% bracket and get a $500 deduction. How much tax do you save?",
            choices: [
              { text: "$500", why: "That would be a credit." },
              { text: "$60", why: "$500 × 0.12 = $60." },
              { text: "$12", why: "That's what a $100 deduction would save." },
            ],
            answer: 1,
          },
          {
            id: "deductions-2",
            prompt: "Why do most people take the standard deduction?",
            choices: [
              { text: "It's the only one allowed", why: "You can itemize if it helps you." },
              { text: "You have to be rich to use it", why: "Anyone who files can usually take it." },
              { text: "It's larger than their own list would be", why: "And there are no receipts to keep." },
            ],
            answer: 2,
          },
          {
            id: "credits-1",
            prompt: "You owe $900 in tax and get a $250 credit. What do you owe?",
            choices: [
              { text: "$650", why: "$900 − $250 = $650." },
              { text: "$870", why: "That treats the credit like a deduction in the 12% bracket." },
              { text: "$1,150", why: "A credit lowers your tax." },
            ],
            answer: 0,
          },
          {
            id: "credits-2",
            prompt: "In the 12% bracket, which saves you more?",
            choices: [
              { text: "A $1,000 deduction", why: "It saves $120." },
              { text: "A $1,000 credit", why: "It saves the full $1,000." },
              { text: "They save the same", why: "A credit comes straight off the tax." },
            ],
            answer: 1,
          },
          {
            id: "credits-3",
            prompt: "You owe $200 and have a $500 nonrefundable credit. What happens?",
            choices: [
              { text: "You get $300 back", why: "Only a refundable credit does that." },
              { text: "You still owe $200", why: "The credit covers it." },
              { text: "Your tax drops to zero", why: "A nonrefundable credit stops at zero." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "when-your-money-earns-money",
      title: "When Your Money Earns Money",
      content: {
        minutes: 4,
        objectives: [
          "Know which money from savings and investments is taxed",
          "Explain why holding an investment over a year can cut the tax",
        ],
        opening: {
          kind: "scenario",
          prompt: "Your savings account paid you $22 of interest. Is it taxed?",
          choices: [
            { text: "No, the bank already took care of it", outcome: "Banks usually don't withhold tax on interest. Reporting it is up to you." },
            { text: "Yes, like my pay", outcome: "Interest is income, even if you left it in the account." },
            { text: "Only if I spend it", outcome: "It counts in the year you earn it, spent or not." },
          ],
        },
        explanation: [
          "Money your money earns is unearned income, and it's usually taxed. Interest is generally taxed at the same rates as your pay. Your bank sends a 1099-INT form when it pays you $10 or more, but you're supposed to report smaller amounts too.",
          "If you sell an investment for more than you paid, the profit is a capital gain. Until you sell, there's usually nothing to report. Hold it for a year or less, and the gain is taxed like pay. Hold it for more than a year, and the rate is lower: 0%, 15% or 20%, depending on your income.",
          "If you sell for less than you paid, that's a capital loss, and it can cancel out gains. Some accounts, such as retirement accounts, have special rules that cut or delay the tax. Unearned income is taxed under different rules for young people, so ask or check IRS.gov if you have more than a little.",
        ],
        vocabulary: [
          { term: "Unearned income", meaning: "Money from savings or investments, not from work." },
          { term: "Capital gain", meaning: "The profit when you sell something for more than you paid." },
          { term: "Capital loss", meaning: "What you lose when you sell for less than you paid." },
          { term: "1099-INT", meaning: "The form that reports interest a bank paid you." },
        ],
        example: { title: "Two weeks made a difference", body: "Ravi bought stock for $1,000. After 50 weeks it's worth $1,500. If he sells now, the $500 gain is taxed like pay, at 22% for him: $110. If he waits until he's held it for more than a year, his rate is 15%: $75. Waiting could save $35, but the price could also drop while he waits." },
        activity: {
          kind: "sort",
          prompt: "How is it usually taxed?",
          buckets: ["Like pay", "Lower long-term rate", "Not taxed now"],
          items: [
            { text: "$40 of interest in a savings account", bucket: 0, why: "Interest usually gets the same rates as wages." },
            { text: "A $300 gain on stock you held for four months", bucket: 0, why: "You held it for a year or less." },
            { text: "A $300 gain on stock you held for three years", bucket: 1, why: "Holding it for more than a year gets you the lower rate." },
            { text: "Stock you still own that went up $200", bucket: 2, why: "You haven't sold, so there's no gain to report yet." },
          ],
        },
        questions: [
          {
            id: "money-tax-1",
            prompt: "You buy shares for $200 and sell them for $260. What's the capital gain?",
            choices: [
              { text: "$260", why: "Take away what you paid." },
              { text: "$60", why: "$260 − $200 = $60." },
              { text: "$460", why: "Subtract, don't add." },
            ],
            answer: 1,
          },
          {
            id: "money-tax-2",
            prompt: "You earned $7 of interest and got no form. What should you do on your return?",
            choices: [
              { text: "Leave it out, since there's no form", why: "It's income with or without a form." },
              { text: "Ask the bank to take it back", why: "You keep the interest. You just report it." },
              { text: "Report the $7", why: "Small amounts count too." },
            ],
            answer: 2,
          },
          {
            id: "money-tax-3",
            prompt: "Mia is in the 12% bracket. She has a $400 gain on stock she held for 8 months. What's the tax on it?",
            choices: [
              { text: "$48", why: "It's taxed like pay: $400 × 0.12." },
              { text: "$0, because it's an investment", why: "Gains are taxed when you sell." },
              { text: "$400", why: "Tax takes a part of the gain, not all of it." },
            ],
            answer: 0,
          },
          {
            id: "money-tax-4",
            prompt: "You have a $500 gain on one stock and a $200 loss on another, both sold this year. What counts?",
            choices: [
              { text: "$700", why: "A loss takes away from a gain." },
              { text: "A $300 gain", why: "The loss cancels out part of the gain." },
              { text: "Only the loss", why: "Both count." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  simulation: { slug: "tax-time-simulation-2", title: "The Tax Desk" },
  checkpoint: [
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
      id: "u5-challenge-5",
      prompt: "Zuri has $4,000 of taxable income one year, taxed at 10%. What's her federal income tax?",
      choices: [
        { text: "$400", why: "$4,000 × 0.10 = $400." },
        { text: "$40", why: "That's 1%." },
        { text: "$4,000", why: "That's the income, not the tax." },
      ],
      answer: 0,
    },
    {
      id: "u5-challenge-6",
      prompt: "Zuri owes $400 in tax and gets a $400 nonrefundable credit. What's her tax now?",
      choices: [
        { text: "$360", why: "That treats the credit like a deduction." },
        { text: "$0", why: "A credit comes straight off the tax." },
        { text: "She gets $400 back", why: "A nonrefundable credit can't go below zero." },
      ],
      answer: 1,
    },
    {
      id: "u5c3-3",
      prompt: "You're in the 22% bracket. What does a $1,000 deduction save you?",
      choices: [
        { text: "$1,000", why: "That's what a credit would save." },
        { text: "$22", why: "That's the saving on $100." },
        { text: "$220", why: "$1,000 × 0.22 = $220." },
      ],
      answer: 2,
    },
    {
      id: "u5c3-4",
      prompt: "You owe $1,200 and get an $800 credit. What do you owe now?",
      choices: [
        { text: "$400", why: "$1,200 − $800 = $400." },
        { text: "$1,104", why: "That treats the credit like a deduction." },
        { text: "$2,000", why: "A credit lowers your tax." },
      ],
      answer: 0,
    },
    {
      id: "u5c3-5",
      prompt: "You owe $0 and have a $300 refundable credit. What do you get?",
      choices: [
        { text: "Nothing", why: "That's true of a nonrefundable credit." },
        { text: "A $300 refund, if you file", why: "Refundable credits can pay you even when you owe nothing." },
        { text: "A $300 bill", why: "Credits help you." },
      ],
      answer: 1,
    },
    {
      id: "u5c3-6",
      prompt: "Your own deductible costs add up to $9,000. The standard deduction is $16,100. What should you do?",
      choices: [
        { text: "Itemize, to use your receipts", why: "You'd be taxed on $7,100 more." },
        { text: "Add them together", why: "You choose one or the other." },
        { text: "Take the standard deduction", why: "It's the larger one." },
      ],
      answer: 2,
    },
    {
      id: "tt2-1",
      prompt: "Which of these do you report as income?",
      choices: [
        { text: "A $30 birthday gift", why: "Gifts usually aren't income to you." },
        { text: "Stock you own that went up", why: "Not until you sell." },
        { text: "$15 of interest from your bank", why: "Interest is income, even a little." },
      ],
      answer: 2,
    },
    {
      id: "tt2-2",
      prompt: "You sell stock for a gain. How long did you have to hold it for the lower rate?",
      choices: [
        { text: "More than a year", why: "That makes it a long-term gain." },
        { text: "At least a week", why: "That's a short-term gain, taxed like pay." },
        { text: "Until you turn 18", why: "Age doesn't decide this. Time does." },
      ],
      answer: 0,
    },
  ],
};
