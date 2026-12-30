import type { Section } from "../schema";

export const section4: Section = {
  title: "Your own plan",
  lessons: [
    {
      slug: "protecting-your-financial-information",
      title: "Protecting Your Financial Information",
      content: {
        minutes: 4,
        objectives: ["Set up strong protection for accounts", "Decide what's safe to share"],
        explanation: [
          "Your information is worth money to thieves. The most sensitive pieces are your Social Security number, passwords, PINs, account numbers and one-time codes. A thief with a few of them can get into your accounts or open new ones.",
          "Build layers. Use a long, different password for each important account. A password manager can remember them for you. Turn on two-step sign-in, especially for email, because whoever controls your email can reset your other passwords. Keep your phone locked and updated.",
          "Share as little as you can. Don't post photos of your card, your license or your first paycheck. Never give anyone a one-time code, even if they say they're from your bank. Check your accounts every week or so, and shred papers that show account numbers.",
        ],
        vocabulary: [
          { term: "Two-step sign-in", meaning: "Signing in with your password and a second proof, such as a code." },
          { term: "Password manager", meaning: "An app that creates and stores strong passwords." },
          { term: "One-time code", meaning: "A short code sent to you to prove it's you." },
        ],
        example: {
          title: "The code Lena didn't share",
          body: "Lena gets a call: \"This is your bank. We've stopped a charge. Read me the code we just sent.\" The code is real, because the thief is trying to sign in with her password at that moment. She hangs up, calls the number on her card and changes her password. Without the code, the thief can't get in.",
        },
        activity: {
          kind: "sort",
          prompt: "Safe to share or keep private?",
          buckets: ["Usually fine to share", "Keep private"],
          items: [
            { text: "A one-time code from your bank", bucket: 1, why: "Nobody honest will ask you to read it to them." },
            { text: "Your payment app username, with a friend who owes you $10", bucket: 0, why: "They need it to pay you. Your password and PIN stay private." },
            { text: "A photo of your new debit card", bucket: 1, why: "The numbers are all a thief needs." },
            { text: "Your Social Security number, on a form at a sports shop", bucket: 1, why: "Ask why they need it. They probably don't." },
          ],
        },
        questions: [
          {
            id: "protect-info-1",
            prompt: "Why should your email have the strongest protection?",
            choices: [
              { text: "Email is where you get coupons", why: "That isn't the risk." },
              { text: "It can reset your other passwords", why: "Someone inside your email can get into almost everything else." },
              { text: "Email accounts hold your cash", why: "They don't, but they can lead to the accounts that do." },
            ],
            answer: 1,
          },
          {
            id: "protect-info-2",
            prompt: "Someone who says they're from your bank asks for the code you just got. What should you do?",
            choices: [
              { text: "Read it out slowly, so that they get it right", why: "They'd be able to get into your account." },
              { text: "Give them only half", why: "Any part can help them. Hang up." },
              { text: "Hang up and call your bank yourself", why: "Banks don't ask you to read them those codes." },
            ],
            answer: 2,
          },
          {
            id: "protect-info-3",
            prompt: "Which password is the strongest?",
            choices: [
              { text: "A long, random one", why: "Length and randomness make it hard to guess." },
              { text: "Your dog's name and birth year", why: "People can find both online." },
              { text: "The same strong one you use everywhere", why: "One leak opens every account." },
            ],
            answer: 0,
          },
          {
            id: "protect-info-4",
            prompt: "You just got your first paycheck. Why not post a photo of it?",
            choices: [
              { text: "It's bad luck", why: "Luck isn't the problem." },
              { text: "Your employer owns any photo of it", why: "That isn't the main risk." },
              { text: "It can show private details", why: "Thieves can use those to make fake checks or steal your identity." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "introduction-to-entrepreneurship",
      title: "Introduction to Entrepreneurship",
      content: {
        minutes: 4,
        objectives: ["Explain what an entrepreneur does", "Test a business idea before spending much"],
        explanation: [
          "An entrepreneur starts a business to solve a problem people will pay for. It could be a big company or a teen who walks dogs. You get to make the decisions and keep the profit. You also take the risk: income can be uneven, and many new businesses close within a few years.",
          "Test the idea while it's still cheap. Who would buy it? What do they do now? What would they pay? Ask people who aren't your friends, and try to make a few real sales before you spend much. A plan can be one page: the customer, the problem, the price, the costs and how people will hear about you.",
          "There are rules, too. You may need a license or permit, and an adult may have to sign contracts if you're under 18. Keep business money separate from your own, write down every sale and cost, and set aside money for taxes. If your profit is $400 or more in a year, you generally have to file a tax return.",
        ],
        vocabulary: [
          { term: "Entrepreneur", meaning: "Someone who starts and runs a business." },
          { term: "Startup costs", meaning: "What you spend before the first sale." },
          { term: "Target customer", meaning: "The person most likely to buy what you sell." },
        ],
        example: {
          title: "Sami tests before spending",
          body: "Sami wants to sell custom phone cases and is about to order 200 for $900. Instead, he makes 10 for $60 and offers them at school. Six sell for $15 each, and everyone asks for a clear version. He has made $90 on $60 of cases, and learned what to make next, without risking $900.",
        },
        activity: {
          kind: "sort",
          prompt: "Test first or risky leap?",
          buckets: ["Smart test", "Risky leap"],
          items: [
            { text: "Asking 20 strangers what they'd pay", bucket: 0, why: "You learn before you spend." },
            { text: "Borrowing $5,000 before you've made a single sale", bucket: 1, why: "You'd owe it even if nobody buys." },
            { text: "Making a small batch and seeing if it sells", bucket: 0, why: "A small loss teaches you a lot." },
            { text: "Quitting your job on day one, with no savings", bucket: 1, why: "New businesses often take time to earn." },
          ],
        },
        questions: [
          {
            id: "entrepreneur-1",
            prompt: "What does a successful business idea need most?",
            choices: [
              { text: "A clever logo", why: "It can help later." },
              { text: "A large office in a busy part of town", why: "Many businesses start at a kitchen table." },
              { text: "Customers with a problem", why: "Without customers, nothing else matters." },
            ],
            answer: 2,
          },
          {
            id: "entrepreneur-2",
            prompt: "Why ask strangers about your idea, not only friends?",
            choices: [
              { text: "Friends may be too kind to tell the truth", why: "You need honest answers, and real buyers." },
              { text: "Strangers have more money", why: "That isn't the reason." },
              { text: "It's required for a license", why: "It's just good research." },
            ],
            answer: 0,
          },
          {
            id: "entrepreneur-3",
            prompt: "You made $900 in profit babysitting this year. What about taxes?",
            choices: [
              { text: "Nothing, because you're a teen", why: "Age doesn't decide it." },
              { text: "You probably need to file", why: "Self-employment profit of $400 or more generally means filing a return." },
              { text: "You owe all $900", why: "You'd owe only part." },
            ],
            answer: 1,
          },
          {
            id: "entrepreneur-4",
            prompt: "Why keep business money separate from your own?",
            choices: [
              { text: "To hide it from the IRS", why: "You have to report it." },
              { text: "It earns more interest that way at any bank", why: "Not necessarily." },
              { text: "So you can see your real profit", why: "It also makes taxes much easier." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "revenue-costs-and-profit",
      title: "Revenue, Costs, and Profit",
      content: {
        minutes: 5,
        objectives: ["Work out profit", "Find a break-even point"],
        explanation: [
          "Revenue is all the money a business takes in. Profit is what's left after costs: revenue − costs = profit. If you sell 40 bracelets at $5, revenue is $200. If they cost you $80 to make, profit is $120.",
          "There are two kinds of costs. Fixed costs stay the same however much you sell, such as a $60 booth fee. Variable costs grow with each sale, such as $2 of beads per bracelet. If you sell a $5 bracelet that costs $2 to make, you have $3 left toward your fixed costs.",
          "The break-even point is where you've covered everything but made nothing. Divide fixed costs by what's left from each sale: $60 ÷ $3 = 20 bracelets. Every one after that adds $3 of profit. And count your time. A $120 profit for 20 hours of work is $6 an hour.",
        ],
        vocabulary: [
          { term: "Revenue", meaning: "All the money taken in from sales." },
          { term: "Profit", meaning: "What's left after all costs." },
          { term: "Break-even point", meaning: "The number of sales that exactly covers your costs." },
        ],
        example: {
          title: "Bake sale math",
          body: "Rosie rents a table for $45 and sells brownies at $3 each. Each one costs her $1.20 to make, so she has $1.80 left from each. She breaks even at $45 ÷ $1.80 = 25 brownies. She sells 60, so revenue is $180. Costs are $45 + $72 = $117, and profit is $63.",
        },
        activity: {
          kind: "sort",
          prompt: "Fixed or variable cost?",
          buckets: ["Fixed", "Variable"],
          items: [
            { text: "$80 a month for a website", bucket: 0, why: "It's the same whether you sell 1 or 1,000." },
            { text: "A box for each order you ship", bucket: 1, why: "More orders mean more boxes." },
            { text: "A $150 yearly license", bucket: 0, why: "You pay it even with no sales." },
            { text: "Fruit for each smoothie you sell", bucket: 1, why: "The cost grows with every sale." },
          ],
        },
        questions: [
          {
            id: "profit-1",
            prompt: "You sell 30 candles at $12. Your total costs are $210. What's your profit?",
            choices: [
              { text: "$360", why: "That's revenue. Take off the costs." },
              { text: "$150", why: "30 × $12 = $360, and $360 − $210 = $150." },
              { text: "$570", why: "Subtract the costs." },
            ],
            answer: 1,
          },
          {
            id: "profit-2",
            prompt: "Your fixed costs are $100. You sell shirts for $15 that cost $10 each. How many must you sell to break even?",
            choices: [
              { text: "7", why: "That's about $100 ÷ $15. Each shirt also costs you $10." },
              { text: "10", why: "Each sale leaves $5, not $10." },
              { text: "20", why: "$15 − $10 = $5, and $100 ÷ $5 = 20." },
            ],
            answer: 2,
          },
          {
            id: "profit-3",
            prompt: "A business has $50,000 in revenue. Is it doing well?",
            choices: [
              { text: "You can't tell yet", why: "With $60,000 in costs, it's losing money." },
              { text: "Yes, $50,000 is a lot", why: "Costs might be higher." },
              { text: "No, it needs $1 million", why: "A small business can do well with much less." },
            ],
            answer: 0,
          },
          {
            id: "profit-4",
            prompt: "You raise your price from $5 to $6, and still pay $2 for each item. What happens to what's left from each sale?",
            choices: [
              { text: "It stays at $3", why: "The extra dollar goes to you." },
              { text: "It goes from $3 to $4", why: "$6 − $2 = $4. But you may sell fewer." },
              { text: "It doubles", why: "It goes up by $1." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "building-a-personal-financial-plan",
      title: "Building a Personal Financial Plan",
      content: {
        minutes: 5,
        objectives: ["Put the main parts of a financial plan in order", "Write a goal you can check"],
        explanation: [
          "A financial plan is a short list of where you are, where you want to go and what you'll do next. It pulls together everything in this course: a budget, savings, debt, investing, insurance and protection from fraud.",
          "Order helps. For many people it goes like this. Cover needs and minimum payments. Save a starter emergency fund. Get the full employer match, if there is one. Pay off high-rate debt. Build the fund to three to six months of essentials. Then invest more and save for other goals. Your own order may differ.",
          "Make each goal one you can check: an amount, a date and a monthly number. \"Save more\" is a wish. \"Save $1,200 by June, at $100 a month\" is a plan. Look at it a few times a year, and whenever your life changes. A plan that changes is working, not failing.",
        ],
        vocabulary: [
          { term: "Financial plan", meaning: "A list of your goals, and the steps to reach them." },
          { term: "Starter emergency fund", meaning: "A first cushion, often about $500 to $1,000." },
          { term: "Review", meaning: "Checking your plan and adjusting it." },
        ],
        example: {
          title: "Kai's one-page plan",
          body: "Kai is 18 and earns $900 a month. The plan says: keep a $200 cushion in checking. Save $500 for emergencies by May, at $100 a month. Then save $1,500 for a certificate program by next May, at $125 a month. Put 5% in a retirement account. Check credit reports once a year. It fits on one page, and every line can be checked.",
        },
        activity: {
          kind: "sort",
          prompt: "Which usually comes first?",
          buckets: ["Do early", "Can wait"],
          items: [
            { text: "Saving a starter emergency fund", bucket: 0, why: "It keeps a surprise from turning into debt." },
            { text: "Investing in one exciting stock", bucket: 1, why: "Cover the basics first, and spread your money out when you invest." },
            { text: "Making every minimum payment", bucket: 0, why: "Missing one brings fees and hurts your credit." },
            { text: "Saving for a dream vacation in five years", bucket: 1, why: "It's a fine goal, once the basics are in place." },
          ],
        },
        questions: [
          {
            id: "fin-plan-1",
            prompt: "Which goal can you check?",
            choices: [
              { text: "Be better with money", why: "There's nothing to measure." },
              { text: "Save $600 by August, at $75 a month", why: "It has an amount, a date and a monthly number." },
              { text: "Stop buying so much", why: "How much is \"so much\"?" },
            ],
            answer: 1,
          },
          {
            id: "fin-plan-2",
            prompt: "You have $300 saved, a card balance at 26% and a job with a full match. What fits the usual order?",
            choices: [
              { text: "Invest everything in stocks", why: "The card costs more than you could expect to earn." },
              { text: "Pay only the minimum, and buy yourself a new phone", why: "The balance would keep growing." },
              { text: "Get the match, then pay off the card", why: "Keep building a small emergency fund as well." },
            ],
            answer: 2,
          },
          {
            id: "fin-plan-3",
            prompt: "How often should you look at your plan?",
            choices: [
              { text: "A few times a year", why: "A new job, a move or a baby can change everything." },
              { text: "Once, on the day you write it", why: "Life won't stay the same." },
              { text: "Every hour", why: "That's stressful, and little changes in an hour." },
            ],
            answer: 0,
          },
          {
            id: "fin-plan-4",
            prompt: "You planned to save $100 a month, but your hours were cut. What's the best response?",
            choices: [
              { text: "Give up on the plan", why: "One change doesn't end it." },
              { text: "Borrow $100 a month so that you can stick to it", why: "You'd pay interest to save." },
              { text: "Lower the amount and reset the date", why: "Adjusting is part of planning." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "your-financial-future-capstone",
      title: "Your Financial Future Capstone",
      content: {
        minutes: 10,
        objectives: ["Build a full monthly plan for life on your own", "Use what you learned in all six units"],
        explanation: [
          "This is lesson 120, the last stop on the path. You'll build a full monthly plan for someone starting out on their own, then answer ten questions from all six units.",
          "Everything connects. Pay becomes net pay. A budget covers needs and leaves room for savings. Savings keep you out of debt. Good credit makes borrowing cheaper. Investing gives long-term goals time to grow, and insurance protects all of it.",
          "Nobody does this perfectly. Prices rise, jobs change and surprises happen. What helps most is a plan you can adjust, questions you know how to ask, and the habit of checking before you sign, send or spend.",
        ],
        vocabulary: [
          { term: "Net pay", meaning: "What you take home after taxes and other deductions." },
          { term: "Total cost", meaning: "Everything you'll pay, including interest and fees." },
          { term: "Net worth", meaning: "What you own minus what you owe." },
        ],
        example: {
          title: "Meet Alex",
          body: "Alex is 23 and has a $46,000 job. After taxes, health insurance and a retirement contribution that gets the full match, Alex takes home $2,900 a month. Alex shares an apartment, owes $12,000 in student loans and $600 on a credit card, and has $400 in savings. You're building the first real plan.",
        },
        activity: {
          kind: "allocate",
          prompt: "Build Alex's plan. Give all $2,900 a job.",
          income: 2900,
          categories: [
            { name: "Rent and utilities", min: 1100, why: "Alex's half of the rent and utilities is $1,100." },
            { name: "Groceries", min: 340, why: "About $85 a week, or $340 for four weeks." },
            { name: "Car, gas and insurance", min: 420, why: "Gas, insurance and upkeep come to about $420." },
            { name: "Student loan", min: 140, why: "The payment on $12,000 is about $140." },
            { name: "Credit card", min: 200, why: "At least $200, so the card is gone in about three months." },
            { name: "Emergency fund", min: 200, why: "At least $200 a month until it reaches three months of essentials." },
            { name: "Phone and renters insurance", min: 60, why: "$45 for the phone and $15 for renters insurance." },
            { name: "Fun and everything else", min: 0, why: "Nothing is required, but a plan with some fun is easier to keep." },
          ],
        },
        questions: [
          {
            id: "u6-challenge-1",
            prompt: "Alex's salary is $46,000, but only $2,900 a month arrives. What explains the difference?",
            choices: [
              { text: "The bank keeps some of it", why: "Banks may charge fees, but nothing like this." },
              { text: "Taxes and other deductions", why: "Gross pay is about $3,833 a month before they come out." },
              { text: "Alex's employer made a mistake", why: "Check the stub, but a gap like this is normal." },
            ],
            answer: 1,
          },
          {
            id: "u6-challenge-2",
            prompt: "Alex's essentials cost $2,060 a month. How much is a three-month emergency fund?",
            choices: [
              { text: "$2,060", why: "That's one month." },
              { text: "$687", why: "Multiply by 3. Don't divide." },
              { text: "$6,180", why: "$2,060 × 3 = $6,180." },
            ],
            answer: 2,
          },
          {
            id: "u6-challenge-3",
            prompt: "Alex pays off the $600 card. What should happen to the $200 a month that frees up?",
            choices: [
              { text: "It should get a new job", why: "Otherwise it tends to disappear." },
              { text: "Raise the card balance again", why: "That would restart the interest." },
              { text: "Nothing, since the plan is finished", why: "Every dollar still needs a job." },
            ],
            answer: 0,
          },
          {
            id: "u6-challenge-4",
            prompt: "Alex has $400 in savings and $1,800 in a car's value, and owes $12,600. What's Alex's net worth?",
            choices: [
              { text: "$14,800", why: "Debt is subtracted." },
              { text: "$2,200", why: "That's what Alex owns. Take off the debts." },
              { text: "−$10,400", why: "$2,200 − $12,600 = −$10,400. It's common at 23, and each payment raises it." },
            ],
            answer: 2,
          },
          {
            id: "u6-challenge-5",
            prompt: "Alex wants a $9,000 car loan. Which offer costs the least in total, with no fees?",
            choices: [
              { text: "9% APR for 6 years", why: "It has the highest rate and the longest time." },
              { text: "7% APR for 3 years", why: "It has the lowest rate and the shortest time." },
              { text: "7% APR for 6 years", why: "The payment is smaller, but interest runs twice as long." },
            ],
            answer: 1,
          },
          {
            id: "u6-challenge-6",
            prompt: "Alex saves for retirement, 42 years away. Which choice fits best?",
            choices: [
              { text: "A checking account", why: "It would lose buying power as prices rise." },
              { text: "One stock a coworker likes", why: "Too much would depend on one company." },
              { text: "A broad, low-cost fund", why: "Time and spreading out help with the bumps, though losses are still possible." },
            ],
            answer: 2,
          },
          {
            id: "u6-challenge-7",
            prompt: "Someone from \"the IRS\" calls and wants $800 in gift cards today. What should Alex do?",
            choices: [
              { text: "Pay, to avoid arrest", why: "The IRS doesn't take gift cards." },
              { text: "Hang up and report it", why: "It's an imposter scam." },
              { text: "Ask for a discount", why: "Any payment goes to a thief." },
            ],
            answer: 1,
          },
          {
            id: "u6-challenge-8",
            prompt: "A raise moves $1,000 of Alex's pay into a higher bracket. What happens to take-home pay?",
            choices: [
              { text: "It still goes up", why: "Only the $1,000 is taxed at the higher rate." },
              { text: "It goes down", why: "That's the most common tax myth." },
              { text: "It stays exactly the same", why: "Alex keeps most of the extra." },
            ],
            answer: 0,
          },
          {
            id: "u6-challenge-9",
            prompt: "A pipe bursts and ruins Alex's $1,500 laptop and bed. Renters insurance has a $250 deductible. What does it pay?",
            choices: [
              { text: "$1,500", why: "Alex pays the deductible first." },
              { text: "Nothing, since the landlord pays", why: "The landlord's policy covers the building, not Alex's things." },
              { text: "$1,250", why: "$1,500 − $250 = $1,250." },
            ],
            answer: 2,
          },
          {
            id: "u6-challenge-10",
            prompt: "What's the best habit to take from this whole course?",
            choices: [
              { text: "Copy what your friends do with money", why: "Their goals and pay aren't yours." },
              { text: "Never borrow anything, ever", why: "Some borrowing can be worth it." },
              { text: "Memorize this year's tax numbers", why: "They change every year." },
              { text: "Check the full cost first", why: "It works for cards, loans, cars, colleges and nearly everything else." },
            ],
            answer: 3,
          },
        ],
      },
    },
  ],
};
