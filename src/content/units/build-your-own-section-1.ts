import type { Section } from "../schema";

export const section1: Section = {
  title: "Your business, your plan",
  lessons: [
    {
      slug: "introduction-to-entrepreneurship",
      title: "Could You Be the Boss?",
      content: {
        minutes: 4,
        objectives: ["Explain what an entrepreneur does", "Test a business idea before spending much"],
        opening: {
          kind: "scenario",
          prompt: "Everyone loves your homemade hot sauce. A friend says, \"You should sell this!\" What's your first move?",
          choices: [
            { text: "Order 500 bottles", outcome: "You'll be ready if it takes off. If it doesn't, you'll be giving hot sauce to everyone for years." },
            { text: "Make 12 and try to sell them", outcome: "If they sell, make more. If not, you're out the cost of 12." },
            { text: "Design a logo", outcome: "It's fun. It doesn't tell you if anyone will pay." },
          ],
        },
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
        example: { title: "Sami tests before spending", body: "Sami wants to sell custom phone cases and is about to order 200 for $900. Instead, he makes 10 for $60 and offers them at school. Six sell for $15 each, and everyone asks for a clear version. He has made $90 on $60 of cases, and learned what to make next, without risking $900." },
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
      slug: "solo-partners-or-a-company",
      title: "Solo, Partners or a Company",
      content: {
        minutes: 4,
        objectives: ["Compare four ways to set up a business", "Explain what liability means for an owner"],
        opening: {
          kind: "scenario",
          prompt: "You and your best friend start washing cars together. No paperwork, just a handshake. He dents a customer's car: $1,800. Who owes it?",
          choices: [
            { text: "He does, he dented it", outcome: "Not only him. In a partnership, the customer can come after either of you." },
            { text: "Both of us", outcome: "Right. By working together for profit, you may have formed a partnership without knowing it." },
            { text: "The business", outcome: "Only if you set up a company that's separate from you. A handshake doesn't do that." },
          ],
        },
        explanation: [
          "Start selling by yourself, and you're a sole proprietor. There's almost no paperwork, and you keep all of the profit. But you and the business are the same in the eyes of the law. If it owes money or gets sued, your own savings are on the line.",
          "Two or more owners make a partnership. You share the work, the money and usually the blame: each of you can owe the full debt. Put it in writing: who does what, how you split profit, and what happens if someone leaves.",
          "An LLC, or limited liability company, is separate from you. If it fails, you usually lose only what you put in, though not if you signed for a loan yourself or hurt someone. It costs a state fee and some paperwork. A corporation goes further: it can sell shares, and it has more rules and its own taxes. Many people start alone and change later.",
        ],
        vocabulary: [
          { term: "Sole proprietor", meaning: "One person who owns a business that isn't legally separate from them." },
          { term: "Partnership", meaning: "A business owned by two or more people who share profit and debts." },
          { term: "LLC", meaning: "A company that's legally separate from its owners, which limits what they can lose." },
          { term: "Corporation", meaning: "A company that's separate from its owners and can sell shares." },
        ],
        example: { title: "Same lawsuit, two owners", body: "Two dog walkers are each sued for $30,000 after a dog runs into traffic. Bo is a sole proprietor, so his savings and car could go toward it. Cat has an LLC with $4,000 in it. Most of her own savings are protected, but she was holding the leash, so she might still be sued herself. Insurance would have helped both of them." },
        activity: {
          kind: "sort",
          prompt: "Which setup is it?",
          buckets: ["Sole proprietor", "Partnership", "LLC or corporation"],
          items: [
            { text: "You tutor on your own and never filed any papers", bucket: 0, why: "That's how most one-person businesses begin." },
            { text: "Three friends split the profit from a band, with no company", bucket: 1, why: "Each of them can owe the band's debts." },
            { text: "The business can owe money that its owner doesn't", bucket: 2, why: "It's separate from the person." },
            { text: "It sells shares to thousands of strangers", bucket: 2, why: "That's a corporation." },
            { text: "One owner, all of the profit and all of the risk", bucket: 0, why: "Simple, with nothing between you and a lawsuit." },
          ],
        },
        questions: [
          {
            id: "setup-1",
            prompt: "Your partner buys a $3,000 mower for the business and disappears. Who can the store ask to pay?",
            choices: [
              { text: "Nobody", why: "The debt is real." },
              { text: "You", why: "In a partnership, each partner can owe all of it." },
              { text: "Only the partner who left", why: "They'd go after whoever they can find." },
            ],
            answer: 1,
          },
          {
            id: "setup-2",
            prompt: "What's the main reason to form an LLC?",
            choices: [
              { text: "To help protect your own savings from the business's debts", why: "It's a legal wall, though it has gaps." },
              { text: "To stop paying taxes", why: "The profit is still taxed." },
              { text: "To get customers", why: "They rarely check." },
            ],
            answer: 0,
          },
          {
            id: "setup-3",
            prompt: "You babysit on weekends. What are you already?",
            choices: [
              { text: "A corporation", why: "You'd have to file papers for that." },
              { text: "Nothing, it's too small", why: "Size doesn't matter." },
              { text: "A sole proprietor", why: "Working for yourself for profit is enough." },
            ],
            answer: 2,
          },
          {
            id: "setup-4",
            prompt: "Two friends agree out loud to split profit \"fairly.\" What should they do?",
            choices: [
              { text: "Trust each other", why: "You can trust someone and still remember things differently." },
              { text: "Write down the split and what happens if one quits", why: "It protects the friendship as well." },
              { text: "Decide after the first big payday", why: "That's when it's hardest to agree." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "revenue-costs-and-profit",
      title: "Did the Stand Make Money?",
      content: {
        minutes: 6,
        objectives: ["Work out profit", "Find a break-even point"],
        opening: {
          kind: "scenario",
          prompt: "Your taco stand took in $400 on Saturday. Your friend yells, \"We're rich!\" What do you ask?",
          choices: [
            { text: "\"How do we split it?\"", outcome: "Slow down. You haven't paid for the meat yet." },
            { text: "\"What did we spend?\"", outcome: "That's the question. $400 came in, but some of it was never yours." },
            { text: "\"How many hours did we work?\"", outcome: "Good one too. $60 of profit for 12 hours is $5 an hour." },
          ],
        },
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
        warmUp: {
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
        example: { title: "Bake sale math", body: "Rosie rents a table for $45 and sells brownies at $3 each. Each one costs her $1.20 to make, so she has $1.80 left from each. She breaks even at $45 ÷ $1.80 = 25 brownies. She sells 60, so revenue is $180. Costs are $45 + $72 = $117, and profit is $63." },
        activity: {
          kind: "dial",
          prompt: "Run the taco stand for a day",
          sliders: [
            { name: "Hours you're open", unit: "hours", max: 10, step: 1, start: 0 },
            { name: "Hours a helper works", unit: "hours", max: 8, step: 1, start: 0 },
          ],
          lines: [
            { name: "Sales, at $4 a taco", unit: "cents", per: [40, 20] },
            { name: "Ingredients, $1.50 a taco", unit: "cents", per: [-15, -7.5] },
            { name: "Helper's pay, $15 an hour", unit: "cents", per: [0, -15] },
            { name: "Stand rental for the day", unit: "cents", base: -75, per: [0, 0] },
            { name: "Profit", unit: "cents", base: -75, per: [25, -2.5] },
          ],
          rounds: [
            {
              text: "You sell 10 tacos an hour. How many hours until you break even, working alone?",
              goals: [
                { on: "Hours a helper works", max: { at: 0, no: "Work alone for this one." } },
                {
                  on: "Profit",
                  min: { at: 0, no: "You're still losing money. Stay open longer." },
                  max: { at: 0, no: "You're past break-even. Try fewer hours." },
                },
              ],
              why: "You keep $2.50 a taco, or $25 an hour. $75 ÷ $25 = 3 hours, and the rental is paid off.",
            },
            {
              text: "Make at least $100 of profit in as few hours as you can, still alone.",
              goals: [
                { on: "Hours a helper works", max: { at: 0, no: "Work alone for this one." } },
                { on: "Profit", min: { at: 100, no: "Look at the last line. Profit is under $100." } },
                { on: "Hours you're open", max: { at: 7, no: "That's enough profit, but fewer hours would do it." } },
              ],
              why: "Seven hours gives $280 of sales but only $100 of profit.",
            },
            {
              text: "You're open 8 hours. A helper would sell 5 more tacos an hour. Find the most profit you can make.",
              goals: [
                {
                  on: "Hours you're open",
                  min: { at: 8, no: "Set your hours to 8." },
                  max: { at: 8, no: "Set your hours to 8." },
                },
                { on: "Profit", min: { at: 125, no: "Watch profit, not sales. You can do better than this." } },
              ],
              why: "The helper raises sales by $20 an hour but costs $22.50 in pay and ingredients. More sales, less profit.",
            },
          ],
          ending: "Sales are easy to cheer for. Profit is what you keep. Check it before you hire, open longer or cut your price.",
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
      slug: "what-a-business-owes-and-insures",
      title: "What a Business Owes and Insures",
      content: {
        minutes: 5,
        objectives: ["Set aside money for taxes from your own business", "Pick insurance and permits a small business needs"],
        opening: {
          kind: "scenario",
          prompt: "Your dog-walking business made $3,000 this year. In March your brother asks, \"Did you save some for taxes?\" Well?",
          choices: [
            { text: "\"What taxes?\"", outcome: "Nobody took them out for you. You could owe several hundred dollars." },
            { text: "\"I put away a quarter of it.\"", outcome: "You're ready. If you owe less, you keep the rest." },
            { text: "\"It was all cash, so it doesn't count.\"", outcome: "Cash counts. Hiding it is tax fraud." },
          ],
        },
        explanation: [
          "An employer pays half of your Social Security and Medicare taxes and sends in the rest. When you're your own boss, you pay both halves. That's self-employment tax: 15.3%, which comes to about 14% of your profit after an adjustment. You generally owe it once your profit reaches $400 in a year, even if you owe no income tax.",
          "Tax is on profit, not sales, so write down every cost and keep receipts. A simple habit is to move 25% to 30% of profit into savings each time you're paid. If you'll owe $1,000 or more, the IRS generally wants payments four times a year. You may have to collect sales tax for your state as well.",
          "Then ask what could sink you. General liability insurance pays if you hurt someone or damage their things. Your own car or renters policy often doesn't cover business use, so ask. If you hire someone, you'll usually need workers' compensation. Food, child care and hair often need a license or permit. Your city or state website lists them.",
        ],
        vocabulary: [
          { term: "Self-employment tax", meaning: "Social Security and Medicare tax for people who work for themselves." },
          { term: "Estimated tax", meaning: "Tax payments you send in during the year when nobody withholds them for you." },
          { term: "General liability insurance", meaning: "Coverage for harm a business does to other people or their things." },
          { term: "Permit", meaning: "Permission from a government to do something, such as selling food." },
        ],
        example: { title: "Gia's cleaning business", body: "Gia takes in $6,000 and spends $1,000 on supplies, so her profit is $5,000. Self-employment tax is about $700. She had moved 25% of her profit into savings, or $1,250. She pays the tax and keeps the other $550. When she breaks a $900 vase, her liability policy pays all but $250." },
        activity: {
          kind: "dial",
          prompt: "Set money aside before you spend it",
          sliders: [
            { name: "Money customers paid you", unit: "dollars", max: 2000, step: 100, start: 0 },
            { name: "Costs you wrote down", unit: "dollars", max: 1000, step: 50, start: 0 },
          ],
          lines: [
            { name: "Profit", unit: "dollars", per: [1, -1] },
            { name: "Self-employment tax, about 14%", unit: "dollars", per: [0.14, -0.14] },
            { name: "Set aside for all taxes, 25%", unit: "cents", per: [0.25, -0.25] },
            { name: "Safe to use", unit: "cents", per: [0.75, -0.75] },
          ],
          rounds: [
            {
              text: "Customers paid you $1,200. Your profit was exactly $1,000. What were your costs?",
              goals: [
                {
                  on: "Money customers paid you",
                  min: { at: 1200, no: "Set the money from customers to $1,200." },
                  max: { at: 1200, no: "Set the money from customers to $1,200." },
                },
                {
                  on: "Profit",
                  min: { at: 1000, no: "Profit is under $1,000." },
                  max: { at: 1000, no: "Profit is over $1,000." },
                },
              ],
              why: "$1,200 − $200 of costs = $1,000. You'd set aside $250 of it.",
            },
            {
              text: "Costs stay at $200. How much must customers pay so that $900 is safe to use?",
              goals: [
                {
                  on: "Costs you wrote down",
                  min: { at: 200, no: "Keep costs at $200." },
                  max: { at: 200, no: "Keep costs at $200." },
                },
                { on: "Safe to use", min: { at: 900, no: "Less than $900 is safe to use." } },
                { on: "Money customers paid you", max: { at: 1400, no: "That's more than you need." } },
              ],
              why: "You need $1,400. After $200 of costs and $300 for taxes, $900 is yours.",
            },
            {
              text: "You find receipts for $400 more in costs you already paid. Add them, and leave the $1,400 alone.",
              goals: [
                {
                  on: "Money customers paid you",
                  min: { at: 1400, no: "Keep it at $1,400." },
                  max: { at: 1400, no: "Keep it at $1,400." },
                },
                {
                  on: "Costs you wrote down",
                  min: { at: 600, no: "Your costs are $200 plus $400." },
                  max: { at: 600, no: "Your costs are $200 plus $400." },
                },
              ],
              why: "The amount to set aside fell from $300 to $200. Those receipts were worth about $100.",
            },
          ],
          ending: "When you're the boss, nobody takes taxes out for you. Move the money the day you're paid, and keep every receipt.",
        },
        questions: [
          {
            id: "owes-1",
            prompt: "You took in $2,000 and spent $500 on supplies. What amount is taxed?",
            choices: [
              { text: "$2,000", why: "You can take away what you spent on the business." },
              { text: "$1,500", why: "Tax is on profit." },
              { text: "$500", why: "That's your cost." },
            ],
            answer: 1,
          },
          {
            id: "owes-2",
            prompt: "Your profit from lawn care was $650, your only income this year. What's true?",
            choices: [
              { text: "You generally have to file and pay self-employment tax", why: "It starts at $400 of profit." },
              { text: "You owe nothing, because you're a teen", why: "Age doesn't matter for this tax." },
              { text: "Your customers pay it", why: "Nobody withholds it for you." },
            ],
            answer: 0,
          },
          {
            id: "owes-3",
            prompt: "You deliver cakes in your own car and crash. What might go wrong?",
            choices: [
              { text: "Nothing, your car is insured", why: "Many personal policies leave out business use." },
              { text: "You'll lose your license", why: "Not for delivering cakes." },
              { text: "Your personal policy may not pay", why: "Ask your insurer before you start." },
            ],
            answer: 2,
          },
          {
            id: "owes-4",
            prompt: "You want to sell homemade cookies. What should you check first?",
            choices: [
              { text: "Your state's rules for home-baked food", why: "Many states allow it, with a permit or a label." },
              { text: "What your logo looks like", why: "It can wait." },
              { text: "If a big company sells cookies", why: "They do, and you still can." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "building-a-personal-financial-plan",
      title: "Write Your Own Money Plan",
      content: {
        minutes: 5,
        objectives: ["Put the main parts of a financial plan in order", "Write a goal you can check"],
        opening: {
          kind: "scenario",
          prompt: "It's one year from today. What do you want to be true about your money?",
          choices: [
            { text: "I have $500 for emergencies", outcome: "That's about $42 a month. You can start this week." },
            { text: "I don't owe anyone anything", outcome: "List what you owe today. The highest rate goes first." },
            { text: "I know where it all goes", outcome: "That may be the best one. Everything else gets easier once you know." },
          ],
        },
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
        example: { title: "Kai's one-page plan", body: "Kai is 18 and earns $900 a month. The plan says: keep a $200 cushion in checking. Save $500 for emergencies by May, at $100 a month. Then save $1,500 for a certificate program by next May, at $125 a month. Put 5% in a retirement account. Check credit reports once a year. It fits on one page, and every line can be checked." },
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
      title: "Capstone: One Year in Pennywood",
      content: {
        minutes: 10,
        objectives: ["Build a full monthly plan for life on your own", "Use what you learned in every unit"],
        explanation: [
          "This is the last stop on the path. You'll build a full monthly plan for someone starting out on their own, then answer ten questions from every unit.",
          "Everything connects. Pay becomes net pay. A budget covers needs and leaves room for savings. Savings keep you out of debt. Good credit makes borrowing cheaper. Investing gives long-term goals time to grow, and insurance protects all of it.",
          "Nobody does this perfectly. Prices rise, jobs change and surprises happen. What helps most is a plan you can adjust, questions you know how to ask, and the habit of checking before you sign, send or spend.",
        ],
        vocabulary: [
          { term: "Net pay", meaning: "What you take home after taxes and other deductions." },
          { term: "Total cost", meaning: "Everything you'll pay, including interest and fees." },
          { term: "Net worth", meaning: "What you own minus what you owe." },
        ],
        example: { title: "Meet Alex", body: "Alex is 23 and has a $46,000 job. After taxes, health insurance and a retirement contribution that gets the full match, Alex takes home $2,900 a month. Alex shares an apartment, owes $12,000 in student loans and $600 on a credit card, and has $400 in savings. You're building the first real plan." },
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
              { text: "Check the full cost first", why: "It works for cards, loans, cars, colleges and nearly everything else." },
              { text: "Memorize this year's tax numbers", why: "They change every year." },
              { text: "Never borrow anything, ever", why: "Some borrowing can be worth it." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
};
