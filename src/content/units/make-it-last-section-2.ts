import type { Section } from "../schema";

export const section2: Section = {
  title: "Plan a month",
  lessons: [
    {
      slug: "tracking-your-spending",
      title: "Track One Week",
      content: {
        minutes: 4,
        objectives: ["Pick a way to track spending that you'll stick with", "Use categories to spot patterns"],
        opening: {
          kind: "scenario",
          prompt: "Guess: how much did you spend on snacks and drinks last week?",
          choices: [
            { text: "I know the exact number", outcome: "Great. Check it against your bank app. Many people are surprised." },
            { text: "Maybe $10?", outcome: "Most guesses come out low, because small purchases are easy to forget." },
            { text: "No idea", outcome: "That's honest, and it's common. A week of tracking will tell you." },
          ],
        },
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
        example: { title: "Isla's iced coffees", body: "Isla guesses she spends about $20 a month on coffee. She tracks it for four weeks and counts 14 drinks at $5 each, which is $70. She doesn't quit. She picks two a week, spends about $40, and puts the other $30 toward concert tickets." },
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
      slug: "fixed-vs-variable-expenses",
      title: "Bills That Sit Still and Bills That Move",
      content: {
        minutes: 4,
        objectives: ["Tell fixed expenses from variable ones", "Plan ahead for bills that don't come every month"],
        opening: {
          kind: "scenario",
          prompt: "You're $40 short this month. Rent, phone, gas and takeout are on your list. Where do you look first?",
          choices: [
            { text: "Rent", outcome: "It's the biggest, but it's set by a lease. Changing it takes months." },
            { text: "Takeout", outcome: "You choose it every week, so you can change it today." },
            { text: "Phone", outcome: "A cheaper plan can help every month from now on. It may take a call and a new contract." },
          ],
        },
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
        example: { title: "Malik's surprise bill", body: "Malik pays $35 a month for his phone and between $60 and $110 for gas. In March, a $120 yearly parking permit catches him off guard. Next year he sets aside $10 a month, since $120 ÷ 12 = $10, and the bill is no surprise." },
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
            prompt: "Uma is listing the costs that won't change next month. What goes on her list?",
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
            prompt: "Raj says his $16 game subscription is a need, because the bill never changes. Is he right?",
            choices: [
              { text: "Yes, since he has to pay it every month", why: "He agreed to pay it, but he can cancel. It's fixed, and it's a want." },
              { text: "No, some bills that never change are wants", why: "Fixed describes how the cost behaves. Need or want describes whether he could go without it." },
              { text: "Yes, since the price is steady", why: "A steady price doesn't make something necessary." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "building-your-first-budget",
      title: "Give Every Dollar a Job",
      content: {
        minutes: 6,
        objectives: ["Build a budget where every dollar has a job", "Use 50/30/20 as a starting point"],
        opening: {
          kind: "scenario",
          prompt: "You take home $800 this month. How do you decide what to do with it?",
          choices: [
            { text: "Spend as things come up", outcome: "It feels free until a bill arrives and the money's gone." },
            { text: "Pay bills, then see what's left", outcome: "The bills are safe. Savings usually end up with nothing." },
            { text: "Write a plan first", outcome: "You decide while the money is still there. The plan can include fun." },
          ],
        },
        explanation: [
          "A budget is a plan for your money. Start with your monthly take-home pay. List your fixed bills, estimate what varies, and give savings its own line. If more is coming in than going out, you have a surplus. If it's the other way around, you have a deficit.",
          "Keep going until every dollar has a job. That's called a zero-based budget. It doesn't mean you spend it all, because saving is a job too.",
          "Not sure how much goes where? 50/30/20 is a common starting point: half for needs, 30% for wants, and 20% for savings and extra debt payments. It's a guide, not a rule. High rent can push needs well past half.",
        ],
        vocabulary: [
          { term: "Budget", meaning: "A plan for the money you bring in and spend." },
          { term: "Deficit", meaning: "The shortfall when spending is higher than income." },
          { term: "Zero-based budget", meaning: "A plan where income minus everything you've assigned, including savings, equals zero." },
          { term: "50/30/20", meaning: "A guide that splits take-home pay into needs, wants, and savings or extra debt payments." },
        ],
        warmUp: {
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
                {
                  on: "Extra shift, take-home pay",
                  max: { at: 0, no: "There are no extra shifts this month, so set that to $0." },
                },
                { on: "Left over", min: { at: 50, no: "Your surplus isn't $50 yet. Something in the plan has to shrink." } },
                { on: "Savings", min: { at: 50, no: "Keep at least $50 for savings." } },
              ],
              why: "That's a surplus: more coming in than going out. The trip is paid for before you go.",
            },
          ],
          ending: "You could also have used savings or a credit card. That covers one month, but if the gap comes back, savings run out or the debt grows. Changing the plan works again next month.",
        },
        example: { title: "Amara's first try", body: "Amara takes home $700 a month. Her phone is $40 and her bus pass is $60. She estimates $180 for food and $120 for fun, and she saves $150. That's $550, so $150 has no job yet. She adds $100 to savings for a laptop and $50 to clothes. Now all $700 is assigned." },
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
              { text: "Update it to match the lower income", why: "Budgets are meant to change. Adjusting early gives you more choices." },
              { text: "Double your spending to use it up", why: "With less coming in, spending more makes the gap bigger." },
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
            id: "fifty-thirty-3",
            prompt: "Ray's rent and groceries take 65% of his take-home pay. What does that mean?",
            choices: [
              { text: "He has failed at budgeting", why: "Housing costs vary a lot. The percentages are a guide, not a grade." },
              { text: "He needs to shrink wants, savings or both to fit", why: "Needs took 65%, so 35% is left to share between wants and savings." },
              { text: "He should skip some rent", why: "Rent is a need, and missing it can lead to fees or losing his home." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "how-to-adjust-a-broken-budget",
      title: "When the Plan Breaks",
      content: {
        minutes: 4,
        objectives: ["Find out why a budget isn't working", "Match the fix to the problem"],
        opening: {
          kind: "scenario",
          prompt: "It's the 20th, and your food money is gone. What now?",
          choices: [
            { text: "Take it from the fun line", outcome: "You eat, and the total still works. If it happens every month, the food line is too small." },
            { text: "Put groceries on a credit card", outcome: "You eat today and pay later. If you can't pay it all, you'll owe interest too." },
            { text: "Quit budgeting", outcome: "The plan was wrong, not you. Without one, next month's gap will be a surprise as well." },
          ],
        },
        explanation: [
          "Most budgets break at some point. Prices go up, hours get cut, or the plan was never realistic. A broken budget is information, not a failure.",
          "First, find the gap: what you planned against what really happened. Then ask whether it's a one-time problem or one that comes back every month.",
          "Savings can cover a one-time cost, like a cracked screen. A monthly gap needs a lasting change: spend less, earn more, or both. Protect needs and required payments first, and trim wants before anything else.",
        ],
        vocabulary: [
          { term: "Budget gap", meaning: "The difference between what you planned and what happened." },
          { term: "One-time cost", meaning: "An expense that probably won't come back soon." },
          { term: "Recurring cost", meaning: "An expense that comes back again and again." },
        ],
        example: { title: "Jess finds the leak", body: "Jess plans $120 a month for food but spends about $165 three months in a row. The plan was wrong, not Jess. She raises food to $145, packs lunch once a week to get there, and cuts a $25 game subscription to pay for the change. The new budget holds." },
        activity: {
          kind: "sort",
          prompt: "Is it a one-time problem or an every-month problem?",
          buckets: ["One-time", "Every month"],
          items: [
            { text: "Your bike needs a $75 repair", bucket: 0, why: "Savings can cover it, and next month goes back to normal." },
            { text: "Your bus pass goes up by $15 a month", bucket: 1, why: "It comes back every month, so another line has to shrink." },
            { text: "Your job cuts you from 15 hours a week to 10", bucket: 1, why: "Your income is lower from now on, so the whole plan needs an update." },
            { text: "You buy a gift for your cousin's graduation", bucket: 0, why: "It happens once. Trim something this month or use a little savings." },
          ],
        },
        questions: [
          {
            id: "broken-budget-1",
            prompt: "Your budget failed this month. What should you do first?",
            choices: [
              { text: "Cancel everything fun right away", why: "You might cut the wrong thing. Find the cause first." },
              { text: "Compare the plan with what you spent", why: "It shows where the gap is, so you fix the right problem." },
              { text: "Go back to spending without a plan", why: "The gap would still be there. You just wouldn't see it." },
            ],
            answer: 1,
          },
          {
            id: "broken-budget-2",
            prompt: "Rent goes up $50 a month. Which fix lasts?",
            choices: [
              { text: "Cut $50 a month from eating out and subscriptions", why: "The extra cost comes back every month, and so does this cut." },
              { text: "Take $50 out of savings each month until it runs out", why: "That works for a while, but the savings run out and the rent doesn't." },
              { text: "Sell an old game console once for $50", why: "That covers one month. The next month has the same gap." },
            ],
            answer: 0,
          },
          {
            id: "broken-budget-3",
            prompt: "Money is short this month. Which should you trim first?",
            choices: [
              { text: "The minimum payment on a loan", why: "Missing it can mean fees and can hurt your credit." },
              { text: "Groceries for the rest of the month", why: "Basic food is a need. You can look for savings, but not first." },
              { text: "Takeout twice a week", why: "It's a want, so it can shrink without putting your needs at risk." },
            ],
            answer: 2,
          },
          {
            id: "broken-budget-4",
            prompt: "Sam plans $60 a month for gas but spends about $95 every month. What's the best change?",
            choices: [
              { text: "Keep the plan at $60 and try harder next time", why: "Every month says the real cost is about $95. The plan needs to match." },
              { text: "Plan $95 and trim $35 somewhere else", why: "It uses real numbers and keeps the budget balanced." },
              { text: "Leave gas out, since it's hard to predict", why: "Then the budget would be about $95 short every month." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  checkpoint: [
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
      id: "u1c3-6",
      prompt: "Miles takes home $1,100. He assigns $620 to needs, $200 to savings and $230 to wants. What's left to assign?",
      choices: [
        { text: "$50", why: "$620 + $200 + $230 = $1,050, and $1,100 − $1,050 = $50." },
        { text: "$0", why: "His plan adds up to $1,050, not $1,100." },
        { text: "$250", why: "Savings counts as assigned money too. Add all three amounts." },
      ],
      answer: 0,
    },
  ],
};
