import type { Section } from "../schema";

export const section2: Section = {
  title: "The bigger picture",
  lessons: [
    {
      slug: "reading-the-economys-scoreboard",
      title: "Reading the Economy's Scoreboard",
      content: {
        minutes: 4,
        objectives: ["Say what GDP, unemployment and inflation measure", "Spot what each number leaves out"],
        opening: {
          kind: "scenario",
          prompt: "The news says \"GDP rose 2%, unemployment fell, prices up 3%.\" Your friend asks if that's good. What do you say?",
          choices: [
            { text: "Mostly good", outcome: "Growth and jobs are good news. Prices up 3% means your money buys a little less." },
            { text: "Bad, prices went up", outcome: "That part stings. But more people are working, and more is being made." },
            { text: "Good for who?", outcome: "Best question. An average can rise while your street has a hard year." },
          ],
        },
        explanation: [
          "Three numbers show up again and again. GDP is the value of everything a country makes in a year or a quarter. When it grows, businesses are usually selling more and hiring.",
          "The unemployment rate is the share of the labor force that has no job and is looking for one. If 95 people work and 5 are looking, it's 5%. People who aren't looking, such as full-time students and retirees, aren't counted. The inflation rate shows how fast prices in general are rising.",
          "Each number hides something. GDP doesn't say who got the money. Unemployment doesn't say if the jobs pay well or have enough hours. So read them together, compare them with last year, and ask what they mean where you live.",
        ],
        vocabulary: [
          { term: "GDP", meaning: "Gross domestic product: the value of the goods and services a country makes in a period." },
          { term: "Unemployment rate", meaning: "The share of the labor force that's looking for work and can't find it." },
          { term: "Labor force", meaning: "People who have a job or are looking for one." },
        ],
        example: { title: "Who counts as unemployed?", body: "Four neighbors have no job. Ada sent out six applications this week. Ben is in college. Cy retired. Dee gave up looking in the spring. Only Ada counts as unemployed. Dee would like to work, but she isn't in the number." },
        activity: {
          kind: "spot",
          prompt: "Read this town's scoreboard",
          title: "Pennywood, this year",
          lines: [
            { text: "Goods and services made", value: "$212 million, up from $200 million", about: "That's 6% growth, before taking out higher prices." },
            { text: "Prices overall", value: "Up 4%", about: "This is inflation. It means part of that growth is only higher price tags." },
            { text: "People with jobs", value: "4,750", about: "They're part of the labor force." },
            { text: "People looking for work", value: "250", about: "250 out of 5,000 in the labor force is 5% unemployment." },
            { text: "Average hourly pay", value: "Up 3%", about: "It rose, but less than prices did, so the average hour of work buys a bit less." },
            { text: "New shops opened", value: "14", about: "It's a good sign, but it doesn't say how many closed." },
          ],
          finds: [
            { ask: "Which line do you need, along with people who have jobs, to work out unemployment?", line: 3 },
            { ask: "Pay went up. Which line shows that workers still fell behind?", line: 1 },
            { ask: "Which line is closest to GDP?", line: 0 },
          ],
          ending: "The town grew, and most people are working, but the average paycheck buys a little less than last year. One number would have told you only part of that.",
        },
        questions: [
          {
            id: "scoreboard-1",
            prompt: "In a labor force of 200 people, 10 are looking for work. What's the unemployment rate?",
            choices: [
              { text: "10%", why: "That's 10 people, not 10 percent." },
              { text: "5%", why: "10 ÷ 200 = 5%." },
              { text: "20%", why: "10 out of 200 is much smaller." },
            ],
            answer: 1,
          },
          {
            id: "scoreboard-2",
            prompt: "Which person counts as unemployed?",
            choices: [
              { text: "A full-time student who isn't looking for a job", why: "She isn't in the labor force." },
              { text: "A cook working 10 hours a week", why: "He has a job, even if he wants more hours." },
              { text: "A driver who was laid off and is applying", why: "She has no job and is looking." },
            ],
            answer: 2,
          },
          {
            id: "scoreboard-3",
            prompt: "GDP grew, but your town's factory closed. How can both be true?",
            choices: [
              { text: "GDP covers the whole country", why: "Some places grow while others shrink." },
              { text: "One of them must be wrong", why: "A national number can hide local trouble." },
              { text: "Factories don't count in GDP", why: "They do." },
            ],
            answer: 0,
          },
          {
            id: "scoreboard-4",
            prompt: "Pay rises 5% and prices rise 2%. What happened to the average worker?",
            choices: [
              { text: "They can buy more than before", why: "Pay rose faster than prices." },
              { text: "They can buy less than before", why: "That's when prices rise faster." },
              { text: "Nothing changed", why: "They're about 3% ahead." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "booms-and-slumps",
      title: "Booms and Slumps",
      content: {
        minutes: 4,
        objectives: ["Describe the four parts of the business cycle", "Prepare for a slump during a good time"],
        opening: {
          kind: "scenario",
          prompt: "You cut lawns, and business is great. New customers call every week. What do you do with the extra money?",
          choices: [
            { text: "Buy a $900 mower on credit", outcome: "You can take more jobs now. The payment stays, even if the calls stop." },
            { text: "Save most of it", outcome: "You grow slower. If things turn, you're ready." },
            { text: "Hire a friend", outcome: "You earn more together. You'll have to tell them if work dries up." },
          ],
        },
        explanation: [
          "Economies don't grow in a straight line. They expand, reach a peak, shrink, hit a low point and grow again. That pattern is called the business cycle. A shrinking stretch that's deep, wide and lasts more than a few months is a recession.",
          "In an expansion, people feel confident. They spend, companies hire, and prices may rise faster. In a recession, people hold back, sales drop, and layoffs spread. Things that can start one include a banking crisis, a pandemic, or interest rates that rise a lot to slow inflation.",
          "Nobody can say exactly when the next turn will come. But every recession so far has ended. The best time to get ready is while things are good: build savings, keep monthly payments low, and keep your skills fresh.",
        ],
        vocabulary: [
          { term: "Business cycle", meaning: "The pattern of growth and shrinking that economies go through." },
          { term: "Expansion", meaning: "A time when the economy is growing." },
          { term: "Recession", meaning: "A time when the economy shrinks and many people lose work." },
          { term: "Peak", meaning: "The point where growth stops and a slump begins." },
        ],
        example: { title: "Two cafés", body: "Before the slump, Café Uno borrowed to open two more shops. Café Dos kept one shop and saved four months of rent. Then customers cut back. Uno couldn't make its loan payments and closed. Dos lost money for a while, paid its rent from savings, and was still open when people came back." },
        activity: {
          kind: "months",
          prompt: "Keep your lawn business alive",
          bills: 200,
          months: [
            {
              name: "May",
              text: "The phone won't stop ringing. Your costs are $200 a month for gas and a storage shed.",
              income: 600,
              choices: [
                { text: "Keep the extra $400", outcome: "You look boring and feel ready." },
                { text: "Finance a bigger mower for $150 a month", monthly: 150, outcome: "It's fast and shiny. You'll pay $150 every month from now on." },
                { text: "Take your crew to a theme park for $180", now: -180, outcome: "It's a great day, and you pay for it once." },
              ],
            },
            {
              name: "July",
              text: "A big employer in town just cut jobs. Some customers say they'll mow their own lawns.",
              income: 260,
              choices: [
                { text: "Offer a cheaper price to keep customers", now: -40, outcome: "You earn a bit less, and fewer people leave." },
                { text: "Spend $120 on ads", now: -120, outcome: "A few people call. Most are watching their money too." },
              ],
            },
            {
              name: "August",
              text: "It's the slowest month you've ever had.",
              income: 60,
              choices: [
                { text: "Pay your costs with what you have", outcome: "This is what the May money was for." },
                { text: "Borrow $150 from your uncle", now: 150, owe: 150, outcome: "It buys you time. You'll have to pay it back." },
              ],
            },
          ],
          stuck: "The slump cut what came in, but your monthly payments didn't shrink. That's how a good year turns into trouble.",
          ending: "August didn't pay for itself. May did. Businesses and families that save in a boom have choices in a slump.",
        },
        questions: [
          {
            id: "cycle-1",
            prompt: "Sales have fallen for eight months, and layoffs are spreading across the country. What is this called?",
            choices: [
              { text: "A peak", why: "A peak is the top, just before things fall." },
              { text: "A recession", why: "It's deep, wide and has lasted more than a few months." },
              { text: "An expansion", why: "That's when things grow." },
            ],
            answer: 1,
          },
          {
            id: "cycle-2",
            prompt: "When's the easiest time to build an emergency fund?",
            choices: [
              { text: "During an expansion, while you have steady work", why: "The slump is when you'll need it." },
              { text: "During a recession", why: "Hours and pay may be cut by then." },
              { text: "Only after a recession ends", why: "You'd miss the time it helps most." },
            ],
            answer: 0,
          },
          {
            id: "cycle-3",
            prompt: "An online expert says a recession will start on March 3. What should you think?",
            choices: [
              { text: "Sell everything you own", why: "Big moves based on a guess can cost you a lot." },
              { text: "Experts always know", why: "They often miss the timing." },
              { text: "Nobody can know the exact day", why: "Get ready for one, but don't bet on a date." },
            ],
            answer: 2,
          },
          {
            id: "cycle-4",
            prompt: "Why does a slump spread from one business to another?",
            choices: [
              { text: "Businesses agree to close together", why: "They don't plan it." },
              { text: "Laid-off workers spend less at other places", why: "One person's spending is someone else's income." },
              { text: "Money disappears", why: "It moves more slowly, because people hold on to it." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-the-fed-and-congress-can-do",
      title: "What the Fed and Congress Can Do",
      content: {
        minutes: 4,
        objectives: ["Explain how the Federal Reserve's rate reaches you", "Tell monetary policy from fiscal policy"],
        opening: {
          kind: "scenario",
          prompt: "Prices are rising fast, and everyone's upset. You run the Federal Reserve for a day. What do you do to interest rates?",
          choices: [
            { text: "Raise them", outcome: "Loans cost more, so people spend less and prices slow down. Some businesses will stop hiring." },
            { text: "Cut them", outcome: "Borrowing gets cheaper, and people spend more. That could push prices up even faster." },
            { text: "Leave them alone", outcome: "Nobody's mad at you today. If prices keep climbing, it may be harder to stop later." },
          ],
        },
        explanation: [
          "The Federal Reserve, or the Fed, is the central bank of the United States. Congress gave it two main goals: keep prices stable and help as many people as possible have jobs. Its main tool is a short-term interest rate that banks charge each other.",
          "When the Fed raises that rate, credit cards, car loans and savings accounts usually follow. Borrowing costs more, spending slows, and inflation cools. When it cuts the rate, borrowing gets cheaper, and businesses may hire more. This is called monetary policy.",
          "Congress and the president use a different tool: taxes and spending, called fiscal policy. In a slump they might send out payments, cut taxes or build roads. If the government spends more than it collects, it borrows the difference. That yearly gap is the deficit, and all the unpaid borrowing adds up to the national debt.",
        ],
        vocabulary: [
          { term: "Federal Reserve", meaning: "The central bank of the United States." },
          { term: "Monetary policy", meaning: "What the Fed does with interest rates and the supply of money." },
          { term: "Fiscal policy", meaning: "What Congress and the president do with taxes and spending." },
          { term: "National debt", meaning: "All the money the federal government has borrowed and not paid back." },
        ],
        example: { title: "One rate, three people", body: "The Fed raises its rate by a quarter of a percentage point. Kim's credit card goes from 24% to 24.25%. Raj's online savings account goes from 3.75% to 4%, so he's happy. Lou was about to borrow for a second food truck and decides to wait. Multiply Lou by a million, and spending slows down." },
        activity: {
          kind: "sort",
          prompt: "Who does this?",
          buckets: ["The Fed", "Congress and the president", "Neither"],
          items: [
            { text: "Raises a key interest rate to slow inflation", bucket: 0, why: "That's monetary policy." },
            { text: "Passes a law that cuts income taxes", bucket: 1, why: "Taxes are fiscal policy." },
            { text: "Sets the price of milk at your store", bucket: 2, why: "Stores, farms and shoppers work that out." },
            { text: "Approves money for new highways", bucket: 1, why: "Congress decides federal spending." },
            { text: "Lowers rates so that borrowing is cheaper in a slump", bucket: 0, why: "It's the Fed's main way to help jobs." },
          ],
        },
        questions: [
          {
            id: "fed-1",
            prompt: "The Fed raises its rate. What probably happens to your credit card's variable APR?",
            choices: [
              { text: "It drops", why: "It usually moves the same way as the Fed's rate." },
              { text: "Nothing, ever", why: "Variable rates follow it closely." },
              { text: "It goes up", why: "So carrying a balance costs more." },
            ],
            answer: 2,
          },
          {
            id: "fed-2",
            prompt: "Why would the Fed raise rates if that makes loans cost more?",
            choices: [
              { text: "To slow down rising prices", why: "Less borrowing means less spending." },
              { text: "To raise money for the government", why: "That's what taxes are for." },
              { text: "To help people borrow", why: "It has the opposite effect." },
            ],
            answer: 0,
          },
          {
            id: "fed-3",
            prompt: "A country is in a recession. Which is an example of fiscal policy?",
            choices: [
              { text: "The central bank cuts interest rates", why: "That's monetary policy." },
              { text: "Lawmakers spend more on building schools", why: "Spending and taxes are fiscal policy." },
              { text: "Shops hold a sale", why: "That's a business decision." },
            ],
            answer: 1,
          },
          {
            id: "fed-4",
            prompt: "The government collects $90 and spends $100 this year. What's the $10?",
            choices: [
              { text: "The national debt", why: "That's all the past borrowing together." },
              { text: "This year's deficit", why: "It has to be borrowed, which adds to the debt." },
              { text: "A surplus", why: "A surplus is when more comes in than goes out." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "made-here-bought-there",
      title: "Made Here, Bought There",
      content: {
        minutes: 4,
        objectives: ["Explain why countries trade", "Predict who gains and loses from a tariff"],
        opening: {
          kind: "scenario",
          prompt: "Two hoodies: one made in the U.S. for $70, one made in Vietnam for $35. Which one?",
          choices: [
            { text: "The $35 one", outcome: "You keep $35 to spend, maybe in your own town. A U.S. factory made one less sale." },
            { text: "The $70 one", outcome: "You support that factory, and you have $35 less for everything else." },
            { text: "I'd check how each is made", outcome: "Price and country don't tell you about quality or how workers were treated." },
          ],
        },
        explanation: [
          "Look at the tags on your clothes and the back of your phone. Things made elsewhere and bought here are imports. Things made here and sold elsewhere are exports. Countries trade for the reason people do: each makes more of what it's good at and swaps for the rest.",
          "Trade means lower prices and more choice, but the gains aren't shared evenly. A town can lose a factory while shoppers all over the country save a few dollars. A tariff is a tax on imports. It can protect some jobs and raise money, but the companies that import usually pass at least part of the cost to buyers.",
          "Money has a price too. The exchange rate says how much of one currency you get for another. When the dollar is strong, travel and imports cost you less, but U.S. exports cost more for everyone else.",
        ],
        vocabulary: [
          { term: "Import", meaning: "Something bought from another country." },
          { term: "Export", meaning: "Something sold to another country." },
          { term: "Tariff", meaning: "A tax on imported goods." },
          { term: "Exchange rate", meaning: "How much of one currency you get for another." },
        ],
        example: { title: "A 10% tariff on sneakers", body: "A store imports sneakers for $50 and sells them for $80. A new 10% tariff adds $5 to each pair. The store could take $5 less profit or charge $85. It picks $83. Now shoppers pay $3 more, the store earns $2 less, and a U.S. sneaker maker finds it easier to compete." },
        activity: {
          kind: "order",
          prompt: "Follow a T-shirt around the world",
          first: "Where does it start?",
          next: "What happens next?",
          items: [
            { text: "Farmers in Texas grow the cotton", when: "Step 1", why: "The U.S. exports a lot of cotton.", hint: "You need cotton before anything else." },
            { text: "A mill abroad spins it into cloth", when: "Step 2", why: "Now it's an import for that country.", hint: "There's nothing to spin until the cotton is picked." },
            { text: "Workers cut and sew the shirt", when: "Step 3", why: "Sewing takes many hands, so pay levels matter.", hint: "They need cloth first." },
            { text: "A ship brings it to a U.S. port", when: "Step 4", why: "Now it's a U.S. import. A tariff may be due here.", hint: "It has to be a shirt before it's shipped." },
            { text: "A designer's store in Ohio sells it to you", when: "Step 5", why: "Part of the price pays U.S. designers, drivers and store workers.", hint: "It isn't in the country yet." },
          ],
          ending: "The tag says one country, but people in several earned money from that shirt, including some in Texas and Ohio.",
        },
        questions: [
          {
            id: "trade-1",
            prompt: "A German family buys a car made in Alabama. For the U.S., what is that?",
            choices: [
              { text: "An import", why: "That would be buying from Germany." },
              { text: "An export", why: "It was made here and sold abroad." },
              { text: "A tariff", why: "A tariff is a tax." },
            ],
            answer: 1,
          },
          {
            id: "trade-2",
            prompt: "The U.S. puts a new tariff on imported bikes. Who's most likely to be glad?",
            choices: [
              { text: "A company that makes bikes in the U.S.", why: "Its rivals' bikes now cost more." },
              { text: "Someone shopping for a cheap bike", why: "Prices will probably rise." },
              { text: "A store that sells only imported bikes", why: "Its costs just went up." },
            ],
            answer: 0,
          },
          {
            id: "trade-3",
            prompt: "Last year $1 bought 0.90 euros. Now it buys 1.10. What does that mean for your trip to Spain?",
            choices: [
              { text: "It will cost you more", why: "Each dollar gets you more euros now." },
              { text: "Nothing changes", why: "Your hotel is priced in euros, so it does." },
              { text: "It will cost you less", why: "The dollar got stronger." },
            ],
            answer: 2,
          },
          {
            id: "trade-4",
            prompt: "Why don't countries just make everything themselves?",
            choices: [
              { text: "It would usually cost more, and there'd be less choice", why: "Trade lets each one focus on what it does well." },
              { text: "It's against the law", why: "They're allowed to. It's just expensive." },
              { text: "Shipping is free", why: "It isn't, but it's often cheaper than making everything at home." },
            ],
            answer: 0,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "ec2-1",
      prompt: "Which number tells you how fast prices are rising?",
      choices: [
        { text: "The inflation rate", why: "It tracks prices in general." },
        { text: "GDP", why: "That's how much is made." },
        { text: "The exchange rate", why: "That compares currencies." },
      ],
      answer: 0,
    },
    {
      id: "ec2-2",
      prompt: "A labor force has 500 people, and 30 are looking for work. What's the unemployment rate?",
      choices: [
        { text: "30%", why: "That's the number of people." },
        { text: "3%", why: "30 is more than 3% of 500, which is 15." },
        { text: "6%", why: "30 ÷ 500 = 6%." },
      ],
      answer: 2,
    },
    {
      id: "ec2-3",
      prompt: "Your hours are steady and everyone's hiring. What's the smart move for the next slump?",
      choices: [
        { text: "Take on more monthly payments", why: "They won't shrink when your pay does." },
        { text: "Build your savings now", why: "It's easiest while you have steady pay." },
        { text: "Do nothing, it'll last", why: "Every boom so far has ended." },
      ],
      answer: 1,
    },
    {
      id: "ec2-4",
      prompt: "The Fed cuts interest rates. What is it probably trying to do?",
      choices: [
        { text: "Get people to borrow, spend and hire", why: "Cheaper loans push spending up." },
        { text: "Slow down spending", why: "It would raise rates for that." },
        { text: "Pay off the national debt", why: "That isn't its job." },
      ],
      answer: 0,
    },
    {
      id: "ec2-5",
      prompt: "Who decides how much the federal government spends on roads?",
      choices: [
        { text: "The Fed", why: "It handles interest rates." },
        { text: "Congress and the president", why: "That's fiscal policy." },
        { text: "The biggest banks", why: "They don't vote on the budget." },
      ],
      answer: 1,
    },
    {
      id: "ec2-6",
      prompt: "A tariff adds $4 to an imported lamp. The store raises the price by $3. Who pays the tariff in the end?",
      choices: [
        { text: "Only the country that made it", why: "The importer pays it at the border, and the cost gets shared." },
        { text: "Nobody", why: "Someone always does." },
        { text: "Mostly the shopper, and partly the store", why: "$3 comes from you and $1 from the store." },
      ],
      answer: 2,
    },
    {
      id: "ec2-7",
      prompt: "Pay went up 2% and prices went up 5%. What's true?",
      choices: [
        { text: "Workers can buy more", why: "Prices ran ahead of pay." },
        { text: "Workers can buy less", why: "They're about 3% behind." },
        { text: "GDP must have fallen", why: "You can't tell from these two numbers." },
      ],
      answer: 1,
    },
    {
      id: "ec2-8",
      prompt: "A strong dollar is good for which of these?",
      choices: [
        { text: "An American on vacation abroad", why: "Each dollar buys more there." },
        { text: "A U.S. farm selling wheat overseas", why: "Its wheat now costs more for foreign buyers." },
        { text: "A hotel in Florida that wants foreign guests", why: "The trip costs them more." },
      ],
      answer: 0,
    },
  ],
};
