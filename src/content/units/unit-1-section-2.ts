import type { Section } from "../schema";

export const section2: Section = {
  title: "Income meets budget",
  lessons: [
    {
      slug: "understanding-income",
      title: "Understanding Income",
      content: {
        minutes: 4,
        objectives: ["Say what counts as income and what doesn't", "Plan around pay that changes from month to month"],
        explanation: [
          "Income is money you receive that you don't have to pay back. A paycheck is income. So are tips, and interest from a savings account.",
          "Borrowed money isn't income. If a friend lends you $50, you have $50 more today, but you also owe $50.",
          "Some income is regular, like the same paycheck every two weeks. Some is irregular, like tips or summer lawn mowing. When your income jumps around, plan your must-pay bills around a slow month, not your best one.",
        ],
        vocabulary: [
          { term: "Income", meaning: "Money you receive and don't have to pay back." },
          { term: "Regular income", meaning: "Money that arrives in about the same amount on a schedule." },
          { term: "Irregular income", meaning: "Money that changes in amount or timing." },
        ],
        example: {
          title: "Tariq's three months",
          body: "Tariq mows lawns. He made $420 in June, $510 in July and $180 in September. If he signs up for $300 of monthly bills because of July, September leaves him $120 short. Planning around $180 keeps him safe, and the busier months give him extra to save.",
        },
        activity: {
          kind: "scenario",
          prompt: "You wait tables and usually take home about $400 a month. This month you made $650. What do you do with the extra $250?",
          choices: [
            { text: "Save it for a slower month", outcome: "Two months later you make only $300. The savings cover the gap, and nothing gets paid late." },
            { text: "Sign up for a $100 monthly membership", outcome: "It fits this month. When you're back to $400, the $100 still comes out every month, and money feels tight." },
            { text: "Save $200 and spend $50 on something fun", outcome: "You enjoy some of it now and still have $200 ready for a slow month. No new monthly bill, either." },
          ],
        },
        questions: [
          {
            id: "income-1",
            prompt: "Which of these is income?",
            choices: [
              { text: "$100 borrowed from your sister", why: "You have to pay it back, so it's a debt, not income." },
              { text: "$100 moved from savings to checking", why: "It was already yours. Moving it doesn't bring in anything new." },
              { text: "$100 in tips from a Saturday shift", why: "You earned it and don't owe it to anyone, so it's income." },
            ],
            answer: 2,
          },
          {
            id: "income-2",
            prompt: "Which one is irregular income?",
            choices: [
              { text: "Selling handmade earrings at weekend markets", why: "Sales change from one market to the next, so this income is irregular." },
              { text: "The same $900 paycheck every two weeks", why: "The amount and timing stay the same, so it's regular." },
              { text: "A fixed $50 allowance every Friday", why: "It's the same amount on a schedule, so it's regular." },
            ],
            answer: 0,
          },
          {
            id: "income-3",
            prompt: "Kira made $300, $520 and $280 over three months. What's the safest amount to plan her monthly bills around?",
            choices: [
              { text: "$520", why: "That was her best month. She'd come up short in the other two." },
              { text: "$280", why: "If her bills fit her slowest month, they fit the better months too." },
              { text: "$1,100", why: "That's all three months added together, not one month's income." },
            ],
            answer: 1,
          },
          {
            id: "income-4",
            prompt: "Why isn't a loan counted as income?",
            choices: [
              { text: "Loans are always small", why: "Some loans are huge, like the ones people use to buy homes. Size isn't the reason." },
              { text: "Loans never come as cash", why: "They can. How the money arrives isn't what matters." },
              { text: "Banks don't allow it", why: "It isn't about bank rules. It's about whether you owe the money." },
              { text: "You have to pay it back", why: "A loan adds money today and an equal debt, so you aren't any better off." },
            ],
            answer: 3,
          },
        ],
      },
    },
    {
      slug: "different-ways-people-earn-money",
      title: "Different Ways People Earn Money",
      content: {
        minutes: 4,
        objectives: ["Compare common ways of getting paid", "Know what changes when you work for yourself"],
        explanation: [
          "Many people work for an employer. Hourly workers earn a wage for each hour. Salaried workers earn a set amount for the year, split across paychecks. Some jobs add tips, or a commission, which is a share of what you sell.",
          "Other people work for themselves. They might run a business, freelance or do gig work through an app. They choose more of their own hours, but they pay their own costs, and usually no one takes taxes out for them.",
          "Money can also earn money. Savings can pay interest, some stocks pay dividends, and property can bring in rent. This often takes money to start with, and with investments you can lose some of it.",
        ],
        vocabulary: [
          { term: "Wage", meaning: "Pay for each hour you work." },
          { term: "Salary", meaning: "A set amount of pay for the year, split across paychecks." },
          { term: "Commission", meaning: "Pay based on how much you sell." },
          { term: "Self-employed", meaning: "Working for yourself instead of an employer." },
        ],
        example: {
          title: "Two ways to earn $200",
          body: "Bea works 10 hours at a bookstore for $20 an hour, which comes to $200. Leo gets $200 for delivering food, but he spends $35 on gas. Leo really made $165, and he needs to set some aside for taxes himself.",
        },
        activity: {
          kind: "sort",
          prompt: "Where does the money come from?",
          buckets: ["Employer", "Own work", "Investment"],
          items: [
            { text: "$16 an hour stocking shelves at a grocery store", bucket: 0, why: "The store hires you and pays an hourly wage." },
            { text: "Designing logos for your own clients", bucket: 1, why: "You find the clients and set the price, so you're self-employed." },
            { text: "Interest on a savings account", bucket: 2, why: "The bank pays you for keeping money there. Your money is doing the earning." },
            { text: "A car dealership paying you 2% of each sale", bucket: 0, why: "It's a commission, and here it comes from an employer." },
          ],
        },
        questions: [
          {
            id: "earning-1",
            prompt: "Noor earns $17 an hour and works 12 hours. What does she earn before anything is taken out?",
            choices: [
              { text: "$204", why: "Wage times hours: $17 × 12 = $204." },
              { text: "$29", why: "That adds the two numbers. Hourly pay is multiplied by hours." },
              { text: "$170", why: "That's 10 hours of pay. Noor worked 12." },
            ],
            answer: 0,
          },
          {
            id: "earning-2",
            prompt: "Which worker is paid by commission?",
            choices: [
              { text: "A lifeguard who earns $18 an hour", why: "Pay for each hour is a wage." },
              { text: "A teacher who earns $55,000 a year", why: "A set yearly amount is a salary." },
              { text: "A salesperson who earns 5% of each sale", why: "Commission depends on how much you sell." },
            ],
            answer: 2,
          },
          {
            id: "earning-3",
            prompt: "Mina earns $150 walking dogs through an app and spends $20 on supplies. What did she really make, before taxes?",
            choices: [
              { text: "$150", why: "That's before her costs. Self-employed workers pay their own." },
              { text: "$130", why: "What she took in minus her costs: $150 − $20 = $130." },
              { text: "$170", why: "Costs come off what you earn. They don't add to it." },
            ],
            answer: 1,
          },
          {
            id: "earning-4",
            prompt: "What usually changes when you're self-employed?",
            choices: [
              { text: "You don't owe taxes", why: "Self-employed people owe taxes too. In the U.S., you generally have to file once you clear $400 in a year, even from a side job." },
              { text: "Your pay is the same every month", why: "It's often less steady, because it depends on finding work." },
              { text: "You usually set aside your own tax money", why: "An employer normally takes taxes out of each paycheck. On your own, that's your job." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "gross-income-vs-net-income",
      title: "Gross Income vs. Net Income",
      content: {
        minutes: 4,
        objectives: ["Tell gross pay from net pay", "Work out take-home pay from a simple pay stub"],
        explanation: [
          "Gross income is everything you earn before anything is taken out. Net income is what's left after deductions. It's also called take-home pay, because it's the amount you can actually use.",
          "Some deductions are required. Most U.S. workers pay 6.2% of their wages for Social Security and 1.45% for Medicare. Federal income tax may come out too, and in many states, state income tax.",
          "Others depend on your job and your choices, like health insurance or saving for retirement. When you plan your spending, start with net income. You can't spend money that never reaches you.",
        ],
        vocabulary: [
          { term: "Gross income", meaning: "What you earn before anything is taken out." },
          { term: "Net income", meaning: "What you take home after deductions." },
          { term: "Deduction", meaning: "Money taken out of your pay, such as for taxes or insurance." },
        ],
        example: {
          title: "Ava's first paycheck",
          body: "Ava works 20 hours at $15 an hour, so her gross pay is $300. Out come $18.60 for Social Security, $4.35 for Medicare and, in this example, $10.05 for federal income tax. That's $33 in deductions. Her net pay is $267.",
        },
        activity: {
          kind: "sort",
          prompt: "Is it part of gross pay, or taken out to get net pay?",
          buckets: ["Part of gross", "Taken out"],
          items: [
            { text: "Pay for 25 hours of work", bucket: 0, why: "Your hourly pay is earned, so it counts toward gross." },
            { text: "Social Security tax", bucket: 1, why: "It's taken from your pay before you get it." },
            { text: "Extra pay for overtime hours", bucket: 0, why: "Overtime is money you earned, so it adds to gross pay." },
            { text: "Your share of health insurance", bucket: 1, why: "If you sign up through work, your share usually comes out of your paycheck." },
          ],
        },
        questions: [
          {
            id: "gross-net-1",
            prompt: "Diego's gross pay is $500, and $85 is taken out. What's his net pay?",
            choices: [
              { text: "$585", why: "Deductions are subtracted, not added." },
              { text: "$415", why: "Gross minus deductions: $500 − $85 = $415." },
              { text: "$85", why: "That's what was taken out, not what Diego keeps." },
              { text: "$500", why: "That's gross pay, before deductions." },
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
            id: "gross-net-3",
            prompt: "A job offers $18 an hour for 20 hours a week. What does the $360 a week tell you?",
            choices: [
              { text: "Your take-home pay", why: "Taxes and other deductions still have to come out." },
              { text: "Your deductions", why: "Deductions are what's taken out. The $360 is what you earn." },
              { text: "Your gross pay", why: "Hours times wage gives gross pay. Your net pay will be lower." },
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
      slug: "what-is-a-budget",
      title: "What Is a Budget?",
      content: {
        minutes: 4,
        objectives: ["Explain what a budget does", "Tell a surplus from a deficit"],
        explanation: [
          "A budget is a plan for your money. You list what's coming in, decide where it goes, and compare the two. Most people do it by the month, because many bills come monthly.",
          "If you bring in more than you spend, you have a surplus. If you spend more than you bring in, you have a deficit, and the difference has to come from savings or borrowing.",
          "A budget isn't a punishment. It can include fun. The point is to decide before the money is gone, then change the plan when life changes.",
        ],
        vocabulary: [
          { term: "Budget", meaning: "A plan for the money you bring in and spend." },
          { term: "Surplus", meaning: "Money left over when income is higher than spending." },
          { term: "Deficit", meaning: "The shortfall when spending is higher than income." },
        ],
        example: {
          title: "Where did Sofia's money go?",
          body: "Sofia takes home $600 a month and always runs out. She writes it all down: $220 for car insurance and gas, $190 for eating out, $90 for clothes, $40 for subscriptions and $100 for savings. That's $640, a $40 deficit. Now she can see it, she trims eating out to $150 and breaks even.",
        },
        activity: {
          kind: "scenario",
          prompt: "You take home $500 this month, but your plan adds up to $560. How do you close the $60 gap?",
          choices: [
            { text: "Cut eating out by $60", outcome: "The plan balances this month, and you can do it again next month. You do have to pack more lunches." },
            { text: "Pick up an extra shift", outcome: "It works if the hours are there and you have the time. Remember to count what you take home, not gross pay." },
            { text: "Use $60 from savings", outcome: "The bills get paid today. If the gap comes back every month, though, your savings will run out." },
            { text: "Put $60 on a credit card", outcome: "Nothing changes this month. Next month you have the same gap plus $60 to pay back, and maybe interest." },
          ],
        },
        questions: [
          {
            id: "budget-1",
            prompt: "What's the best description of a budget?",
            choices: [
              { text: "A list of things you can't buy", why: "A budget can include fun. It's about choosing, not banning." },
              { text: "A record of your bank balance", why: "A balance shows what you have now. A budget plans where money will go." },
              { text: "A plan for what comes in and what goes out", why: "It covers both sides, income and spending, before the month happens." },
            ],
            answer: 2,
          },
          {
            id: "budget-2",
            prompt: "Jamal takes home $900 and spends $820. What does he have?",
            choices: [
              { text: "An $80 surplus", why: "$900 − $820 leaves $80 he can save or use for a goal." },
              { text: "An $80 deficit", why: "A deficit means spending more than you bring in. Jamal spent less." },
              { text: "A balanced budget with nothing left", why: "He'd have to spend all $900 for that. He has $80 left." },
            ],
            answer: 0,
          },
          {
            id: "budget-3",
            prompt: "Elena takes home $1,200 and plans $700 for rent, $300 for food and $260 for everything else. What's true?",
            choices: [
              { text: "She has a $60 surplus", why: "Her plan adds up to $1,260, which is more than she brings in." },
              { text: "She has a $60 deficit", why: "$700 + $300 + $260 = $1,260, which is $60 more than $1,200." },
              { text: "Her budget is balanced", why: "It would balance at $1,200. Her plan comes to $1,260." },
            ],
            answer: 1,
          },
          {
            id: "budget-4",
            prompt: "Your hours get cut halfway through the month. What should happen to your budget?",
            choices: [
              { text: "Nothing, because a budget can't change", why: "A plan built on the old income no longer works." },
              { text: "Throw it out until things settle", why: "This is when a plan helps most." },
              { text: "Double your spending to use it up", why: "With less coming in, spending more makes the gap bigger." },
              { text: "Update it to match the lower income", why: "Budgets are meant to change. Adjusting early gives you more choices." },
            ],
            answer: 3,
          },
        ],
      },
    },
    {
      slug: "the-50-30-20-budgeting-framework",
      title: "The 50/30/20 Budgeting Framework",
      content: {
        minutes: 5,
        objectives: ["Split take-home pay into 50/30/20", "Know when the framework needs adjusting"],
        explanation: [
          "The 50/30/20 framework is a simple starting point for a budget. Up to 50% of your take-home pay goes to needs, 30% to wants, and 20% to savings and paying down debt faster.",
          "To use it, multiply your net income by 0.50, 0.30 and 0.20. Minimum payments on debt count as needs, because you have to make them. Anything extra you pay on a debt goes in the 20%.",
          "It's a guide, not a rule. Where rent is high, needs can take far more than 50%. If you live at home and have few bills, you might save much more than 20%.",
        ],
        vocabulary: [
          { term: "50/30/20", meaning: "A guide that splits take-home pay into needs, wants, and savings or extra debt payments." },
          { term: "Minimum payment", meaning: "The least you must pay on a debt each month." },
          { term: "Framework", meaning: "A starting structure you can adjust to fit." },
        ],
        example: {
          title: "Chris splits a paycheck",
          body: "Chris takes home $2,400 a month. Half is $1,200 for needs like rent and groceries. Then 30% is $720 for wants, and 20% is $480 for savings. But Chris's needs come to $1,400. So Chris trims wants to $520 and still saves $480.",
        },
        activity: {
          kind: "sort",
          prompt: "Which part of 50/30/20 does it belong in?",
          buckets: ["Needs", "Wants", "Savings and debt"],
          items: [
            { text: "Rent", bucket: 0, why: "Housing is something you have to pay for, so it's in the 50%." },
            { text: "A music festival ticket", bucket: 1, why: "It's fun but optional, so it's in the 30%." },
            { text: "Building an emergency fund", bucket: 2, why: "Money set aside for the future goes in the 20%." },
            { text: "The minimum payment on a car loan", bucket: 0, why: "Required payments count as needs. Only extra payments go in the 20%." },
            { text: "An extra $50 toward a credit card balance", bucket: 2, why: "Paying more than the minimum clears debt faster, so it's in the 20%." },
          ],
        },
        questions: [
          {
            id: "fifty-thirty-1",
            prompt: "Hana takes home $2,000 a month. How much does 50/30/20 suggest for wants?",
            choices: [
              { text: "$600", why: "Wants get 30%: $2,000 × 0.30 = $600." },
              { text: "$1,000", why: "That's 50%, the share for needs." },
              { text: "$400", why: "That's 20%, the share for savings and extra debt payments." },
            ],
            answer: 0,
          },
          {
            id: "fifty-thirty-2",
            prompt: "Which income do you split when you use 50/30/20?",
            choices: [
              { text: "Gross income", why: "Some of that goes to taxes and other deductions before you ever see it." },
              { text: "Your best month's income", why: "That would set your spending too high for most months." },
              { text: "Take-home pay", why: "You can only divide up money that reaches you, so use net income." },
            ],
            answer: 2,
          },
          {
            id: "fifty-thirty-3",
            prompt: "Ray's rent and groceries take 65% of his take-home pay. What does that mean?",
            choices: [
              { text: "He has failed at budgeting", why: "Housing costs vary a lot. The percentages are a guide, not a grade." },
              { text: "He needs to shrink wants, savings or both to fit", why: "Needs took 65%, so 35% is left to share between wants and savings." },
              { text: "He should skip some rent", why: "Rent is a need, and missing it can lead to fees or losing his home." },
            ],
            answer: 1,
          },
          {
            id: "fifty-thirty-4",
            prompt: "Tess lives at home, has almost no bills and takes home $400 a month. What's a sensible way to use 50/30/20?",
            choices: [
              { text: "Spend 50% on needs even if she has to invent some", why: "The 50% is a limit to aim for, not an amount you have to spend." },
              { text: "Ignore saving until she moves out", why: "Low bills make this one of the easiest times to save." },
              { text: "Save more than 20%, since her needs are small", why: "The framework bends. Lower needs leave more room for savings." },
            ],
            answer: 2,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u1c2-1",
      prompt: "Which of these is not income?",
      choices: [
        { text: "Interest from a savings account", why: "The bank pays it to you and you keep it, so it's income." },
        { text: "A $200 loan from a credit union", why: "It has to be paid back, so it's debt." },
        { text: "Pay from a weekend job", why: "You earned it and don't owe it back, so it's income." },
      ],
      answer: 1,
    },
    {
      id: "u1c2-2",
      prompt: "Ben's freelance income was $700, $450 and $900. Which monthly bill total would he have covered every month?",
      choices: [
        { text: "$450", why: "His slowest month brought in $450, so bills at that level always fit." },
        { text: "$700", why: "In the $450 month he'd have been $250 short." },
        { text: "$900", why: "Only his best month would have covered it." },
      ],
      answer: 0,
    },
    {
      id: "u1c2-3",
      prompt: "Nadia earns $48,000 a year, split into equal paychecks, however many hours she works. What is that?",
      choices: [
        { text: "A wage", why: "A wage is paid for each hour worked." },
        { text: "A commission", why: "A commission depends on how much you sell." },
        { text: "A salary", why: "It's a set amount for the year, split across paychecks." },
      ],
      answer: 2,
    },
    {
      id: "u1c2-4",
      prompt: "Omar takes in $240 cutting grass and spends $45 on gas and supplies. What did he make before taxes?",
      choices: [
        { text: "$285", why: "Costs are subtracted, not added." },
        { text: "$195", why: "$240 − $45 = $195. When you work for yourself, costs come off first." },
        { text: "$240", why: "That's before his costs." },
      ],
      answer: 1,
    },
    {
      id: "u1c2-5",
      prompt: "Lily works 15 hours at $16 an hour and has $28 taken out. What's her net pay?",
      choices: [
        { text: "$240", why: "That's her gross pay: 15 × $16. The $28 still has to come out." },
        { text: "$268", why: "Deductions are subtracted from gross pay, not added." },
        { text: "$28", why: "That's the deductions. Net pay is what's left." },
        { text: "$212", why: "Gross is 15 × $16 = $240, and $240 − $28 = $212." },
      ],
      answer: 3,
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
    {
      id: "u1c2-7",
      prompt: "Andre takes home $1,500 and spends $1,590. What does he have?",
      choices: [
        { text: "A $90 surplus", why: "A surplus means money is left over. Andre spent more than he brought in." },
        { text: "A balanced budget", why: "His spending would have to equal $1,500." },
        { text: "A $90 deficit", why: "$1,590 − $1,500 = $90 more going out than coming in." },
      ],
      answer: 2,
    },
    {
      id: "u1c2-8",
      prompt: "Grace covers a $75 gap from savings every single month. What's the problem?",
      choices: [
        { text: "Savings should never be used", why: "Savings are there to be used. The trouble is needing them every month for the same gap." },
        { text: "Her savings will run out, so the budget needs to change", why: "A one-time gap is fine. A monthly one means spending is too high or income too low." },
        { text: "There isn't one", why: "At $75 a month, she uses up $900 a year." },
      ],
      answer: 1,
    },
    {
      id: "u1c2-9",
      prompt: "With $3,000 of take-home pay, how much does 50/30/20 suggest for savings and extra debt payments?",
      choices: [
        { text: "$600", why: "That share is 20%: $3,000 × 0.20 = $600." },
        { text: "$900", why: "That's 30%, the share for wants." },
        { text: "$1,500", why: "That's 50%, the share for needs." },
      ],
      answer: 0,
    },
    {
      id: "u1c2-10",
      prompt: "In 50/30/20, where does the minimum payment on a credit card go?",
      choices: [
        { text: "Wants", why: "You have to make the payment, whatever you bought with the card." },
        { text: "Savings and debt", why: "Only extra payments above the minimum go there." },
        { text: "Needs", why: "The minimum is required each month, so it counts as a need." },
      ],
      answer: 2,
    },
  ],
};
