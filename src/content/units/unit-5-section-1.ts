import type { Section } from "../schema";

export const section1: Section = {
  title: "How taxes work",
  lessons: [
    {
      slug: "what-are-taxes",
      title: "What Are Taxes?",
      content: {
        minutes: 4,
        objectives: ["Explain what a tax is", "Name taxes you already pay"],
        explanation: [
          "A tax is money that people and businesses are required to pay to a government. You don't get a specific item back for it, the way you do at a store. Instead, it's pooled to pay for things many people share.",
          "You probably pay some already. Sales tax is added when you buy things in most states. Excise tax is built into the price of certain items, such as gas. Once you earn money, you may pay income tax, and payroll tax comes out of most paychecks. People who own homes pay property tax.",
          "Sales tax is a percent of the price. At 6%, a $50 jacket has $50 × 0.06 = $3 of tax, so you pay $53. The rate depends on where you are, and some places don't tax things like groceries.",
        ],
        vocabulary: [
          { term: "Tax", meaning: "Money the government requires people and businesses to pay." },
          { term: "Sales tax", meaning: "A percent added to the price when you buy something." },
          { term: "Excise tax", meaning: "A tax on a certain product, often included in the price." },
        ],
        example: {
          title: "Kayla's $40 isn't enough",
          body: "Kayla has $40 and picks out a $38 sweatshirt. At the register, 7% sales tax adds $2.66, and the total is $40.66. She's 66 cents short. Next time she adds the tax in her head: about 10% is $3.80, so 7% is a bit less than that.",
        },
        activity: {
          kind: "sort",
          prompt: "Which tax is it?",
          buckets: ["Sales tax", "Income tax", "Property tax"],
          items: [
            { text: "$1.20 is added when you buy a $20 book", bucket: 0, why: "It's a percent of a purchase." },
            { text: "Money is taken from your paycheck based on what you earn", bucket: 1, why: "Income tax depends on your earnings." },
            { text: "A homeowner pays the county every year", bucket: 2, why: "It's based on what the home is worth." },
            { text: "A $900 laptop costs $954 at the register", bucket: 0, why: "The extra $54 is 6% of the price." },
          ],
        },
        questions: [
          {
            id: "taxes-1",
            prompt: "What makes a tax different from a price?",
            choices: [
              { text: "It's always a smaller amount", why: "Some tax bills are large." },
              { text: "You must pay it, and it goes toward shared services", why: "You aren't buying one specific thing." },
              { text: "You can return it for a refund at the store", why: "It isn't a purchase." },
            ],
            answer: 1,
          },
          {
            id: "taxes-2",
            prompt: "Shoes cost $80, and sales tax is 5%. What do you pay?",
            choices: [
              { text: "$80.05", why: "That adds 5 cents. The tax is 5 percent." },
              { text: "$85", why: "That adds $5. 5% of $80 is $4." },
              { text: "$84", why: "$80 × 0.05 = $4, and $80 + $4 = $84." },
            ],
            answer: 2,
          },
          {
            id: "taxes-3",
            prompt: "Which tax is often already included in the price you see?",
            choices: [
              { text: "The excise tax on gas", why: "The price on the sign includes it." },
              { text: "Sales tax on a T-shirt", why: "In most places it's added at the register." },
              { text: "Income tax on a paycheck", why: "That has nothing to do with a price tag." },
            ],
            answer: 0,
          },
          {
            id: "taxes-4",
            prompt: "Who can owe taxes?",
            choices: [
              { text: "Only adults with full-time jobs", why: "Teens pay sales tax, and some pay income tax." },
              { text: "Only people who own a home", why: "That's just property tax." },
              { text: "People of any age, and businesses", why: "It depends on what you buy, earn and own." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "why-do-governments-collect-taxes",
      title: "Why Do Governments Collect Taxes?",
      content: {
        minutes: 4,
        objectives: ["Name things that taxes pay for", "Explain why some services are paid for together"],
        explanation: [
          "Taxes pay for things that are hard to sell to one person at a time. A fire department protects the whole street. A road is useful to everyone who drives, bikes or gets a delivery on it.",
          "At the federal level, the biggest shares go to Social Security, health programs such as Medicare and Medicaid, defense, and interest on the national debt. State and local taxes pay for much of what you see every day, such as public schools, roads, police and parks.",
          "Taxes can also shape choices. A tax on cigarettes makes them cost more, and a credit for college can make it cost less. People disagree about how much to tax and what to spend it on. Voters have a say by choosing who makes those decisions.",
        ],
        vocabulary: [
          { term: "Public goods", meaning: "Things everyone can use, such as roads and street lights." },
          { term: "Government budget", meaning: "A plan for what a government collects and spends." },
          { term: "Deficit", meaning: "When a government spends more than it takes in." },
        ],
        example: {
          title: "Before first period",
          body: "Luis wakes up and drinks tap water. He walks down a lit, paved street, crosses at a traffic signal and gets on a school bus. A city park is on the way. Before class even starts, he's used at least six things that taxes help pay for.",
        },
        activity: {
          kind: "sort",
          prompt: "Usually paid for by taxes?",
          buckets: ["Mostly taxes", "Mostly customers"],
          items: [
            { text: "A public high school", bucket: 0, why: "State and local taxes pay for most of it." },
            { text: "A movie theater", bucket: 1, why: "It lives on tickets and popcorn." },
            { text: "The fire department", bucket: 0, why: "Protecting everyone is hard to sell to one person at a time." },
            { text: "A gym you join for $25 a month", bucket: 1, why: "Members pay for it." },
          ],
        },
        questions: [
          {
            id: "why-taxes-1",
            prompt: "Why are street lights paid for with taxes?",
            choices: [
              { text: "They're too cheap for a company to sell", why: "Cost isn't the reason." },
              { text: "Everyone nearby benefits, whether or not they'd pay", why: "It would be hard to charge each person." },
              { text: "The law bans private lights", why: "You can put up your own." },
            ],
            answer: 1,
          },
          {
            id: "why-taxes-2",
            prompt: "Which is one of the largest parts of federal spending?",
            choices: [
              { text: "Social Security", why: "It pays benefits to retired and disabled people, and to some families." },
              { text: "National parks", why: "They're a small part of the budget." },
              { text: "Space exploration", why: "It gets a lot of attention, but a small share of the money." },
            ],
            answer: 0,
          },
          {
            id: "why-taxes-3",
            prompt: "A state adds $1 to the tax on a pack of cigarettes. Besides raising money, what might the goal be?",
            choices: [
              { text: "To make cigarettes more popular", why: "A higher price usually does the opposite." },
              { text: "To help stores sell more", why: "Sales usually fall." },
              { text: "To get people to smoke less", why: "Taxes can shape behavior." },
            ],
            answer: 2,
          },
          {
            id: "why-taxes-4",
            prompt: "A city wants to fix its roads but not raise taxes. What would it have to do?",
            choices: [
              { text: "Nothing, because roads fix themselves", why: "Repairs cost money." },
              { text: "Spend less on something else, or borrow", why: "Every budget has trade-offs, just like yours." },
              { text: "Print its own money", why: "Cities can't do that." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "federal-vs-state-taxes",
      title: "Federal vs. State Taxes",
      content: {
        minutes: 4,
        objectives: ["Tell federal, state and local taxes apart", "Explain why the same pay goes further in some places"],
        explanation: [
          "You can owe taxes to more than one government at a time. The federal government collects income tax everywhere in the country, through an agency called the IRS. States and cities set their own taxes on top of that.",
          "States make very different choices. Several, including Texas and Florida, don't tax wages at all. Others charge everyone one flat rate, and some have rates that rise with income. A few states have no statewide sales tax. States with low taxes of one kind often rely more on another.",
          "This matters when you compare places to live or work. A job that pays $50,000 may leave you with more to spend in one state than in another. Look at taxes along with rent and other costs. If you live in one state and work in another, you may have to deal with both.",
        ],
        vocabulary: [
          { term: "IRS", meaning: "The Internal Revenue Service, which collects federal taxes." },
          { term: "Flat tax", meaning: "One tax rate for everyone." },
          { term: "Local tax", meaning: "A tax set by a city, county or school district." },
        ],
        example: {
          title: "Same offer, two states",
          body: "Dee has two $40,000 job offers. One is in a state with no income tax, and the other is in a state that takes a flat 5% of her pay, or $2,000. But rent in the first city is $250 a month higher, which is $3,000 a year. The state with the income tax leaves her $1,000 ahead.",
        },
        activity: {
          kind: "sort",
          prompt: "Who usually collects it?",
          buckets: ["Federal", "State", "Local"],
          items: [
            { text: "Income tax that goes to the IRS", bucket: 0, why: "The IRS is a federal agency." },
            { text: "Property tax for a town's schools", bucket: 2, why: "Cities, counties and school districts usually collect it." },
            { text: "Income tax that Virginia charges on wages", bucket: 1, why: "Each state sets its own." },
            { text: "Social Security tax", bucket: 0, why: "It's a national program." },
          ],
        },
        questions: [
          {
            id: "fed-state-1",
            prompt: "You move to a state with no income tax. Which tax do you still owe on your wages?",
            choices: [
              { text: "None at all", why: "Federal taxes follow you to every state." },
              { text: "Federal income tax", why: "You may owe it wherever you live in the US, depending on your income." },
              { text: "Your old state's tax forever", why: "It usually ends once you no longer live or work there." },
            ],
            answer: 1,
          },
          {
            id: "fed-state-2",
            prompt: "A state takes a flat 4% of income. How much is that on $30,000?",
            choices: [
              { text: "$1,200", why: "$30,000 × 0.04 = $1,200." },
              { text: "$120", why: "That's 0.4%." },
              { text: "$12,000", why: "That's 40%." },
            ],
            answer: 0,
          },
          {
            id: "fed-state-3",
            prompt: "Why might a state without an income tax have a higher sales tax?",
            choices: [
              { text: "The federal government requires it", why: "States choose for themselves." },
              { text: "To make up for lower prices", why: "Prices don't decide the tax." },
              { text: "It still needs money for services", why: "Schools and roads have to be paid for somehow." },
            ],
            answer: 2,
          },
          {
            id: "fed-state-4",
            prompt: "You're comparing jobs in two states. What gives the fairest comparison?",
            choices: [
              { text: "The salary by itself", why: "The same salary can go much further in one place." },
              { text: "Which state is larger", why: "Size doesn't tell you what you'll keep." },
              { text: "What's left after taxes and living costs", why: "That's what you can really use." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "what-is-income-tax",
      title: "What Is Income Tax?",
      content: {
        minutes: 4,
        objectives: ["Explain which income is taxed", "Work out taxable income"],
        explanation: [
          "Income tax is a tax on money you earn or receive, such as wages, tips, interest and profit from a business. Most gifts and most scholarships used for tuition aren't taxed.",
          "You aren't taxed on all of it. First you subtract a deduction. For 2026, the standard deduction for a single person is $16,100. What's left is your taxable income. If you earn $25,000, your taxable income is $25,000 − $16,100 = $8,900.",
          "If someone such as a parent claims you as a dependent, your deduction can be smaller. For wages, though, it still covers up to the same $16,100. So many students with part-time jobs owe no federal income tax. The amount changes every year, so look up the current one at IRS.gov.",
        ],
        vocabulary: [
          { term: "Income tax", meaning: "A tax on money you earn or receive." },
          { term: "Standard deduction", meaning: "A set amount of income that isn't taxed." },
          { term: "Taxable income", meaning: "The part of your income that's taxed." },
          { term: "Dependent", meaning: "Someone another person supports and claims on their taxes." },
        ],
        example: {
          title: "Aiden's first year of work",
          body: "Aiden, 17, earned $6,000 at a grocery store in 2026. His parents claim him as a dependent. His standard deduction covers all of his wages, so his taxable income is $0 and he owes no federal income tax. But $300 was taken out of his checks during the year. He has to file a return to get it back.",
        },
        activity: {
          kind: "sort",
          prompt: "Is it usually taxed as income?",
          buckets: ["Usually taxed", "Usually not taxed"],
          items: [
            { text: "Tips from waiting tables", bucket: 0, why: "Tips are income. You have to report them, even though special rules can lower the tax." },
            { text: "$50 from your grandmother for your birthday", bucket: 1, why: "Gifts usually aren't income to the person who gets them." },
            { text: "Interest from a savings account", bucket: 0, why: "It counts, even if it's only a few dollars." },
            { text: "A scholarship that pays your tuition", bucket: 1, why: "It usually isn't taxed if you're earning a degree and use it for tuition and fees." },
          ],
        },
        questions: [
          {
            id: "income-tax-1",
            prompt: "You earn $20,000 in 2026 and take the $16,100 standard deduction. What's your taxable income?",
            choices: [
              { text: "$3,900", why: "$20,000 − $16,100 = $3,900." },
              { text: "$20,000", why: "Take off the deduction first." },
              { text: "$36,100", why: "Subtract the deduction. Don't add it." },
            ],
            answer: 0,
          },
          {
            id: "income-tax-2",
            prompt: "Why do many teens with part-time jobs owe no federal income tax?",
            choices: [
              { text: "People under 18 are never taxed", why: "Age alone doesn't excuse you." },
              { text: "Employers pay it for them", why: "They send in money taken from your pay." },
              { text: "They earn less than the standard deduction", why: "Their taxable income is zero." },
            ],
            answer: 2,
          },
          {
            id: "income-tax-3",
            prompt: "You made $700 mowing lawns, paid in cash. Is it income?",
            choices: [
              { text: "No, because it was cash", why: "How you're paid doesn't matter." },
              { text: "Yes, and you may have to report it", why: "If you earn $400 or more working for yourself, you generally have to file." },
              { text: "No, because you're a student", why: "Being a student doesn't change that." },
            ],
            answer: 1,
          },
          {
            id: "income-tax-4",
            prompt: "Money was taken from your checks for federal income tax, but you owe none. How do you get it back?",
            choices: [
              { text: "It comes back by itself on your birthday", why: "Nobody sends it unless you ask." },
              { text: "Ask your manager for cash", why: "The money has already gone to the IRS." },
              { text: "File a tax return", why: "That's how you ask for a refund." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "understanding-tax-brackets",
      title: "Understanding Tax Brackets",
      content: {
        minutes: 5,
        objectives: ["Explain how tax brackets work", "Correct a common myth about raises"],
        explanation: [
          "Federal income tax is charged in layers called brackets. Picture buckets that fill one at a time. The money in the first bucket is taxed at the lowest rate. Only the money that spills into the next one is taxed at the next rate.",
          "For a single person in 2026, the first $12,400 of taxable income is taxed at 10%. The part from there to $50,400 is taxed at 12%. The next part is taxed at 22%, and the rates keep going up to 37%. The limits change every year.",
          "So moving into a higher bracket doesn't raise the tax on your lower layers, and a raise won't lower your take-home pay because of brackets. Your marginal rate is the rate on your last dollar. Your effective rate is your total tax divided by your income, and it's always lower if you're in more than one bracket.",
        ],
        vocabulary: [
          { term: "Tax bracket", meaning: "A range of income that's taxed at one rate." },
          { term: "Marginal rate", meaning: "The rate on your next dollar of income." },
          { term: "Effective rate", meaning: "Your total tax divided by your total income." },
        ],
        example: {
          title: "Two layers for Bianca",
          body: "Bianca has $20,000 of taxable income in 2026. The first $12,400 is taxed at 10%, which is $1,240. The other $7,600 is taxed at 12%, which is $912. Her tax is $2,152. If all of it had been taxed at 12%, she'd owe $2,400, but that isn't how it works.",
        },
        activity: {
          kind: "sort",
          prompt: "Myth or fact?",
          buckets: ["Fact", "Myth"],
          items: [
            { text: "A raise that puts you in a higher bracket can leave you with less pay", bucket: 1, why: "Only the dollars above the line are taxed at the higher rate." },
            { text: "Your first dollars of taxable income are taxed at the lowest rate", bucket: 0, why: "Everyone fills the lowest bracket first." },
            { text: "If you're \"in the 22% bracket,\" you pay 22% of everything", bucket: 1, why: "You pay 10% and 12% on the lower layers." },
            { text: "Bracket limits usually change each year", bucket: 0, why: "They're adjusted as prices rise." },
          ],
        },
        questions: [
          {
            id: "brackets-1",
            prompt: "In a made-up system, the first $10,000 is taxed at 10% and anything above it at 20%. What's the tax on $15,000?",
            choices: [
              { text: "$3,000", why: "That taxes all of it at 20%." },
              { text: "$2,000", why: "$1,000 on the first $10,000, and $1,000 on the next $5,000." },
              { text: "$1,500", why: "That taxes all of it at 10%." },
            ],
            answer: 1,
          },
          {
            id: "brackets-2",
            prompt: "Your raise moves $500 of your income into the 22% bracket. How much more federal income tax is that $500?",
            choices: [
              { text: "$110", why: "$500 × 0.22 = $110. You keep the other $390, before other taxes." },
              { text: "$500", why: "You'd never lose the whole raise to this tax." },
              { text: "22% of your whole salary", why: "Only the $500 is taxed at that rate." },
            ],
            answer: 0,
          },
          {
            id: "brackets-3",
            prompt: "What's your marginal tax rate?",
            choices: [
              { text: "The average rate on all your income", why: "That's the effective rate." },
              { text: "The rate your employer pays", why: "It's about your own income." },
              { text: "The rate on your next dollar", why: "It tells you what you'd keep from extra pay." },
            ],
            answer: 2,
          },
          {
            id: "brackets-4",
            prompt: "A friend turns down a raise \"because of tax brackets.\" What would you say?",
            choices: [
              { text: "Good idea, since it saves money", why: "It costs your friend money." },
              { text: "You'd still take home more", why: "Only the extra dollars are taxed at the higher rate. A raise can affect some benefits, but brackets alone never cost you." },
              { text: "Ask to be paid in gift cards", why: "Those count as income too." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u5c1-1",
      prompt: "A $60 game has 8% sales tax. What's the total?",
      choices: [
        { text: "$60.08", why: "That adds 8 cents." },
        { text: "$64.80", why: "$60 × 0.08 = $4.80." },
        { text: "$68", why: "That adds $8. 8% of $60 is $4.80." },
      ],
      answer: 1,
    },
    {
      id: "u5c1-2",
      prompt: "Which is mainly paid for by state and local taxes?",
      choices: [
        { text: "The US Army", why: "That's federal." },
        { text: "A shopping mall", why: "Its owners and customers pay for it." },
        { text: "Public schools", why: "States and local districts pay for most of the cost." },
      ],
      answer: 2,
    },
    {
      id: "u5c1-3",
      prompt: "Which agency collects federal income tax?",
      choices: [
        { text: "The IRS", why: "It stands for Internal Revenue Service." },
        { text: "The FDIC", why: "It insures bank deposits." },
        { text: "Your state's tax department", why: "That one collects state taxes." },
      ],
      answer: 0,
    },
    {
      id: "u5c1-4",
      prompt: "You earn $22,100 in 2026 with a $16,100 standard deduction. What's your taxable income?",
      choices: [
        { text: "$22,100", why: "Take off the deduction first." },
        { text: "$38,200", why: "That adds it." },
        { text: "$6,000", why: "$22,100 − $16,100 = $6,000." },
      ],
      answer: 2,
    },
    {
      id: "u5c1-5",
      prompt: "In 2026 the first bracket is 10%. What's the federal income tax on $6,000 of taxable income?",
      choices: [
        { text: "$60", why: "That's 1%." },
        { text: "$600", why: "$6,000 × 0.10 = $600." },
        { text: "$2,210", why: "That's 10% of the income before the deduction." },
      ],
      answer: 1,
    },
    {
      id: "u5c1-6",
      prompt: "How are people in a higher bracket taxed?",
      choices: [
        { text: "Only the income above the line gets the higher rate", why: "The lower layers are taxed the same as before." },
        { text: "All of their income gets the higher rate", why: "That's the most common myth." },
        { text: "They pay the same total as everyone", why: "They pay more in total." },
      ],
      answer: 0,
    },
    {
      id: "u5c1-7",
      prompt: "Two states offer you the same salary. Why might your take-home pay differ?",
      choices: [
        { text: "Federal tax rates differ by state", why: "They're the same in every state." },
        { text: "States set their own income taxes", why: "Some have none." },
        { text: "Employers choose your tax rate", why: "Governments set the rates." },
      ],
      answer: 1,
    },
    {
      id: "u5c1-8",
      prompt: "Which of these usually isn't taxed as income?",
      choices: [
        { text: "Wages from a summer job", why: "Wages are income." },
        { text: "Money you earn tutoring", why: "It counts, even if it's paid in cash." },
        { text: "A birthday gift from an aunt", why: "Gifts usually aren't income to the person who gets them." },
      ],
      answer: 2,
    },
    {
      id: "u5c1-9",
      prompt: "In a made-up system, the first $20,000 is taxed at 10% and the rest at 15%. What's the tax on $30,000?",
      choices: [
        { text: "$3,500", why: "$2,000 on the first part, and $1,500 on the next $10,000." },
        { text: "$4,500", why: "That taxes all of it at 15%." },
        { text: "$3,000", why: "That taxes all of it at 10%." },
      ],
      answer: 0,
    },
    {
      id: "u5c1-10",
      prompt: "What's one reason governments tax some products more than others?",
      choices: [
        { text: "To make them easier to find", why: "Taxes don't do that." },
        { text: "To make sure they sell out", why: "Higher prices usually cut sales." },
        { text: "To discourage people from buying them", why: "Cigarettes are one example." },
      ],
      answer: 2,
    },
  ],
};
