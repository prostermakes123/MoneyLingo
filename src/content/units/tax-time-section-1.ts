import type { Section } from "../schema";

export const section1: Section = {
  title: "What you owe and why",
  lessons: [
    {
      slug: "federal-vs-state-taxes",
      title: "What Your Taxes Pay For",
      content: {
        minutes: 5,
        objectives: ["Name the main taxes and who collects them", "Explain what taxes pay for"],
        opening: {
          kind: "scenario",
          prompt: "Your town votes on a small sales tax increase to fix the roads. How do you see it?",
          choices: [
            { text: "Yes, fix the roads", outcome: "Everyone pays a little more on each purchase, and fewer tires get wrecked. Low earners feel it more." },
            { text: "No, find the money elsewhere", outcome: "Prices stay the same. The town has to cut something else, borrow or leave the roads." },
            { text: "It depends what gets cut", outcome: "That's how many voters see it. Every tax question is also a question about what to pay for." },
          ],
        },
        explanation: [
          "A tax is money people and businesses must pay to a government. It pays for things that are hard to sell one person at a time, like roads, schools, courts and firefighters. Federal taxes mostly go to Social Security, health programs, defense and interest on the debt. State and local taxes pay for much of what you see each day.",
          "You meet several kinds. Sales tax is added at the register. Excise tax is built into the price of things like gas. Property tax is paid on homes. Income tax and payroll tax come out of your pay.",
          "The IRS collects federal income tax everywhere. States choose their own. Several, including Texas and Florida, don't tax wages, but they may charge more in other ways. So compare what's left after taxes and living costs, not one tax alone.",
        ],
        vocabulary: [
          { term: "Tax", meaning: "Money the government requires people and businesses to pay." },
          { term: "Sales tax", meaning: "A percent added to the price when you buy something." },
          { term: "Excise tax", meaning: "A tax on a certain product, often included in the price." },
          { term: "IRS", meaning: "The Internal Revenue Service, which collects federal taxes." },
        ],
        warmUp: {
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
        example: { title: "Same offer, two states", body: "Dee has two $40,000 job offers. One is in a state with no income tax, and the other is in a state that takes a flat 5% of her pay, or $2,000. But rent in the first city is $250 a month higher, which is $3,000 a year. The state with the income tax leaves her $1,000 ahead." },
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
      slug: "understanding-tax-brackets",
      title: "Only Part of Your Pay Is Taxed",
      content: {
        minutes: 6,
        objectives: ["Find taxable income", "Work out tax using brackets"],
        opening: {
          kind: "scenario",
          prompt: "Your friend turns down a raise: \"It'll put me in a higher tax bracket, and I'll take home less.\" What do you say?",
          choices: [
            { text: "\"Good call.\"", outcome: "Your friend just gave up money. A higher rate only applies to the dollars above the line." },
            { text: "\"Take it.\"", outcome: "Right. Only the part in the new bracket is taxed more, so the raise still leaves your friend ahead." },
            { text: "\"I'm not sure. How does it work?\"", outcome: "A good question, and lots of adults get it wrong. This lesson shows you." },
          ],
        },
        explanation: [
          "You aren't taxed on everything you earn. First you subtract a deduction. For 2026, the standard deduction for a single person is $16,100, and for 2027 it's $16,600. What's left is your taxable income. If you earn less than the deduction from a job, you usually owe no federal income tax.",
          "Taxable income is taxed in layers called brackets. Picture buckets that fill one at a time. For a single person in 2026, the first $12,400 is taxed at 10%, and the part from there to $50,400 at 12%. Rates keep rising to 37%, but each one applies only to the money in its own layer.",
          "So a raise won't shrink your pay because of brackets. Your marginal rate is the rate on your next dollar. Your effective rate is your total tax divided by your income, and it's lower.",
        ],
        vocabulary: [
          { term: "Standard deduction", meaning: "A set amount of income that isn't taxed." },
          { term: "Taxable income", meaning: "The part of your income that's taxed." },
          { term: "Tax bracket", meaning: "A range of income that's taxed at one rate." },
          { term: "Marginal rate", meaning: "The rate on your next dollar of income." },
        ],
        warmUp: {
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
        example: { title: "Two layers for Bianca", body: "Bianca has $20,000 of taxable income in 2026. The first $12,400 is taxed at 10%, which is $1,240. The other $7,600 is taxed at 12%, which is $912. Her tax is $2,152. If all of it had been taxed at 12%, she'd owe $2,400, but that isn't how it works." },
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
        ],
      },
    },
    {
      slug: "what-is-a-w-2-form",
      title: "W-2 or 1099?",
      content: {
        minutes: 4,
        objectives: ["Explain what a W-2 shows", "Know what to do when you get one"],
        opening: {
          kind: "scenario",
          prompt: "It's January. An envelope from your summer job says \"Important Tax Document.\" What do you do?",
          choices: [
            { text: "Toss it, since you quit in August", outcome: "You'll need it to file, and to get back any tax that was withheld." },
            { text: "Keep it somewhere safe", outcome: "It has your pay, your withheld tax and your Social Security number. You'll use it soon." },
            { text: "Post a photo of your first W-2", outcome: "Your Social Security number is on it. That's all a thief needs." },
          ],
        },
        explanation: [
          "A W-2 is a form from your employer that sums up your year: how much you were paid and how much was taken out for taxes. You use it to fill out your tax return. The IRS gets a copy too, so the numbers need to match.",
          "Employers must send it by about the end of January for the year before. You get one from each job, even if you only worked there for a month. Box 1 shows your taxable wages, and Box 2 shows the federal income tax that was withheld.",
          "Keep it safe, because it has your Social Security number on it. If it's wrong or hasn't come by mid-February, ask your employer. People who work for themselves don't get a W-2. They may get a 1099 form, which usually has no tax taken out.",
        ],
        vocabulary: [
          { term: "W-2", meaning: "A yearly form showing your pay and the taxes taken out." },
          { term: "Withheld", meaning: "Taken out of your pay and sent to the government for you." },
          { term: "1099", meaning: "A form that reports income other than wages, such as freelance pay or bank interest." },
        ],
        example: { title: "Two jobs, two forms", body: "Mina scooped ice cream all summer and worked at a bookstore in December. In January she gets two W-2s. One shows $3,200 in wages and $90 of federal tax withheld. The other shows $400 and $0. She needs both to file: her wages were $3,600, and $90 was withheld." },
        activity: {
          kind: "sort",
          prompt: "W-2 or 1099?",
          buckets: ["W-2", "1099"],
          items: [
            { text: "You work shifts at a pizza place and get paychecks", bucket: 0, why: "You're an employee, so your employer sends a W-2." },
            { text: "You design logos for clients as a freelancer", bucket: 1, why: "A client may send a 1099. No tax is usually taken out." },
            { text: "Your bank paid you $40 in interest", bucket: 1, why: "Banks report interest on a type of 1099." },
            { text: "You were a paid camp counselor for one month", bucket: 0, why: "Even a short job gets one." },
          ],
        },
        questions: [
          {
            id: "w2-1",
            prompt: "What does a W-2 tell you?",
            choices: [
              { text: "How many hours you're expected to work next year", why: "It looks back, not ahead." },
              { text: "Your pay and what was withheld", why: "You need both to file your taxes." },
              { text: "Your credit score", why: "That comes from credit reports." },
            ],
            answer: 1,
          },
          {
            id: "w2-2",
            prompt: "You had three jobs last year. How many W-2s should you expect?",
            choices: [
              { text: "One, from your favorite job", why: "Every employer has to send its own." },
              { text: "None, if you worked part time", why: "Part-time jobs count too." },
              { text: "Three", why: "You get one from each employer." },
            ],
            answer: 2,
          },
          {
            id: "w2-3",
            prompt: "It's February 20, and your W-2 hasn't arrived. What should you do first?",
            choices: [
              { text: "Ask your employer", why: "They may have an old address, or it may be online." },
              { text: "Guess the numbers", why: "The IRS has the real ones, so a guess could cause trouble." },
              { text: "Skip filing this year", why: "You could miss a refund, or a deadline." },
            ],
            answer: 0,
          },
          {
            id: "w2-4",
            prompt: "Why should you keep your W-2 private?",
            choices: [
              { text: "It shows your boss's salary", why: "It only shows yours." },
              { text: "It has your Social Security number", why: "A thief could use it to steal your identity." },
              { text: "It's against the law to show your parents", why: "They may need it if they're helping you file." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-does-filing-taxes-mean",
      title: "File a Return, Step by Step",
      content: {
        minutes: 4,
        objectives: ["Explain what a tax return is", "List what you need to file"],
        opening: {
          kind: "scenario",
          prompt: "You earned $5,000 last year. $180 of federal income tax was withheld. Do you file?",
          choices: [
            { text: "No, I didn't earn enough to have to", outcome: "You may be right that you don't have to. But the IRS keeps your $180 unless you ask for it." },
            { text: "Yes", outcome: "You'd likely get the $180 back. It can take under an hour with free software." },
            { text: "My parents claim me, so I can't", outcome: "You can still file your own return. Just mark that someone can claim you." },
          ],
        },
        explanation: [
          "Filing means sending the IRS a tax return. A tax return is a form, usually Form 1040, that adds up your income, works out your tax and compares it with what you've already paid. The result is a refund, a bill or zero.",
          "Federal returns are usually due April 15 for the year before. Many states want one too. You'll need your W-2s, any 1099s, your Social Security number and your bank details for direct deposit.",
          "You may not need to pay to file. The IRS lists free options at IRS.gov, including free software for people under certain income limits, and a program called VITA, where trained volunteers help in person. You can ask for more time to file, but not for more time to pay. If you owe, pay by April 15 to avoid extra charges.",
        ],
        vocabulary: [
          { term: "Tax return", meaning: "The form you send to show your income and work out your tax." },
          { term: "Form 1040", meaning: "The main federal income tax return." },
          { term: "Extension", meaning: "Extra time to file your return, but not to pay." },
        ],
        example: { title: "Paulo's first return", body: "Paulo, 18, earned $7,500 at a hardware store, and $210 of federal tax was withheld. In February he gathers his W-2 and uses free software from the IRS.gov list. He marks that his parents can claim him as a dependent. His tax is $0, so he gets $210 back by direct deposit about three weeks later." },
        activity: {
          kind: "sort",
          prompt: "Do you need it to file?",
          buckets: ["Need it", "Don't need it"],
          items: [
            { text: "Your W-2 from each job", bucket: 0, why: "It shows your wages and withholding." },
            { text: "A list of everything you bought last year", bucket: 1, why: "Most people don't need it. Some people keep certain receipts for deductions." },
            { text: "Your bank routing and account numbers, for a refund", bucket: 0, why: "Direct deposit is the fastest way to get it." },
            { text: "Your school report card", bucket: 1, why: "Your grades aren't part of your return." },
          ],
        },
        questions: [
          {
            id: "filing-1",
            prompt: "What does a tax return do?",
            choices: [
              { text: "It sends back things you bought that year", why: "That's a store return." },
              { text: "It compares tax owed with tax paid", why: "Then you get a refund, a bill or zero." },
              { text: "It asks for a raise", why: "That's between you and your boss." },
            ],
            answer: 1,
          },
          {
            id: "filing-2",
            prompt: "You can't finish your return by April 15, and you think you'll owe $300. What should you do?",
            choices: [
              { text: "Nothing, since an extension covers it", why: "An extension gives you more time to file, not to pay." },
              { text: "Wait for a letter from the IRS", why: "Penalties and interest could build up while you wait." },
              { text: "Ask for an extension and pay about $300 now", why: "That avoids most extra charges." },
            ],
            answer: 2,
          },
          {
            id: "filing-3",
            prompt: "Your parents claim you as a dependent. Can you still file your own return?",
            choices: [
              { text: "Yes, and mark that someone can claim you", why: "You can still get your own withholding back." },
              { text: "No, only one person per family can file", why: "Each person with income can have a return." },
              { text: "Yes, but your parents get your refund", why: "It's your money." },
            ],
            answer: 0,
          },
          {
            id: "filing-4",
            prompt: "Someone offers to do your taxes, wants cash and promises a huge refund before seeing your W-2. What's wrong?",
            choices: [
              { text: "Nothing, because experts can tell just by looking", why: "Nobody can know before seeing your numbers." },
              { text: "They should accept cards", why: "That's not the main problem." },
              { text: "They can't know before seeing your forms", why: "You're responsible for what's on your return, even if someone else fills it out." },
            ],
            answer: 2,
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
      id: "u5c2-2",
      prompt: "What do you find in Box 2 of a W-2?",
      choices: [
        { text: "Federal income tax withheld", why: "Box 1 has your taxable wages." },
        { text: "Your bank account number", why: "It isn't on the form." },
        { text: "Your job title", why: "The boxes are about pay and taxes." },
      ],
      answer: 0,
    },
    {
      id: "u5c2-10",
      prompt: "Ava works as an employee. Ben freelances. What's the difference at tax time?",
      choices: [
        { text: "Ben never owes taxes", why: "Freelance profit is taxed." },
        { text: "Ben sets aside his own tax money", why: "Nobody withholds it, and he pays both halves of payroll tax." },
        { text: "Ava pays all of her tax in cash in April", why: "It's taken from her checks." },
      ],
      answer: 1,
    },
    {
      id: "u5c3-1",
      prompt: "When are federal tax returns usually due?",
      choices: [
        { text: "January 1", why: "You won't even have your W-2 yet." },
        { text: "April 15", why: "You can ask for more time to file, but not to pay." },
        { text: "The last day of school", why: "The date is the same for everyone." },
      ],
      answer: 1,
    },
    {
      id: "u5c3-2",
      prompt: "What does an extension give you?",
      choices: [
        { text: "More time to file", why: "Any tax you owe is still due in April." },
        { text: "More time to pay", why: "Interest starts after the April deadline." },
        { text: "A bigger refund", why: "It doesn't change your tax." },
      ],
      answer: 0,
    },
  ],
};
