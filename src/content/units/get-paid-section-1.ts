import type { Section } from "../schema";

export const section1: Section = {
  title: "Ways to earn",
  lessons: [
    {
      slug: "different-ways-people-earn-money",
      title: "Where Money Comes From",
      content: {
        minutes: 5,
        objectives: ["Tell income from borrowed money", "Compare earning from a job, your own work and investments"],
        opening: {
          kind: "scenario",
          prompt: "You need $100 by Saturday. Where do you get it?",
          choices: [
            { text: "Pick up an extra shift", outcome: "You trade hours for money. It's yours to keep, once taxes come out." },
            { text: "Mow three lawns on your own", outcome: "You set the price and keep what's left after gas. Nobody takes taxes out, so that's your job." },
            { text: "Borrow it from your brother", outcome: "You have $100 on Saturday, and you owe $100 on Sunday. You aren't any better off." },
          ],
        },
        explanation: [
          "Income is money you receive and don't have to pay back. Borrowed money isn't income, because you owe it to someone.",
          "Most income is earned: you work for an employer, or you work for yourself. Unearned income comes from things you own, such as interest from savings, dividends from stocks or rent from property.",
          "Some income is regular, like the same paycheck every two weeks. Some is irregular, like tips or lawn mowing. When yours jumps around, plan your bills around a slow month, not your best one.",
        ],
        vocabulary: [
          { term: "Income", meaning: "Money you receive and don't have to pay back." },
          { term: "Earned income", meaning: "Money from work, for an employer or for yourself." },
          { term: "Unearned income", meaning: "Money from things you own, such as interest, dividends or rent." },
          { term: "Self-employed", meaning: "Working for yourself instead of an employer." },
        ],
        warmUp: {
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
            id: "money-comes-1",
            prompt: "Which of these is unearned income?",
            choices: [
              { text: "$60 in tips from a busy night", why: "You worked for those, so they're earned." },
              { text: "$6 of interest from your savings", why: "Your money did the earning, not your time." },
              { text: "$90 for painting a fence", why: "That's pay for your work, so it's earned." },
            ],
            answer: 1,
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
      slug: "why-some-jobs-pay-more",
      title: "Why Some Jobs Pay More",
      content: {
        minutes: 4,
        objectives: ["Explain why pay differs between jobs", "Weigh the cost of training against higher pay"],
        opening: {
          kind: "scenario",
          prompt: "A town needs one nurse and one movie usher. Forty people can start as ushers tomorrow, and two people are trained nurses. Who should be offered more?",
          choices: [
            { text: "The nurse", outcome: "Nurses are hard to find here and take years to train. An employer has to offer more to get one." },
            { text: "The usher", outcome: "With 40 people ready to start, the theater can fill the job without raising the pay." },
            { text: "The same for both", outcome: "The theater would fill its job in a day. The hospital might wait months, then raise its offer." },
          ],
        },
        explanation: [
          "Pay depends a lot on supply and demand. When many employers want a skill and few people have it, pay tends to rise. When lots of people can do a job right away, it tends to stay lower.",
          "Training usually helps. In 2025, full-time workers age 25 and over with a high school diploma earned a median of $966 a week. With a bachelor's degree, it was $1,578. Those are middle values, not promises. Some trades pay well without a four-year degree.",
          "People in the same job can earn different amounts because of experience, location or the employer. Unfair treatment can play a part too. Under federal law, an employer can't pay you less because of your race or sex.",
        ],
        vocabulary: [
          { term: "Median", meaning: "The middle value. Half of people earn more, and half earn less." },
          { term: "Demand for workers", meaning: "How many workers employers want to hire." },
          { term: "Human capital", meaning: "The skills, training and experience you bring to work." },
        ],
        example: {
          title: "Rosa's welding class",
          body: "Rosa earns $15 an hour stocking shelves. A $4,000 welding course takes six months, and local shops start welders at $21. Working 2,000 hours a year, that's $12,000 more before taxes. The course could pay for itself in about four months of welding, if she finds a job.",
        },
        activity: {
          kind: "sort",
          prompt: "Which way does it push pay for this job?",
          buckets: ["Up", "Down"],
          items: [
            { text: "Three new hospitals open, and all of them need lab technicians", bucket: 0, why: "More employers want the same workers, so they have to compete." },
            { text: "A free app now does most of what the job involved", bucket: 1, why: "Employers need fewer people for that work." },
            { text: "The job needs a license that takes two years to earn", bucket: 0, why: "Fewer people qualify, so employers offer more." },
            { text: "Hundreds of people apply for every opening", bucket: 1, why: "Employers can fill the job without raising the pay." },
            { text: "The work is dangerous, and few people want it", bucket: 0, why: "Extra pay helps bring people in." },
          ],
        },
        questions: [
          {
            id: "pay-more-1",
            prompt: "Every restaurant in town is short of cooks. What will probably happen to cooks' pay?",
            choices: [
              { text: "It will fall, since the restaurants are struggling", why: "They need cooks badly, so offering less would make it worse." },
              { text: "It will rise, as they compete for cooks", why: "High demand and few workers push pay up." },
              { text: "Nothing, because pay is set by law", why: "The law sets a minimum. Employers can pay more." },
            ],
            answer: 1,
          },
          {
            id: "pay-more-2",
            prompt: "The median pay for a job is $48,000. What does that tell you?",
            choices: [
              { text: "Half of the workers earn more, and half earn less", why: "The median is the middle value." },
              { text: "Everyone in the job earns $48,000", why: "Pay is spread out above and below it." },
              { text: "New workers start at $48,000", why: "Starting pay is often below the median." },
            ],
            answer: 0,
          },
          {
            id: "pay-more-3",
            prompt: "A $3,000 course would raise your pay by $250 a month. How long until it pays for itself, before taxes?",
            choices: [
              { text: "3 months", why: "You'd have earned back only $750." },
              { text: "30 months", why: "Divide $3,000 by $250." },
              { text: "12 months", why: "$3,000 ÷ $250 = 12." },
            ],
            answer: 2,
          },
          {
            id: "pay-more-4",
            prompt: "Two people do the same job in different cities, and one earns $4 more an hour. What's a likely reason?",
            choices: [
              { text: "That city has more demand for workers, or higher living costs", why: "Location changes what employers have to pay." },
              { text: "One of them must be paid by mistake", why: "Pay for the same job often differs from place to place." },
              { text: "Federal law sets a different wage for each city", why: "The federal minimum is the same everywhere. Some states and cities set their own." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "understanding-salary-vs-hourly-pay",
      title: "Hourly, Salary, Tips or Gigs",
      content: {
        minutes: 5,
        objectives: ["Compare four ways of being paid", "Work out overtime and what gig work really pays"],
        opening: {
          kind: "scenario",
          prompt: "Two summer jobs: a café pays $14 an hour, and a delivery app says drivers bring in $21 an hour. Which do you take?",
          choices: [
            { text: "The café", outcome: "Your pay is steady, and taxes come out for you. Your hours depend on the schedule." },
            { text: "The delivery app", outcome: "You pick your hours, and you pay for your own gas and repairs. The $21 is before those costs." },
            { text: "Some of each", outcome: "You get steady pay plus extra when you want it, and two kinds of income to track at tax time." },
          ],
        },
        explanation: [
          "Hourly workers earn a wage for each hour. Most must get at least 1.5 times their rate for hours over 40 in a week. Salaried workers get a set yearly amount, and many don't get overtime. To compare them, use 2,080 hours: 40 hours × 52 weeks.",
          "The federal minimum wage is $7.25 an hour, and many states set a higher one. For tipped workers, federal law lets the employer pay as little as $2.13 an hour, but tips have to bring it up to at least $7.25. If they don't, the employer makes up the difference.",
          "Commission is a share of what you sell. Gig workers are usually self-employed, so take away gas and other costs before you compare. A job that brings in more can leave you with less.",
        ],
        vocabulary: [
          { term: "Wage", meaning: "Pay for each hour you work." },
          { term: "Salary", meaning: "A set yearly pay, split into equal checks." },
          { term: "Overtime", meaning: "Extra pay for working over 40 hours in a week." },
          { term: "Commission", meaning: "Pay based on how much you sell." },
        ],
        example: {
          title: "Which job pays more?",
          body: "Job A pays $22 an hour for 40 hours a week, with overtime when it's busy. Job B is a $50,000 salary with no overtime, and people there work about 50 hours. A comes to about $45,760 a year. B works out to about $19.23 an hour. B pays more in total, but A pays more for each hour.",
        },
        activity: {
          kind: "dial",
          prompt: "Plan a week of café shifts and deliveries",
          sliders: [
            { name: "Café hours, at $14", unit: "hours", max: 20, step: 1, start: 0 },
            { name: "Delivery hours", unit: "hours", max: 20, step: 1, start: 0 },
          ],
          lines: [
            { name: "Café pay", unit: "dollars", per: [14, 0] },
            { name: "Deliveries bring in, $21 an hour", unit: "dollars", per: [0, 21] },
            { name: "Gas and car costs, $6 an hour", unit: "dollars", per: [0, -6] },
            { name: "What you make, before taxes", unit: "dollars", per: [14, 15] },
          ],
          rounds: [
            {
              text: "Work only at the café and earn exactly $140.",
              goals: [
                {
                  on: "Café pay",
                  min: { at: 140, no: "Your café pay is still under $140." },
                  max: { at: 140, no: "Your café pay is over $140 now." },
                },
                { on: "Delivery hours", max: { at: 0, no: "Leave deliveries at 0 for this one." } },
              ],
              why: "Ten hours at $14 is $140. There are no costs to take away.",
            },
            {
              text: "Now only deliveries. Make at least $140 in as few hours as you can.",
              goals: [
                { on: "Café hours, at $14", max: { at: 0, no: "Set the café hours back to 0." } },
                { on: "What you make, before taxes", min: { at: 140, no: "Look at the last line. After costs, it's under $140." } },
                { on: "Delivery hours", max: { at: 10, no: "That's enough money, but fewer hours would do it." } },
              ],
              why: "It takes 10 hours, the same as the café. The app says $210, but $60 goes to gas and car costs.",
            },
            {
              text: "You have 8 hours at the café. Add just enough deliveries to make at least $200.",
              goals: [
                {
                  on: "Café hours, at $14",
                  min: { at: 8, no: "Set the café hours to 8 first." },
                  max: { at: 8, no: "Set the café hours to 8 first." },
                },
                { on: "What you make, before taxes", min: { at: 200, no: "You're still under $200 after costs." } },
                { on: "Delivery hours", max: { at: 6, no: "You're past $200. Try fewer deliveries." } },
              ],
              why: "The café pays $112, and six hours of deliveries adds $90 after costs. That's $202.",
            },
          ],
          ending: "The app's $21 an hour was really $15, close to the café's $14. Compare jobs after costs, and remember that gig workers set aside their own taxes.",
        },
        questions: [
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
            id: "pay-types-1",
            prompt: "A server earns $2.13 an hour plus tips. On a slow week, it all averages $6 an hour. What must a covered employer do under federal law?",
            choices: [
              { text: "Nothing, since slow weeks are part of the job", why: "Tipped workers are still owed the full minimum wage." },
              { text: "Take the shortfall out of next week's tips", why: "Tips belong to the workers." },
              { text: "Add enough to reach $7.25 an hour", why: "Tips and pay together have to reach the minimum. State rules may require more." },
            ],
            answer: 2,
          },
          {
            id: "pay-types-2",
            prompt: "Job A is a $41,000 salary for 40 hours a week. Job B pays $20 an hour for the same hours. Which pays more in a year?",
            choices: [
              { text: "Job A, by about $1,000", why: "Work out Job B's year: $20 × 2,080 hours." },
              { text: "Job B, by about $600", why: "$20 × 2,080 = $41,600." },
              { text: "You can't compare them", why: "You can, once both are yearly amounts." },
            ],
            answer: 1,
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
        ],
      },
    },
    {
      slug: "comparing-job-benefits",
      title: "The Perks Behind the Pay",
      content: {
        minutes: 4,
        objectives: ["Put a dollar value on job benefits", "Weigh perks you can't put a price on"],
        opening: {
          kind: "scenario",
          prompt: "Two full-time offers. One pays $44,000 and nothing else. The other pays $40,000 with health insurance, a retirement match and Fridays from home. Which one?",
          choices: [
            { text: "The $44,000 job", outcome: "You get more cash each payday. You also have to pay for all of your own insurance and retirement savings." },
            { text: "The $40,000 job", outcome: "Your checks are smaller, but the benefits could be worth more than the $4,000 difference." },
            { text: "I'd ask questions first", outcome: "Good ones are what the health plan costs you, when the match starts and how many days off you get." },
          ],
        },
        explanation: [
          "Pay is only part of an offer. Many jobs add benefits: health insurance, paid time off, a retirement match or help with tuition. Pay plus the value of benefits is your total compensation.",
          "Put a dollar value on what you can. If an employer pays $400 a month toward your health plan, that's $4,800 a year. A 3% match on a $40,000 salary is up to $1,200. With a match, you usually have to put in your own money first. Matched money may take years to become fully yours, which is called vesting.",
          "Some perks have no price tag, such as flexible hours, a short trip to work or a chance to learn. They still count. You might take less pay for a schedule that fits school.",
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
          prompt: "Can you put a price on it?",
          buckets: ["Pay", "Benefit with a dollar value", "Perk without a price"],
          items: [
            { text: "$17 for each hour you work", bucket: 0, why: "That's your wage." },
            { text: "The company pays $350 a month toward your health plan", bucket: 1, why: "It isn't in your check, but it's worth $4,200 a year." },
            { text: "You can start at 10 instead of 8", bucket: 2, why: "There's no dollar amount, but it could matter a lot to you." },
            { text: "Two weeks of paid vacation", bucket: 1, why: "You're paid for days you don't work, so you can work out the value." },
            { text: "A $500 bonus in December", bucket: 0, why: "It's extra pay, and it's taxed like pay." },
            { text: "A manager who teaches you new skills", bucket: 2, why: "It could raise your pay later, but nobody can say by how much." },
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
      id: "gpc1-1",
      prompt: "A new law says drone pilots need a license, and only a few people have one. What's likely to happen to their pay?",
      choices: [
        { text: "It rises, because few people qualify", why: "Employers have to compete for them." },
        { text: "It falls, because the job is harder to get", why: "Harder to get means fewer workers, which pushes pay up." },
        { text: "It drops to the minimum wage", why: "That's more likely when almost anyone can do the job." },
      ],
      answer: 0,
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
  ],
};
