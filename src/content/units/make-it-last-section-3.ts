import type { Section } from "../schema";

export const section3: Section = {
  title: "Spend without getting played",
  lessons: [
    {
      slug: "impulse-buying-and-advertising",
      title: "How Stores Get You to Buy",
      content: {
        minutes: 4,
        objectives: ["Spot common ways ads push you to buy", "Use a pause to beat an impulse"],
        opening: {
          kind: "scenario",
          prompt: "A pop-up says: \"11 people are looking at this! 09:58 left at this price.\" What do you do?",
          choices: [
            { text: "Buy before the timer ends", outcome: "You may love it. The timer often starts again for the next visitor, or for you tomorrow." },
            { text: "Close it and set a reminder for tomorrow", outcome: "If you still want it then, you'll buy it calmly. Often the price is the same." },
            { text: "Check the price at two other stores", outcome: "Two minutes of looking tells you if it's really a deal." },
          ],
        },
        explanation: [
          "An impulse buy is something you didn't plan to buy until you saw it. Everyone does it now and then. It becomes a problem when it uses up money you needed for something else.",
          "Ads are designed to make you act fast. Countdown timers and “only 2 left” create urgency. Reviews and popular creators make it feel like everyone has one. “Spend $50 for free shipping” nudges you to add more.",
          "In the U.S., creators are generally supposed to say so when they're paid or given free products to promote something. Look for words like “ad” or “sponsored.” When you feel rushed, wait a day. A good purchase will usually still look good tomorrow.",
        ],
        vocabulary: [
          { term: "Impulse buy", meaning: "A purchase you didn't plan to make." },
          { term: "Urgency", meaning: "Pressure to act right now, like a countdown timer." },
          { term: "Social proof", meaning: "The feeling that something is good because other people like it." },
          { term: "Sponsored", meaning: "Paid for by a company that wants to sell you something." },
        ],
        example: { title: "Dani and the countdown", body: "Dani sees $65 sneakers with a timer that says the sale ends in 9 minutes. Her heart speeds up. She closes the app and sets a reminder for tomorrow. The next day she sees the same sneakers, the same price and a brand new timer. She decides her old pair is fine." },
        activity: {
          kind: "sort",
          prompt: "What is this ad using to get you to buy?",
          buckets: ["Urgency", "Social proof", "Spend more"],
          items: [
            { text: "“Sale ends in 04:59”", bucket: 0, why: "A ticking clock pushes you to decide before you've thought about it." },
            { text: "“Join 2 million happy customers”", bucket: 1, why: "A big crowd makes it feel like a safe choice, even if it isn't right for you." },
            { text: "“Add $12 more for free shipping”", bucket: 2, why: "Spending $12 to avoid a $6 shipping fee still costs you more." },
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
            prompt: "A site says “Only 1 left!” What's the smartest reaction?",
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
            prompt: "A creator you follow praises headphones in a video marked “ad.” What does that tell you?",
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
      slug: "smart-spending-decisions",
      title: "Three Prices, One Backpack",
      content: {
        minutes: 5,
        objectives: ["Compare prices using unit price and total cost", "Use a few quick questions before you buy"],
        opening: {
          kind: "scenario",
          prompt: "The same backpack is $48 online plus $9 shipping, $55 at the mall, or $30 used. Which one?",
          choices: [
            { text: "$48 online", outcome: "With shipping it's $57, the most expensive of the three." },
            { text: "$55 at the mall", outcome: "You can check it and return it easily. You pay a bit less than online in the end." },
            { text: "$30 used", outcome: "It's the cheapest if it holds up. Check the zippers and straps, because you may not be able to return it." },
          ],
        },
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
        example: { title: "Nico buys a printer", body: "One printer costs $50 and needs a $30 cartridge every three months. Another costs $110, and a $30 cartridge lasts a whole year. Counting a year of cartridges, the first one costs $50 + $120 = $170. The second costs $110 + $30 = $140. The cheaper printer costs more to own." },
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
            prompt: "A store offers “buy two, get one free” on $10 candles. You need one. What's the cheapest choice?",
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
    {
      slug: "the-fine-print-and-the-extra-warranty",
      title: "The Fine Print and the Extra Warranty",
      content: {
        minutes: 4,
        objectives: ["Check what a warranty really covers", "Find the terms that cost people money"],
        opening: {
          kind: "scenario",
          prompt: "You're buying $90 headphones. \"Add two years of protection for $25?\" What do you say?",
          choices: [
            { text: "Yes", outcome: "You're covered for what the plan lists. Many of the same problems may already be covered free in the first year." },
            { text: "No", outcome: "You keep $25. If they break after the free warranty ends, a repair or a new pair is on you." },
            { text: "What does it cover that I don't already have?", outcome: "That's the question to ask. The answer is often \"not much.\"" },
          ],
        },
        explanation: [
          "Most new products come with a manufacturer's warranty at no extra cost, often for a year. It usually covers defects, not drops or spills. An extended warranty, or protection plan, costs more and starts or adds coverage later.",
          "Do the math before you say yes. Compare the plan's price plus any fee per repair with the cost of just replacing the item. Some credit cards add extra warranty coverage for free. Stores earn a lot from these plans, which is why they ask.",
          "Fine print matters in other places too. Before you tap \"agree,\" look for four things: what it costs after a free trial, if it renews by itself, how to cancel, and how to return it. Save a screenshot. If a promise isn't in writing, it's hard to prove.",
        ],
        vocabulary: [
          { term: "Warranty", meaning: "A written promise to fix or replace something that's faulty." },
          { term: "Extended warranty", meaning: "Extra coverage you pay for, on top of the free warranty." },
          { term: "Auto-renewal", meaning: "When a plan charges you again unless you cancel." },
          { term: "Restocking fee", meaning: "Money a store keeps when you return something." },
        ],
        example: { title: "Eli's free trial", body: "Eli starts a \"free\" fitness app. The fine print says $59.99 a year begins after 7 days. He sets a phone reminder for day 6, decides he won't use it, and cancels. His friend forgot, and paid $59.99 for an app he opened twice." },
        activity: {
          kind: "spot",
          prompt: "Read the fine print before you agree",
          title: "StreamBox free trial",
          lines: [
            { text: "Today", value: "$0.00", about: "The trial itself is free. The cost comes later." },
            { text: "Trial length", value: "7 days", about: "It's short, so set a reminder before it ends." },
            { text: "After the trial", value: "$14.99 a month, renews by itself", about: "If you do nothing, you pay about $180 a year." },
            { text: "Quality", value: "HD on 2 screens", about: "This is what you get. It doesn't change the cost." },
            { text: "To cancel", value: "Call, weekdays 9 to 12", about: "You can sign up in one tap, but canceling takes a phone call during school hours." },
            { text: "Refunds", value: "None after a charge", about: "If you cancel a day late, that month's money is gone." },
          ],
          finds: [
            { ask: "Which line turns \"free\" into a yearly bill?", line: 2 },
            { ask: "Which line makes it hard to leave?", line: 4 },
            { ask: "You cancel one day late. Which line says you can't get your money back?", line: 5 },
          ],
          ending: "Three of six lines were there to keep you paying. Read for the price after the trial, how to cancel and the refund rule.",
        },
        questions: [
          {
            id: "fine-print-1",
            prompt: "A $60 speaker has a free one-year warranty. The store sells a two-year plan for $20, starting today. What are you really buying?",
            choices: [
              { text: "Two extra years", why: "The plan starts today, so the first year overlaps the free one." },
              { text: "About one extra year", why: "You already have the first year for free." },
              { text: "Nothing at all", why: "The second year is real. Decide if it's worth $20." },
            ],
            answer: 1,
          },
          {
            id: "fine-print-2",
            prompt: "You drop your new tablet. Which usually covers it?",
            choices: [
              { text: "The manufacturer's warranty", why: "It covers defects, not accidents." },
              { text: "The return policy", why: "Stores don't usually take back broken items." },
              { text: "Only a plan that lists accidental damage", why: "Read what the plan covers and the fee for each repair." },
            ],
            answer: 2,
          },
          {
            id: "fine-print-3",
            prompt: "A trial ends March 10 and then costs $12 a month. When should your reminder go off?",
            choices: [
              { text: "March 8", why: "You have time to cancel, even if it takes a call." },
              { text: "March 10 at midnight", why: "You may already have been charged." },
              { text: "When the first charge shows up", why: "By then you've paid." },
            ],
            answer: 0,
          },
          {
            id: "fine-print-4",
            prompt: "A salesperson says you can return a couch anytime. The receipt says 14 days. Which counts?",
            choices: [
              { text: "What the salesperson said", why: "It's hard to prove what someone said." },
              { text: "The receipt", why: "Written terms usually win. Ask for changes in writing." },
              { text: "Whichever is longer", why: "No rule says so." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "giving-without-getting-fooled",
      title: "Giving Without Getting Fooled",
      content: {
        minutes: 4,
        objectives: ["Fit giving into a budget", "Check a charity before you donate"],
        opening: {
          kind: "scenario",
          prompt: "After a storm, a post asks for $20 for victims. It wants gift cards. What do you do?",
          choices: [
            { text: "Send a gift card", outcome: "It feels good, but a real charity doesn't ask for gift cards. Your $20 likely went to a thief." },
            { text: "Look up a charity helping in that area", outcome: "Your $20 is more likely to reach people. It takes about five minutes." },
            { text: "Give time or supplies locally", outcome: "A shelter or food bank may need exactly that. Call first and ask what they can use." },
          ],
        },
        explanation: [
          "Giving can be part of a plan, like rent or fun. Some people set aside a percent of their pay. Others give time, blood or things they no longer use. There's no right amount, and it should never keep you from paying for your own needs.",
          "Check before you give. Look up the group with the IRS search tool for tax-exempt organizations or a charity rating site. See how much goes to its programs. Watch for names that sound almost like a famous charity.",
          "Scammers love emergencies. Be careful if someone rushes you, won't give details, or wants cash, gift cards, crypto or a wire transfer. Use a credit card or check instead, and keep the receipt. Money you give to one person online is a gift, not a tax deduction.",
        ],
        vocabulary: [
          { term: "Charity", meaning: "A group set up to help others, not to make a profit for owners." },
          { term: "Donation", meaning: "Money, things or time you give away." },
          { term: "Tax-exempt organization", meaning: "A group the IRS says doesn't pay income tax. Gifts to many of them can be deductible." },
        ],
        example: { title: "Same name, almost", body: "Rosa gets a call from the \"National Childrens Cancer Fund.\" It sounds familiar. She asks for the website and says she'll donate later. The caller pushes: \"The kids need it tonight.\" She hangs up, searches the name, and finds warnings. She gives her $15 to the children's hospital in her city." },
        activity: {
          kind: "sort",
          prompt: "Give, check first, or walk away?",
          buckets: ["Looks fine", "Check first", "Walk away"],
          items: [
            { text: "The food bank where you volunteer asks for canned goods", bucket: 0, why: "You know the place and can see where it goes." },
            { text: "A group you've never heard of mails you a letter", bucket: 1, why: "It may be real. Look it up before you send anything." },
            { text: "A caller wants a wire transfer in the next 10 minutes", bucket: 2, why: "Rushing you and a wire transfer are two warning signs." },
            { text: "A classmate shares a fundraiser for someone you don't know", bucket: 1, why: "Ask your classmate what they know, and who gets the money." },
            { text: "A \"charity\" asks for your Social Security number", bucket: 2, why: "No charity needs that to take a donation." },
          ],
        },
        questions: [
          {
            id: "giving-1",
            prompt: "Nora takes home $500 a month and wants to give 4%. How much is that?",
            choices: [
              { text: "$20", why: "$500 × 0.04 = $20." },
              { text: "$4", why: "That's less than 1%." },
              { text: "$200", why: "That's 40%." },
            ],
            answer: 0,
          },
          {
            id: "giving-2",
            prompt: "Which payment is the safest way to give?",
            choices: [
              { text: "Gift card numbers", why: "They're almost impossible to get back." },
              { text: "Cash to a caller's friend", why: "There's no record." },
              { text: "A credit card on the charity's own site", why: "You get a record, and you can dispute a false charge." },
            ],
            answer: 2,
          },
          {
            id: "giving-3",
            prompt: "A charity spends $85 of every $100 on its programs. Another spends $20. What does that tell you?",
            choices: [
              { text: "The second one is better run", why: "Most of its money goes to other costs." },
              { text: "More of your gift reaches people at the first", why: "It's one good thing to compare." },
              { text: "Both are scams", why: "Some costs are normal. $20 is worth asking about." },
            ],
            answer: 1,
          },
          {
            id: "giving-4",
            prompt: "You want to give but you're short on rent. What's a sensible choice?",
            choices: [
              { text: "Give the rent money", why: "You could end up needing help yourself." },
              { text: "Offer a few hours of your time", why: "Many groups need hands as much as money." },
              { text: "Borrow to donate", why: "You'd pay interest on a gift." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "build-your-monthly-budget-challenge",
      title: "Challenge: Run a Month",
      content: {
        minutes: 8,
        objectives: ["Build a full budget on a tight income", "Use everything you learned in this unit"],
        explanation: [
          "This is the last stop in this unit. You'll build a budget for someone living on their own for the first time, then answer ten questions from across the unit.",
          "Remember the order. Start with take-home pay. Cover needs and required payments. Put something in savings. Then split what's left between wants, and check that every dollar has a job.",
          "Money will be tight. Needs will take far more than 50%, which is common when you're starting out. Your job is to make a plan that works, not a perfect one.",
        ],
        vocabulary: [
          { term: "Net income", meaning: "What you take home after deductions. Your budget starts here." },
          { term: "Fixed and variable", meaning: "Costs that stay the same, and costs that change." },
          { term: "Zero-based budget", meaning: "A plan where every dollar has a job, including savings." },
        ],
        example: { title: "Meet Jordan", body: "Jordan is 19, works full time and just moved into an apartment with two roommates. Gross pay is about $2,050 a month, and $350 comes out for taxes and other deductions. That leaves $1,700. This will be Jordan's first month paying every bill, and you're building the plan." },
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
            id: "ml-challenge-1",
            prompt: "A store offers Jordan a $30 plan on a $45 fan that already has a one-year warranty. What makes sense?",
            choices: [
              { text: "Buy it, to be safe", why: "It costs two-thirds of a new fan." },
              { text: "Buy it only if it's sold out elsewhere", why: "That doesn't change what the plan is worth." },
              { text: "Skip it", why: "Jordan could replace the fan for a little more than the plan." },
            ],
            answer: 2,
          },
          {
            id: "u1-challenge-3",
            prompt: "Jordan needs to spend less this month. Which cost can shrink without changing a contract?",
            choices: [
              { text: "A $90 loan payment that's the same each month", why: "The loan sets the amount, so it's fixed." },
              { text: "A $700 share of the rent", why: "The lease sets it, so it's fixed." },
              { text: "What Jordan spends on food each week", why: "The total changes with what Jordan buys and cooks, so it's variable." },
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
            id: "u1c3-10",
            prompt: "A $90 hoodie is 40% off today only. You hadn't planned to buy one. What's the best first question?",
            choices: [
              { text: "How much am I saving?", why: "You'd still spend $54 on something you hadn't planned to buy." },
              { text: "Can I get two?", why: "Two would double what you spend." },
              { text: "Would I want this at $54 if there were no sale?", why: "It puts the focus on what you'd pay and whether you want it, not on the discount." },
            ],
            answer: 2,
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
            id: "ml-challenge-2",
            prompt: "Jordan gets a text: \"Donate $25 now with a gift card.\" What should Jordan do?",
            choices: [
              { text: "Skip it, and look up a real charity", why: "Gift cards are a clear sign of a scam." },
              { text: "Send $10 instead", why: "It would still go to a scammer." },
              { text: "Reply to ask if it's real", why: "A scammer will just say yes." },
            ],
            answer: 0,
          },
          {
            id: "u1-challenge-10",
            prompt: "Next year Jordan's rent goes up $40 a month. What's the best response?",
            choices: [
              { text: "Update the budget and trim $40 of wants", why: "A lasting cost needs a lasting change, and wants go first." },
              { text: "Ignore it until the money runs out", why: "Waiting leaves fewer choices and could mean late rent." },
              { text: "Stop paying the loan to free up money", why: "Missing payments can bring fees and hurt Jordan's credit." },
              { text: "Use savings to pay the extra $40 every month from then on", why: "It's a monthly cost, so the savings would keep shrinking." },
            ],
            answer: 0,
          },
        ],
      },
    },
  ],
};
