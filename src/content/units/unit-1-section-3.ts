import type { Section } from "../schema";

export const section3: Section = {
  title: "Spending on purpose",
  lessons: [
    {
      slug: "fixed-vs-variable-expenses",
      title: "Fixed vs. Variable Expenses",
      content: {
        minutes: 4,
        objectives: ["Tell fixed expenses from variable ones", "Plan ahead for bills that don't come every month"],
        explanation: [
          "An expense is anything you spend money on. A fixed expense costs the same each time, like rent on a lease or a phone plan. A variable expense changes, like groceries, gas or eating out.",
          "The difference helps when money is tight. Variable expenses are usually the quickest to cut, because you make those choices every week. Fixed ones often take a bigger step, like switching plans or moving.",
          "Watch for expenses that come once in a while, like a yearly fee or new tires. Divide the cost by the number of months until it's due, and set that much aside each month.",
        ],
        vocabulary: [
          { term: "Fixed expense", meaning: "A cost that stays the same each time, like a phone plan." },
          { term: "Variable expense", meaning: "A cost that changes with your choices or how much you use." },
          { term: "Occasional expense", meaning: "A cost that comes up only now and then, like a yearly fee." },
        ],
        example: {
          title: "Malik's surprise bill",
          body: "Malik pays $35 a month for his phone and between $60 and $110 for gas. In March, a $120 yearly parking permit catches him off guard. Next year he sets aside $10 a month, since $120 ÷ 12 = $10, and the bill is no surprise.",
        },
        activity: {
          kind: "sort",
          prompt: "What kind of expense is it?",
          buckets: ["Fixed", "Variable", "Occasional"],
          items: [
            { text: "A $12 monthly streaming plan", bucket: 0, why: "The price is the same every month. It's a want, but it's still fixed." },
            { text: "Gas for the car", bucket: 1, why: "It changes with how far you drive and the price at the pump." },
            { text: "A yearbook you buy each spring", bucket: 2, why: "It comes once a year, so saving a little each month makes it easier." },
            { text: "Eating out with friends", bucket: 1, why: "You decide how often you go and what you order, so the total changes." },
          ],
        },
        questions: [
          {
            id: "fixed-variable-1",
            prompt: "Which of these is a fixed expense?",
            choices: [
              { text: "A $45 monthly gym membership", why: "It costs $45 every month whether you go once or twenty times." },
              { text: "Snacks after practice", why: "The total depends on what you buy, so it's variable." },
              { text: "Birthday gifts for friends and family", why: "These come up now and then, and the cost changes." },
            ],
            answer: 0,
          },
          {
            id: "fixed-variable-2",
            prompt: "Yuki needs to cut $30 from this week's spending. Where is it usually quickest to look?",
            choices: [
              { text: "Rent", why: "Rent is set by a lease, so it's hard to change in a week." },
              { text: "Eating out", why: "It's a variable expense she controls every day, so she can cut back right away." },
              { text: "A car payment", why: "The loan sets the payment. Skipping it can lead to fees." },
            ],
            answer: 1,
          },
          {
            id: "fixed-variable-3",
            prompt: "A $180 sports fee is due in six months. How much should you set aside each month?",
            choices: [
              { text: "$180", why: "That's the whole fee in one month. You have six months to spread it out." },
              { text: "$15", why: "That's $180 spread over 12 months. The fee is due in six, so you'd be $90 short." },
              { text: "$30", why: "$180 ÷ 6 months = $30 a month." },
            ],
            answer: 2,
          },
          {
            id: "fixed-variable-4",
            prompt: "Is every fixed expense a need?",
            choices: [
              { text: "Yes, because you have to pay it", why: "You agreed to pay it, but you may be able to cancel. A game subscription is fixed and it's a want." },
              { text: "No, a fixed expense can be a want", why: "Fixed describes how the cost behaves. Need or want describes whether you could go without it." },
              { text: "Yes, because it never changes", why: "A steady price doesn't make something necessary." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "tracking-your-spending",
      title: "Tracking Your Spending",
      content: {
        minutes: 4,
        objectives: ["Pick a way to track spending that you'll stick with", "Use categories to spot patterns"],
        explanation: [
          "Tracking means writing down what you actually spend. Guesses are often wrong, because small purchases are easy to forget.",
          "Use whatever you'll keep up with: a notebook, a spreadsheet, or the list of transactions in your bank's app. Record each purchase, put it in a category such as food or transportation, and add up each category every week.",
          "Then look for patterns. You aren't trying to feel bad about a purchase. You're checking whether your money is going where you want it to go.",
        ],
        vocabulary: [
          { term: "Transaction", meaning: "One movement of money, like a purchase or a deposit." },
          { term: "Category", meaning: "A group for similar spending, like food or transportation." },
          { term: "Spending leak", meaning: "Small, regular purchases that add up without you noticing." },
        ],
        example: {
          title: "Isla's iced coffees",
          body: "Isla guesses she spends about $20 a month on coffee. She tracks it for four weeks and counts 14 drinks at $5 each, which is $70. She doesn't quit. She picks two a week, spends about $40, and puts the other $30 toward concert tickets.",
        },
        activity: {
          kind: "sort",
          prompt: "Put each purchase in a category.",
          buckets: ["Food", "Transportation", "Fun"],
          items: [
            { text: "$9 for chips and a drink at a gas station", bucket: 0, why: "Go by what you bought, not where. Snacks are food." },
            { text: "$25 to refill a transit card", bucket: 1, why: "It pays for getting around." },
            { text: "$14 for a movie ticket", bucket: 2, why: "It's entertainment, so it goes under fun." },
            { text: "$12 to park at a baseball game", bucket: 1, why: "Parking is a cost of getting there. You could also call it fun, as long as you do it the same way every time." },
          ],
        },
        questions: [
          {
            id: "tracking-1",
            prompt: "Why track spending instead of estimating it?",
            choices: [
              { text: "Tracking makes things cheaper", why: "Prices stay the same. What changes is how much you know." },
              { text: "Banks require it", why: "Nobody requires it. You do it for yourself." },
              { text: "Small purchases are easy to forget", why: "Writing them down shows what you really spend, not what you remember." },
            ],
            answer: 2,
          },
          {
            id: "tracking-2",
            prompt: "Caleb buys a $3 energy drink 20 times in a month. How much is that?",
            choices: [
              { text: "$60", why: "$3 × 20 = $60. Small purchases add up fast." },
              { text: "$23", why: "That adds the two numbers. Multiply the price by how many he bought." },
              { text: "$30", why: "That would be 10 drinks. He bought 20." },
            ],
            answer: 0,
          },
          {
            id: "tracking-3",
            prompt: "What's the best tracking method?",
            choices: [
              { text: "The app with the most features", why: "Extra features don't help if you stop using it." },
              { text: "A detailed spreadsheet", why: "It works well for some people, but only if they keep it up." },
              { text: "The one you'll keep using", why: "A simple list you update beats a fancy one you give up on." },
            ],
            answer: 2,
          },
          {
            id: "tracking-4",
            prompt: "After a month, Rae sees she spent $85 on delivery fees. What's a useful next step?",
            choices: [
              { text: "Stop tracking because it's stressful", why: "The fees would still be there. She just wouldn't see them." },
              { text: "Set a limit for next month", why: "Tracking gives her the facts. Then she can choose on purpose." },
              { text: "Leave it out of the total", why: "Then her budget would be wrong by $85." },
              { text: "Never order food again", why: "She could, but a limit is easier to stick with than a ban." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "building-your-first-budget",
      title: "Building Your First Budget",
      content: {
        minutes: 5,
        objectives: ["Build a monthly budget in five steps", "Give every dollar a job"],
        explanation: [
          "You can build a budget in five steps. First, write down your monthly take-home pay. Second, list your fixed expenses. Third, estimate your variable expenses, using what you tracked.",
          "Fourth, add savings as its own line, so it isn't just whatever happens to be left. Fifth, subtract everything from your income.",
          "If money is left, give it a job, like savings or fun. If you're over, trim until it fits. A budget where every dollar has a job is called a zero-based budget. That doesn't mean spending it all, because saving is a job too.",
        ],
        vocabulary: [
          { term: "Zero-based budget", meaning: "A plan where income minus everything you've assigned, including savings, equals zero." },
          { term: "Estimate", meaning: "A careful guess based on what you know." },
          { term: "Allocate", meaning: "To set money aside for a certain purpose." },
        ],
        example: {
          title: "Amara's first try",
          body: "Amara takes home $700 a month. Her phone is $40 and her bus pass is $60. She estimates $180 for food and $120 for fun, and she saves $150. That's $550, so $150 has no job yet. She adds $100 to savings for a laptop and $50 to clothes. Now all $700 is assigned.",
        },
        activity: {
          kind: "allocate",
          prompt: "You live at home and take home $800 this month. Give every dollar a job.",
          income: 800,
          categories: [
            { name: "Phone", min: 40, why: "Your phone plan costs $40." },
            { name: "Car insurance and gas", min: 180, why: "Insurance is $120, and you need about $60 of gas to get to work." },
            { name: "Food", min: 140, why: "You buy your own lunches, about $7 each for 20 days." },
            { name: "Savings", min: 80, why: "Try for at least $80, which is 10%, so a surprise doesn't wreck your plan." },
            { name: "Clothes", min: 0, why: "Nothing is required here this month." },
            { name: "Fun", min: 0, why: "Nothing is required here, but a plan with some fun is easier to follow." },
          ],
        },
        questions: [
          {
            id: "first-budget-1",
            prompt: "What goes at the top of a budget?",
            choices: [
              { text: "Your monthly take-home pay", why: "You need to know what you have before you decide where it goes." },
              { text: "The things you want most", why: "Wants matter, but first you need to know how much there is to spend." },
              { text: "Your gross pay", why: "Part of gross pay never reaches you. Start with take-home pay." },
            ],
            answer: 0,
          },
          {
            id: "first-budget-2",
            prompt: "Why give savings its own line?",
            choices: [
              { text: "Banks charge you if you don't", why: "That isn't a rule. It's a habit that helps you." },
              { text: "Savings is a fixed expense by law", why: "No law says that. You choose the amount." },
              { text: "Otherwise there may be nothing left to save", why: "Spending tends to fill the space it's given. Planning savings first protects it." },
            ],
            answer: 2,
          },
          {
            id: "first-budget-3",
            prompt: "Ivan takes home $900 and has assigned $840. In a zero-based budget, what's next?",
            choices: [
              { text: "Spend the $60 quickly", why: "The money needs a plan, not a rush. That plan can include saving." },
              { text: "Give the $60 a job, such as savings", why: "$900 − $840 = $60. Assigning it brings the budget to zero." },
              { text: "Cut $60 from food", why: "He's under his income, so he doesn't need to cut anything." },
            ],
            answer: 1,
          },
          {
            id: "first-budget-4",
            prompt: "Zara's plan adds up to $1,050, but she takes home $1,000. Which change balances it?",
            choices: [
              { text: "Cut $50 from eating out", why: "That brings the plan to $1,000, the same as her income." },
              { text: "Add $50 to savings", why: "That raises the total to $1,100, which is further over." },
              { text: "Round her income up to $1,050", why: "The number on paper would change, but the money wouldn't be there." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "opportunity-cost-what-are-you-giving-up",
      title: "Opportunity Cost: What Are You Giving Up?",
      content: {
        minutes: 4,
        objectives: ["Find the opportunity cost of a choice", "Use it for time as well as money"],
        explanation: [
          "Every time you choose one thing, you give up something else. Opportunity cost is the value of the next best option you didn't pick.",
          "It isn't everything you could have done. If you spend $50 on shoes, you can't also spend that same $50 on a concert and on dinner. The opportunity cost is just the one you would have chosen instead.",
          "It works for time too. An afternoon of gaming might cost an afternoon of paid work or sleep. That doesn't make gaming wrong. It means you know what you're trading.",
        ],
        vocabulary: [
          { term: "Opportunity cost", meaning: "The value of the next best option you give up." },
          { term: "Trade-off", meaning: "Giving up some of one thing to get more of another." },
          { term: "Scarcity", meaning: "Not having enough time or money for everything you want." },
        ],
        example: {
          title: "Finn's free ticket",
          body: "Finn's cousin offers a free ticket to a Friday game. Finn was going to work a shift that pays about $60. The ticket costs nothing, but going means giving up $60. Finn goes anyway, because time with the cousin is worth more than that to him. He made the trade knowing the price.",
        },
        activity: {
          kind: "scenario",
          prompt: "You have a free Saturday afternoon and can do only one thing. Which do you pick?",
          choices: [
            { text: "Work an extra shift for about $70", outcome: "You're $70 closer to your goal. You gave up your next best choice, maybe your friend's party, and it won't happen again." },
            { text: "Go to a close friend's birthday party", outcome: "You spend no money and make a good memory. If you'd otherwise have worked, your opportunity cost was about $70." },
            { text: "Study for Monday's big test", outcome: "You feel ready on Monday. You gave up the party or the $70, whichever mattered more to you." },
          ],
        },
        questions: [
          {
            id: "opportunity-1",
            prompt: "What is opportunity cost?",
            choices: [
              { text: "The price on the tag", why: "That's what you pay. Opportunity cost is what you give up." },
              { text: "The value of the next best option you didn't choose", why: "It's the one alternative you would have picked instead." },
              { text: "Everything else you could have done with the time or money", why: "You could only have done one of those things, so only the best one counts." },
            ],
            answer: 1,
          },
          {
            id: "opportunity-2",
            prompt: "Aisha ranks her options for $40: a book set, then a pizza night, then a poster. She buys the book set. What's her opportunity cost?",
            choices: [
              { text: "The pizza night", why: "It was her second choice, so it's what she gave up." },
              { text: "The poster", why: "It was third. If she hadn't bought the books, she would have picked the pizza night." },
              { text: "The pizza night and the poster", why: "She couldn't have bought both with the same $40. Only the next best option counts." },
            ],
            answer: 0,
          },
          {
            id: "opportunity-3",
            prompt: "A free concert is on the same night as your $55 babysitting job. You go to the concert. What did it cost you?",
            choices: [
              { text: "Nothing, because it was free", why: "The ticket was free, but your evening wasn't." },
              { text: "Only the bus fare", why: "The fare is one cost. You also gave up your pay." },
              { text: "The $55 you would have earned", why: "Babysitting was what you'd have done instead, so its pay is the opportunity cost." },
            ],
            answer: 2,
          },
          {
            id: "opportunity-4",
            prompt: "How does thinking about opportunity cost help you?",
            choices: [
              { text: "It tells you the one right choice", why: "Two people can weigh the same trade-off and choose differently." },
              { text: "It shows what you're trading", why: "Once you know what you're giving up, you can decide whether it's worth it." },
              { text: "It means you should always take the money", why: "Money is only one kind of value. Rest, friends and learning count too." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "smart-spending-decisions",
      title: "Smart Spending Decisions",
      content: {
        minutes: 5,
        objectives: ["Compare prices using unit price and total cost", "Use a few quick questions before you buy"],
        explanation: [
          "The lowest price isn't always the best deal. Unit price helps you compare different sizes. Divide the price by the amount: a $6 bag with 12 ounces costs $0.50 an ounce.",
          "Total cost matters too. Add in shipping, fees, refills and repairs, and think about how long it will last. A cheap pair of headphones you replace three times can cost more than one good pair.",
          "Before a bigger purchase, ask yourself: Do I need it, or just want it? Is it in my budget? Have I compared at least two prices? Would I still want it in a few days?",
        ],
        vocabulary: [
          { term: "Unit price", meaning: "The cost for one ounce, one item or another single unit." },
          { term: "Total cost", meaning: "The full amount you'll pay, including fees and upkeep." },
          { term: "Comparison shopping", meaning: "Checking prices and quality in more than one place." },
        ],
        example: {
          title: "Nico buys a printer",
          body: "One printer costs $50 and needs a $30 cartridge every three months. Another costs $110, and a $30 cartridge lasts a whole year. Counting a year of cartridges, the first one costs $50 + $120 = $170. The second costs $110 + $30 = $140. The cheaper printer costs more to own.",
        },
        activity: {
          kind: "sort",
          prompt: "Is it a good deal for you?",
          buckets: ["Good deal", "Not really"],
          items: [
            { text: "12 ounces for $3.00 instead of 8 ounces for $2.40, and you'll use it all", bucket: 0, why: "The big one is $0.25 an ounce. The small one is $0.30." },
            { text: "30% off a jacket you weren't planning to buy", bucket: 1, why: "A discount on something you don't need still costs you the other 70%." },
            { text: "$60 shoes that last two years instead of $20 shoes that last three months", bucket: 0, why: "Two years of the cheap pair means eight pairs, or $160." },
            { text: "A $15 shirt with $9 shipping, when a local store sells it for $20", bucket: 1, why: "With shipping it's $24, so the local store costs less." },
          ],
        },
        questions: [
          {
            id: "smart-spending-1",
            prompt: "Which cereal has the lowest unit price?",
            choices: [
              { text: "10 ounces for $4.00", why: "$4.00 ÷ 10 = $0.40 an ounce." },
              { text: "15 ounces for $5.25", why: "$5.25 ÷ 15 = $0.35 an ounce." },
              { text: "20 ounces for $6.00", why: "$6.00 ÷ 20 = $0.30 an ounce, the lowest of the three." },
            ],
            answer: 2,
          },
          {
            id: "smart-spending-2",
            prompt: "A store offers \u201cbuy two, get one free\u201d on $10 candles. You need one. What's the cheapest choice?",
            choices: [
              { text: "Buy one for $10", why: "You get what you need and keep $10. The offer saves money only if you'd use three." },
              { text: "Buy two to get the free one", why: "You'd spend $20 to get two candles you don't need." },
              { text: "Buy three at full price", why: "That's $30, the most expensive choice." },
            ],
            answer: 0,
          },
          {
            id: "smart-spending-3",
            prompt: "Phone A costs $300 with a $25 monthly plan. Phone B costs $120 with a $45 monthly plan. Which costs less over one year?",
            choices: [
              { text: "Phone B, because it's cheaper to buy", why: "B costs $120 + (12 × $45) = $660 for the year. Its plan adds up." },
              { text: "Phone A", why: "A costs $300 + (12 × $25) = $600. B costs $120 + (12 × $45) = $660." },
              { text: "They cost the same", why: "A comes to $600 and B comes to $660." },
            ],
            answer: 1,
          },
          {
            id: "smart-spending-4",
            prompt: "Why wait a few days before a big purchase?",
            choices: [
              { text: "The price always drops", why: "It might, but it could also go up. That isn't the main reason." },
              { text: "Stores require it", why: "They don't. It's a rule you set for yourself." },
              { text: "Waiting makes it free", why: "The price is still there. You're just surer about paying it." },
              { text: "The urge may fade, and you have time to compare", why: "If you still want it after comparing prices, you can buy it with confidence." },
            ],
            answer: 3,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u1c3-1",
      prompt: "Which list has only variable expenses?",
      choices: [
        { text: "Rent, phone plan, gym membership", why: "Those usually cost the same every month, so they're fixed." },
        { text: "Groceries, gas, eating out", why: "All three change with what you use and choose." },
        { text: "Rent, groceries, gas", why: "Groceries and gas are variable, but rent on a lease is fixed." },
      ],
      answer: 1,
    },
    {
      id: "u1c3-2",
      prompt: "Car registration costs $96 once a year. How much should you set aside each month?",
      choices: [
        { text: "$8", why: "$96 ÷ 12 = $8 a month, so the money is ready when the bill comes." },
        { text: "$96", why: "That's the full yearly cost, not a monthly share." },
        { text: "$12", why: "That's the number of months. Divide $96 by 12 to get $8." },
      ],
      answer: 0,
    },
    {
      id: "u1c3-3",
      prompt: "Jo thinks she spends $25 a month on apps. Her records show $62. What should her budget use?",
      choices: [
        { text: "$25, because that's her goal", why: "A lower goal is fine once she cancels something. Right now she's paying $62." },
        { text: "The average of the two, which is about $44", why: "One number is a guess and the other is real. Averaging them doesn't help." },
        { text: "$62, because it's what she really spends", why: "Tracking shows the true amount. She can cut it, then update the budget." },
      ],
      answer: 2,
    },
    {
      id: "u1c3-4",
      prompt: "You buy a $4 snack three times a week. How much do you spend in four weeks?",
      choices: [
        { text: "$12", why: "That's one week: $4 × 3. You need four weeks." },
        { text: "$48", why: "$4 × 3 = $12 a week, and $12 × 4 = $48." },
        { text: "$16", why: "That's one snack a week for four weeks. You buy three a week." },
      ],
      answer: 1,
    },
    {
      id: "u1c3-5",
      prompt: "What does a zero-based budget mean?",
      choices: [
        { text: "Your bank balance is $0 at the end of the month", why: "Your savings can keep growing. It's the unassigned money that reaches zero." },
        { text: "You spend $0 on wants", why: "Wants can have a line in the budget." },
        { text: "Every dollar has a job, including savings", why: "Income minus everything you've assigned equals zero." },
      ],
      answer: 2,
    },
    {
      id: "u1c3-6",
      prompt: "Miles takes home $1,100. He assigns $620 to needs, $200 to savings and $230 to wants. What's left to assign?",
      choices: [
        { text: "$50", why: "$620 + $200 + $230 = $1,050, and $1,100 − $1,050 = $50." },
        { text: "$0", why: "His plan adds up to $1,050, not $1,100." },
        { text: "$250", why: "Savings counts as assigned money too. Add all three amounts." },
      ],
      answer: 0,
    },
    {
      id: "u1c3-7",
      prompt: "Bianca could work for $80, go hiking or nap. She'd rank them hiking, work, nap. She goes hiking. What's the opportunity cost?",
      choices: [
        { text: "The nap", why: "The nap was her last choice. She would have worked instead." },
        { text: "The $80 she'd have earned", why: "Work was her next best option, so that's what she gave up." },
        { text: "Nothing, because hiking is free", why: "Free activities still use time she could have spent another way." },
        { text: "The $80 and the nap", why: "She couldn't do both at once. Only the next best option counts." },
      ],
      answer: 1,
    },
    {
      id: "u1c3-8",
      prompt: "Which has the lowest price per bottle?",
      choices: [
        { text: "6 bottles for $4.50", why: "$4.50 ÷ 6 = $0.75 each." },
        { text: "12 bottles for $7.20", why: "$7.20 ÷ 12 = $0.60 each." },
        { text: "24 bottles for $12.00", why: "$12.00 ÷ 24 = $0.50 each, the lowest of the three." },
      ],
      answer: 2,
    },
    {
      id: "u1c3-9",
      prompt: "A $70 bike needs $45 of repairs. A $100 bike is ready to ride. Which costs less in total?",
      choices: [
        { text: "The $100 bike", why: "The other bike really costs $70 + $45 = $115." },
        { text: "The $70 bike", why: "Add the repairs and it comes to $115." },
        { text: "They cost the same", why: "One totals $115 and the other $100." },
      ],
      answer: 0,
    },
    {
      id: "u1c3-10",
      prompt: "A $90 hoodie is 40% off today only. You hadn't planned to buy one. What's the best first question?",
      choices: [
        { text: "How much am I saving?", why: "You'd still spend $54 on something you hadn't planned to buy." },
        { text: "Can I get two?", why: "Two would double what you spend." },
        { text: "Would I want this at $54 if there were no sale?", why: "It puts the focus on what you'd pay and whether you want it, not on the discount." },
      ],
      answer: 2,
    },
  ],
};
