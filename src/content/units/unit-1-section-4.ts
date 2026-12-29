import type { Section } from "../schema";

export const section4: Section = {
  title: "Goals and your own budget",
  lessons: [
    {
      slug: "impulse-buying-and-advertising",
      title: "Impulse Buying and Advertising",
      content: {
        minutes: 4,
        objectives: ["Spot common ways ads push you to buy", "Use a pause to beat an impulse"],
        explanation: [
          "An impulse buy is something you didn't plan to buy until you saw it. Everyone does it now and then. It becomes a problem when it uses up money you needed for something else.",
          "Ads are designed to make you act fast. Countdown timers and \u201conly 2 left\u201d create urgency. Reviews and popular creators make it feel like everyone has one. \u201cSpend $50 for free shipping\u201d nudges you to add more.",
          "In the U.S., creators are generally supposed to say so when they're paid or given free products to promote something. Look for words like \u201cad\u201d or \u201csponsored.\u201d When you feel rushed, wait a day. A good purchase will usually still look good tomorrow.",
        ],
        vocabulary: [
          { term: "Impulse buy", meaning: "A purchase you didn't plan to make." },
          { term: "Urgency", meaning: "Pressure to act right now, like a countdown timer." },
          { term: "Social proof", meaning: "The feeling that something is good because other people like it." },
          { term: "Sponsored", meaning: "Paid for by a company that wants to sell you something." },
        ],
        example: {
          title: "Dani and the countdown",
          body: "Dani sees $65 sneakers with a timer that says the sale ends in 9 minutes. Her heart speeds up. She closes the app and sets a reminder for tomorrow. The next day she sees the same sneakers, the same price and a brand new timer. She decides her old pair is fine.",
        },
        activity: {
          kind: "sort",
          prompt: "What is this ad using to get you to buy?",
          buckets: ["Urgency", "Social proof", "Spend more"],
          items: [
            { text: "\u201cSale ends in 04:59\u201d", bucket: 0, why: "A ticking clock pushes you to decide before you've thought about it." },
            { text: "\u201cJoin 2 million happy customers\u201d", bucket: 1, why: "A big crowd makes it feel like a safe choice, even if it isn't right for you." },
            { text: "\u201cAdd $12 more for free shipping\u201d", bucket: 2, why: "Spending $12 to avoid a $6 shipping fee still costs you more." },
            { text: "A sponsored video from a creator you like", bucket: 1, why: "You trust the person, but a company is paying for the message." },
          ],
        },
        questions: [
          {
            id: "impulse-1",
            prompt: "Which of these is an impulse buy?",
            choices: [
              { text: "Weekly groceries from your shopping list", why: "They were planned, so they aren't an impulse." },
              { text: "A $15 gadget you noticed in the checkout line", why: "You didn't plan on it until you saw it." },
              { text: "The concert ticket you saved for since spring", why: "You planned and saved for it, so it's a goal you reached." },
            ],
            answer: 1,
          },
          {
            id: "impulse-2",
            prompt: "A site says \u201cOnly 1 left!\u201d What's the smartest reaction?",
            choices: [
              { text: "Buy it before someone else can", why: "That's the reaction the message is made to cause." },
              { text: "Buy it now and decide later whether you need it", why: "Returns take time, and some stores charge for them." },
              { text: "Ask if you'd want it without the message", why: "It moves your attention from the pressure back to the product." },
            ],
            answer: 2,
          },
          {
            id: "impulse-3",
            prompt: "Your cart has a $42 item, and shipping is $5. You're offered free shipping at $50. You don't need anything else. What costs least?",
            choices: [
              { text: "Pay the $5 shipping", why: "You'd pay $47. Reaching $50 to skip the fee costs at least $3 more." },
              { text: "Add an $8 item to get free shipping", why: "That brings you to $50, which is $3 more than paying for shipping." },
              { text: "Add a $20 item so the trip is worth it", why: "That's $62, or $15 more than you need to spend." },
            ],
            answer: 0,
          },
          {
            id: "impulse-4",
            prompt: "A creator you follow praises headphones in a video marked \u201cad.\u201d What does that tell you?",
            choices: [
              { text: "The headphones must be bad", why: "Paid posts can feature good products. You just need other sources too." },
              { text: "A company paid or gave them something to promote it", why: "The label shows there's a business reason behind the praise." },
              { text: "The government tested the headphones and approved them", why: "The label is about who paid. It isn't a quality check." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "setting-financial-goals",
      title: "Setting Financial Goals",
      content: {
        minutes: 4,
        objectives: ["Turn a vague wish into a clear goal", "Work out how much to save each month"],
        explanation: [
          "\u201cI want to save more\u201d is a wish. \u201cI'll save $300 for a used laptop by June 1\u201d is a goal. A clear goal has an amount, a reason and a date.",
          "Many people use the word SMART to check a goal: specific, measurable, achievable, relevant and time-bound. In plain words: what is it, how much, can I really do it, do I care about it, and by when?",
          "Once you have an amount and a date, divide. Saving $300 in six months means $50 a month. If that doesn't fit your budget, change the date or the amount. Don't give up on the goal.",
        ],
        vocabulary: [
          { term: "Financial goal", meaning: "Something you plan to do with money, with an amount and a date." },
          { term: "SMART goal", meaning: "A goal that's specific, measurable, achievable, relevant and time-bound." },
          { term: "Milestone", meaning: "A smaller step that shows you're on track, like reaching the halfway point." },
        ],
        example: {
          title: "Kofi's camera",
          body: "Kofi wants a $480 used camera in eight months, before a family trip. He divides: $480 ÷ 8 = $60 a month. His budget only has $40 to spare. He looks for a cheaper camera, finds one for $320, and $320 ÷ 8 = $40. Now the goal fits.",
        },
        activity: {
          kind: "sort",
          prompt: "Is it a clear goal, or too vague to plan for?",
          buckets: ["Clear goal", "Too vague"],
          items: [
            { text: "Save $200 for prom by April 15", bucket: 0, why: "It has an amount, a reason and a date." },
            { text: "Be better with money", bucket: 1, why: "It's a good wish, but you couldn't tell when you'd done it." },
            { text: "Pay back the $90 I owe my brother in three months", bucket: 0, why: "You can divide it: $30 a month." },
            { text: "Save up for a car someday", bucket: 1, why: "It needs an amount and a date before you can make a plan." },
          ],
        },
        questions: [
          {
            id: "goals-1",
            prompt: "Which goal is the clearest?",
            choices: [
              { text: "Save $150 for a jacket by November 1", why: "It says how much, what for and by when." },
              { text: "Save as much as I possibly can this year", why: "There's no target, so you can't tell whether you're on track." },
              { text: "Stop wasting so much money on things", why: "It doesn't say how much to cut or what the money is for." },
            ],
            answer: 0,
          },
          {
            id: "goals-2",
            prompt: "Lucia wants $360 for a class trip in nine months. How much should she save each month?",
            choices: [
              { text: "$30", why: "That would take 12 months. She has nine." },
              { text: "$36", why: "That adds up to $324, so she'd be $36 short." },
              { text: "$40", why: "$360 ÷ 9 months = $40 a month." },
            ],
            answer: 2,
          },
          {
            id: "goals-3",
            prompt: "Your goal needs $80 a month, but your budget has $50. What's a good next step?",
            choices: [
              { text: "Drop the goal, since it doesn't fit", why: "A small change can often make it work." },
              { text: "Give it more time or lower the amount", why: "Changing the date or the target can bring it down to $50 a month." },
              { text: "Skip your phone bill to make up the other $30", why: "Missing a bill can bring late fees and new problems." },
            ],
            answer: 1,
          },
          {
            id: "goals-4",
            prompt: "What makes a goal \u201cmeasurable\u201d?",
            choices: [
              { text: "You can check your progress with numbers", why: "With an amount, you always know how far you've come." },
              { text: "Other people agree that it's a good one", why: "It's your goal. What matters is that you can track it." },
              { text: "It's big enough to be worth talking about", why: "Small goals can be measured too, and they're a great place to start." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "short-term-vs-long-term-goals",
      title: "Short-Term vs. Long-Term Goals",
      content: {
        minutes: 4,
        objectives: ["Tell short-term goals from long-term ones", "Save for more than one goal at a time"],
        explanation: [
          "Goals run on different clocks. A short-term goal takes about a year or less, like a yearbook or a concert. A long-term goal takes more than about five years, like a home or retirement. Lots of goals land in between, and people draw the lines a little differently.",
          "The clock affects where you keep the money. For something you need soon, keep it safe and easy to reach, like in a savings account. Money you won't need for many years has more time to grow, which you'll learn about in later units.",
          "You don't have to finish one goal before starting another. Splitting your savings, even unevenly, keeps the far-off goal from being forgotten.",
        ],
        vocabulary: [
          { term: "Short-term goal", meaning: "A goal you plan to reach in about a year or less." },
          { term: "Long-term goal", meaning: "A goal that takes more than about five years." },
          { term: "Time horizon", meaning: "How long until you need the money." },
        ],
        example: {
          title: "Renee splits $100",
          body: "Renee can save $100 a month. She wants $240 for a summer camp in four months, so she puts $60 a month toward it. The other $40 goes to a car she hopes to buy in three years. After camp, she moves the full $100 to the car.",
        },
        activity: {
          kind: "scenario",
          prompt: "You can save $100 a month. You want a $300 trip in three months and a $3,000 car in three years. What's your plan?",
          choices: [
            { text: "All $100 to the trip first, then the car", outcome: "You take the trip on time. Then you have 33 months left, so the car needs about $91 a month. It fits, if you really do switch." },
            { text: "All $100 to the car, and skip the trip", outcome: "You reach $3,000 in 30 months, half a year early. You also miss the trip, and that's your opportunity cost." },
            { text: "Split it $50 and $50", outcome: "After three months you have $150 for a $300 trip. You'd need a cheaper trip or a later date, but the car fund has a head start." },
          ],
        },
        questions: [
          {
            id: "goal-length-1",
            prompt: "Which one is a short-term goal?",
            choices: [
              { text: "Paying off a 30-year home loan", why: "That takes decades, so it's long-term." },
              { text: "Having enough money to retire someday", why: "For a teenager that's decades away, so it's very long-term." },
              { text: "Buying a $70 game in two months", why: "Two months is well under a year." },
            ],
            answer: 2,
          },
          {
            id: "goal-length-2",
            prompt: "You need your savings in three months. Where does the money fit best?",
            choices: [
              { text: "In a savings account you can get to easily", why: "You need it soon, so safe and easy to reach matters most." },
              { text: "In something risky that might double or might drop a lot", why: "If it drops, three months may not be enough time to recover." },
              { text: "Lent to a friend who might pay it back next year", why: "You'd need it before your friend pays you back." },
            ],
            answer: 0,
          },
          {
            id: "goal-length-3",
            prompt: "Theo saves $75 a month. He puts $45 toward a $180 goal. When does he reach it?",
            choices: [
              { text: "In about two and a half months", why: "That uses the full $75. Only $45 goes to this goal." },
              { text: "In four months", why: "$180 ÷ $45 = 4 months." },
              { text: "In six months", why: "That uses the other $30. The $45 is what goes to this goal." },
            ],
            answer: 1,
          },
          {
            id: "goal-length-4",
            prompt: "Why put a little toward a long-term goal now, even with short-term goals to pay for?",
            choices: [
              { text: "Short-term goals don't really matter", why: "They do. Reaching them helps you build the habit." },
              { text: "Banks only accept long-term savings", why: "You can save for any goal, however short." },
              { text: "It gets more time to build up", why: "Starting early means smaller amounts can add up to more." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "how-to-adjust-a-broken-budget",
      title: "How to Adjust a Broken Budget",
      content: {
        minutes: 4,
        objectives: ["Find out why a budget isn't working", "Match the fix to the problem"],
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
        example: {
          title: "Jess finds the leak",
          body: "Jess plans $120 a month for food but spends about $165 three months in a row. The plan was wrong, not Jess. She raises food to $145, packs lunch once a week to get there, and cuts a $25 game subscription to pay for the change. The new budget holds.",
        },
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
    {
      slug: "build-your-monthly-budget-challenge",
      title: "Build Your Monthly Budget Challenge",
      content: {
        minutes: 8,
        objectives: ["Build a full budget on a tight income", "Use everything you learned in Unit 1"],
        explanation: [
          "This is the last stop in Unit 1. You'll build a budget for someone living on their own for the first time, then answer ten questions from across the unit.",
          "Remember the order. Start with take-home pay. Cover needs and required payments. Put something in savings. Then split what's left between wants, and check that every dollar has a job.",
          "Money will be tight. Needs will take far more than 50%, which is common when you're starting out. Your job is to make a plan that works, not a perfect one.",
        ],
        vocabulary: [
          { term: "Net income", meaning: "What you take home after deductions. Your budget starts here." },
          { term: "Fixed and variable", meaning: "Costs that stay the same, and costs that change." },
          { term: "Zero-based budget", meaning: "A plan where every dollar has a job, including savings." },
        ],
        example: {
          title: "Meet Jordan",
          body: "Jordan is 19, works full time and just moved into an apartment with two roommates. Gross pay is about $2,050 a month, and $350 comes out for taxes and other deductions. That leaves $1,700. This will be Jordan's first month paying every bill, and you're building the plan.",
        },
        activity: {
          kind: "allocate",
          prompt: "Build Jordan's budget. Give all $1,700 a job.",
          income: 1700,
          categories: [
            { name: "Rent", min: 700, why: "Jordan's share of the rent is $700." },
            { name: "Utilities and phone", min: 130, why: "Electricity, internet and phone come to about $130." },
            { name: "Groceries", min: 260, why: "Cooking most meals takes about $65 a week, or $260 for four weeks." },
            { name: "Transportation", min: 180, why: "Bus fare and a few rides to work come to about $180." },
            { name: "Loan payment", min: 90, why: "The minimum payment on Jordan's loan is $90." },
            { name: "Savings", min: 100, why: "Start with at least $100, so a surprise doesn't turn into debt." },
            { name: "Household and clothes", min: 50, why: "Soap, laundry and other basics need about $50." },
            { name: "Fun", min: 0, why: "Nothing is required, but a little fun makes the plan easier to keep." },
          ],
        },
        questions: [
          {
            id: "u1-challenge-1",
            prompt: "Jordan earns $2,050, and $350 is taken out. Which number does the budget start with?",
            choices: [
              { text: "$2,050, because that's what Jordan earns", why: "That's gross pay. Jordan can't spend the $350 that was taken out." },
              { text: "$1,700, the net income", why: "$2,050 − $350 = $1,700 is what Jordan takes home." },
              { text: "$2,400, the two amounts together", why: "Deductions are subtracted from gross pay, not added." },
            ],
            answer: 1,
          },
          {
            id: "u1-challenge-2",
            prompt: "Jordan compares a $4 loaf of bread with a $6 one. Which job is money doing?",
            choices: [
              { text: "Unit of account", why: "Prices let Jordan compare the two on one scale." },
              { text: "Medium of exchange", why: "That's paying. Jordan is still comparing." },
              { text: "Store of value", why: "That's holding money to use later." },
            ],
            answer: 0,
          },
          {
            id: "u1-challenge-3",
            prompt: "Which of Jordan's costs is variable?",
            choices: [
              { text: "A $90 loan payment that's the same each month", why: "The amount doesn't change, so it's fixed." },
              { text: "A $700 share of the rent", why: "The lease sets it, so it's fixed." },
              { text: "Groceries", why: "The total changes with what Jordan buys and cooks." },
            ],
            answer: 2,
          },
          {
            id: "u1-challenge-4",
            prompt: "What would 50/30/20 suggest for savings and extra debt payments on $1,700?",
            choices: [
              { text: "$340", why: "$1,700 × 0.20 = $340. Jordan can't reach that yet, and that's okay." },
              { text: "$510", why: "That's 30%, the share for wants." },
              { text: "$850", why: "That's 50%, the share for needs." },
            ],
            answer: 0,
          },
          {
            id: "u1-challenge-5",
            prompt: "Jordan plans $1,700 but spends $1,765. What is that?",
            choices: [
              { text: "A $65 surplus that can go into savings", why: "A surplus means money left over. Jordan went over." },
              { text: "A balanced budget, since it's close enough", why: "The $65 still has to come from somewhere." },
              { text: "A $65 deficit", why: "$1,765 − $1,700 = $65 more going out than coming in." },
            ],
            answer: 2,
          },
          {
            id: "u1-challenge-6",
            prompt: "Renters insurance costs $144 a year. How much should Jordan set aside each month?",
            choices: [
              { text: "$144", why: "That's the whole year's cost." },
              { text: "$12", why: "$144 ÷ 12 months = $12 a month." },
              { text: "$14.40", why: "That divides by 10. A year has 12 months." },
            ],
            answer: 1,
          },
          {
            id: "u1-challenge-7",
            prompt: "Jordan can work an $85 extra shift or see a free show. Jordan picks the show. What's the opportunity cost?",
            choices: [
              { text: "The $85", why: "The shift was the next best option, so its pay is what Jordan gave up." },
              { text: "Nothing, because the show was free", why: "The ticket was free, but the evening could have earned $85." },
              { text: "The price of a normal ticket to the show", why: "Jordan didn't pay it or give it up." },
            ],
            answer: 0,
          },
          {
            id: "u1-challenge-8",
            prompt: "Rice comes in 2 pounds for $3.00 or 5 pounds for $6.00. Jordan eats it every week. Which has the lower unit price?",
            choices: [
              { text: "The 2-pound bag, because it costs less at the register", why: "It costs less today, but $3.00 ÷ 2 = $1.50 a pound." },
              { text: "They're the same", why: "One is $1.50 a pound and the other is $1.20." },
              { text: "The 5-pound bag", why: "$6.00 ÷ 5 = $1.20 a pound, and Jordan will use it all." },
            ],
            answer: 2,
          },
          {
            id: "u1-challenge-9",
            prompt: "Jordan wants $300 for a trip home in five months. What does that take?",
            choices: [
              { text: "$50 a month", why: "Five months of $50 is $250, so Jordan would be $50 short." },
              { text: "$60 a month", why: "$300 ÷ 5 months = $60." },
              { text: "$100 a month", why: "That would get there in three months. Jordan has five." },
            ],
            answer: 1,
          },
          {
            id: "u1-challenge-10",
            prompt: "Next year Jordan's rent goes up $40 a month. What's the best response?",
            choices: [
              { text: "Use savings to pay the extra $40 every month from then on", why: "It's a monthly cost, so the savings would keep shrinking." },
              { text: "Ignore it until the money runs out", why: "Waiting leaves fewer choices and could mean late rent." },
              { text: "Stop paying the loan to free up money", why: "Missing payments can bring fees and hurt Jordan's credit." },
              { text: "Update the budget and trim $40 of wants", why: "A lasting cost needs a lasting change, and wants go first." },
            ],
            answer: 3,
          },
        ],
      },
    },
  ],
};
