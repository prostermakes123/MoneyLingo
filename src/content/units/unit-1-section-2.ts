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
          kind: "months",
          prompt: "Three months of tips",
          bills: 300,
          months: [
            {
              name: "June",
              text: "You wait tables, and it's the busiest month of the year. Your phone and car insurance cost $300 every month. What about the rest?",
              income: 650,
              choices: [
                { text: "Keep the rest for a slower month", outcome: "No new bills and nothing spent. A good month can help pay for a bad one." },
                { text: "Spend $250 on a weekend trip", now: -250, outcome: "It's a great weekend, and you only pay for it once." },
                { text: "Join a $120-a-month climbing gym for three months", monthly: 120, outcome: "It's easy to afford in June. You'll pay the same $120 in July and August, whatever you make." },
              ],
            },
            {
              name: "July",
              text: "The restaurant is quieter. A pair of headphones you like is on sale for $80.",
              income: 380,
              choices: [
                { text: "Skip the headphones", outcome: "The sale ends, and your money is still there." },
                { text: "Buy the headphones for $80", now: -80, outcome: "They sound great. That's $80 less for next month." },
              ],
            },
            {
              name: "August",
              text: "Half the town is away, and tips are the lowest all summer. A friend offers to lend you $100.",
              income: 150,
              choices: [
                { text: "Pay the bills with what you have", outcome: "This is the month your earlier choices were for." },
                { text: "Borrow $100 from your friend", now: 100, owe: 100, outcome: "You have $100 more today, but it isn't income. You have to pay it back." },
              ],
            },
          ],
          stuck: "The bills stayed the same while your income dropped. A plan that only works in a busy month breaks in a slow one, and a new monthly bill makes the slow month harder.",
          ending: "August didn't cover its own bills. Money from the busier months did. That's why it's safer to plan must-pay bills around a slow month.",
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
          kind: "quick-call",
          prompt: "Where does the money come from?",
          jobs: [
            { name: "Employer", icon: "employer", hint: "Did a company hire this person and put them on its payroll?" },
            { name: "Own work", icon: "self", hint: "Is this person finding customers and covering their own costs?" },
            { name: "Investment", icon: "invest", hint: "Is something they own bringing in the money, or is it their work?" },
          ],
          moments: [
            { text: "Dee gets $16 an hour for stocking shelves at a grocery store.", job: 0, why: "The store hired Dee and pays an hourly wage." },
            { text: "Marco designs logos for clients he finds himself.", job: 1, why: "He finds the clients and sets the price, so he's self-employed." },
            { text: "Ivy's savings account pays her $4 in interest.", job: 2, why: "The bank pays her for keeping money there. Her money is doing the earning." },
            { text: "A car dealership pays Sam 2% of every sale he makes.", job: 0, why: "Commission is still pay from an employer. It just depends on how much he sells." },
            { text: "Leo delivers food through an app and buys his own gas.", job: 1, why: "Most delivery apps treat drivers as self-employed. Leo covers his own costs and handles his own taxes." },
            { text: "Ana owns shares in a company, and it sends her a $12 dividend.", job: 2, why: "A dividend is a share of a company's profit, paid to the people who own its stock." },
            { text: "Kai teaches at a school for $46,000 a year.", job: 0, why: "That's a salary: a set amount for the year from an employer." },
          ],
          ending: "Dee and Leo both work for their money, but only Leo has to cover his own costs and set aside his own taxes. Investments can pay you without extra hours, but they usually take money to start, and some can lose value.",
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
        minutes: 5,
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
          title: "Ava's first paycheck",
          body: "Ava works 20 hours at $15 an hour, so her gross pay is $300. Out come $18.60 for Social Security, $4.35 for Medicare and, in this example, $10.05 for federal income tax. That's $33 in deductions. Her net pay is $267.",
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
          kind: "dial",
          prompt: "Fix a $500 plan that costs $560",
          sliders: [
            { name: "Extra shift, take-home pay", unit: "dollars", max: 60, step: 10, start: 0 },
            { name: "Eating out", unit: "dollars", max: 200, step: 10, start: 180 },
            { name: "Clothes", unit: "dollars", max: 200, step: 10, start: 100 },
            { name: "Games and streaming", unit: "dollars", max: 200, step: 10, start: 60 },
            { name: "Savings", unit: "dollars", max: 200, step: 10, start: 100 },
          ],
          lines: [
            { name: "Money coming in", unit: "dollars", base: 500, per: [1, 0, 0, 0, 0] },
            { name: "Phone and bus pass", unit: "dollars", base: -120, per: [0, 0, 0, 0, 0] },
            { name: "Everything else in the plan", unit: "dollars", per: [0, -1, -1, -1, -1] },
            { name: "Left over", unit: "dollars", base: 380, per: [1, -1, -1, -1, -1] },
          ],
          rounds: [
            {
              text: "Your plan has a $60 deficit. Close the gap any way you like, but keep at least $50 for savings.",
              goals: [
                { on: "Left over", min: { at: 0, no: "It's still a deficit. Bring in more or plan to spend less." } },
                { on: "Savings", min: { at: 50, no: "That takes too much from savings. Keep at least $50 there." } },
              ],
              why: "The plan covers everything in it now. You can earn more, spend less or do some of both.",
            },
            {
              text: "The restaurant has no extra shifts this month, and a $50 school trip is coming up. Make a surplus of at least $50, and keep $50 or more for savings.",
              goals: [
                { on: "Extra shift, take-home pay", max: { at: 0, no: "There are no extra shifts this month, so set that to $0." } },
                { on: "Left over", min: { at: 50, no: "Your surplus isn't $50 yet. Something in the plan has to shrink." } },
                { on: "Savings", min: { at: 50, no: "Keep at least $50 for savings." } },
              ],
              why: "That's a surplus: more coming in than going out. The trip is paid for before you go.",
            },
          ],
          ending: "You could also have used savings or a credit card. That covers one month, but if the gap comes back, savings run out or the debt grows. Changing the plan works again next month.",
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
        warmUp: {
          kind: "dial",
          prompt: "Split a $2,000 paycheck",
          sliders: [
            { name: "Needs", unit: "dollars", max: 2000, step: 100, start: 0 },
            { name: "Wants", unit: "dollars", max: 2000, step: 100, start: 0 },
            { name: "Savings and extra debt payments", unit: "dollars", max: 2000, step: 100, start: 0 },
          ],
          lines: [
            { name: "Share for needs", unit: "percent", per: [0.05, 0, 0] },
            { name: "Share for wants", unit: "percent", per: [0, 0.05, 0] },
            { name: "Share for savings and debt", unit: "percent", per: [0, 0, 0.05] },
            { name: "Left to split", unit: "dollars", base: 2000, per: [-1, -1, -1] },
          ],
          rounds: [
            {
              text: "Priya takes home $2,000 a month. Split it 50/30/20.",
              goals: [
                { on: "Share for needs", min: { at: 50, no: "Needs should get 50%." }, max: { at: 50, no: "Needs should get 50%." } },
                { on: "Share for wants", min: { at: 30, no: "Wants should get 30%." }, max: { at: 30, no: "Wants should get 30%." } },
                { on: "Share for savings and debt", min: { at: 20, no: "Savings and debt should get 20%." }, max: { at: 20, no: "Savings and debt should get 20%." } },
              ],
              why: "That's $1,000 for needs, $600 for wants and $400 for savings and extra debt payments.",
            },
            {
              text: "Rent goes up, and Priya's needs now cost $1,200. Cover them and still save at least 20%.",
              goals: [
                {
                  on: "Needs",
                  min: { at: 1200, no: "Her needs cost $1,200, so that has to be covered first." },
                  max: { at: 1200, no: "That's more than her needs cost." },
                },
                { on: "Share for savings and debt", min: { at: 20, no: "She wants to keep saving at least 20%." } },
                {
                  on: "Left to split",
                  min: { at: 0, no: "That's more than $2,000. Something has to come down." },
                  max: { at: 0, no: "There's still money left to split." },
                },
              ],
              why: "Needs take 60% now, so wants shrink. The guide bends, but Priya keeps saving.",
            },
            {
              text: "Priya moves in with her aunt, and her needs drop to $400. Save at least half, and keep at least 10% for wants.",
              goals: [
                {
                  on: "Needs",
                  min: { at: 400, no: "Her needs still cost $400." },
                  max: { at: 400, no: "Her needs only cost $400 now." },
                },
                { on: "Share for savings and debt", min: { at: 50, no: "She can save at least half now." } },
                { on: "Share for wants", min: { at: 10, no: "Leave at least 10% for wants. A plan with no fun is hard to keep." } },
                {
                  on: "Left to split",
                  min: { at: 0, no: "That's more than $2,000. Something has to come down." },
                  max: { at: 0, no: "There's still money left to split." },
                },
              ],
              why: "With low bills, she can save far more than 20%. That's a good time to build up savings.",
            },
          ],
          ending: "The same $2,000 was split three different ways, and all three made sense. 50/30/20 is where you start, and your life decides what to change.",
        },
        example: {
          title: "Chris splits a paycheck",
          body: "Chris takes home $2,400 a month. Half is $1,200 for needs like rent and groceries. Then 30% is $720 for wants, and 20% is $480 for savings. But Chris's needs come to $1,400. So Chris trims wants to $520 and still saves $480.",
        },
        activity: {
          kind: "quick-call",
          prompt: "Which part of 50/30/20 is it?",
          jobs: [
            { name: "Needs", icon: "need", hint: "The 50% is for things you have to pay. Could this one be skipped this month?" },
            { name: "Wants", icon: "want", hint: "The 30% is for fun and extras. Is that what this is?" },
            { name: "Savings and debt", icon: "save", hint: "The 20% is money set aside for later, or more than you have to pay on a debt." },
          ],
          moments: [
            { text: "Rent", job: 0, why: "Housing is something you have to pay for, so it's in the 50%." },
            { text: "A music festival ticket", job: 1, why: "It's fun but optional, so it's in the 30%." },
            { text: "$40 into an emergency fund", job: 2, why: "Money set aside for the future goes in the 20%." },
            { text: "The minimum payment on a car loan", job: 0, why: "Required payments count as needs. Only extra payments go in the 20%." },
            { text: "An extra $50 toward a credit card balance", job: 2, why: "Paying more than the minimum clears debt faster, so it's in the 20%." },
            { text: "Upgrading a phone that still works", job: 1, why: "The phone you have does the job. The newer one is a want." },
          ],
          ending: "Debt can go in two places. The minimum payment is a need, because you have to make it. Anything extra goes in the 20%, because it gets you out of debt sooner.",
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
  simulation: "Payday",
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
