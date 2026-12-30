import type { Section } from "../schema";

export const section3: Section = {
  title: "Filing and why insurance exists",
  lessons: [
    {
      slug: "what-does-filing-taxes-mean",
      title: "What Does Filing Taxes Mean?",
      content: {
        minutes: 4,
        objectives: ["Explain what a tax return is", "List what you need to file"],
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
        example: {
          title: "Paulo's first return",
          body: "Paulo, 18, earned $7,500 at a hardware store, and $210 of federal tax was withheld. In February he gathers his W-2 and uses free software from the IRS.gov list. He marks that his parents can claim him as a dependent. His tax is $0, so he gets $210 back by direct deposit about three weeks later.",
        },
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
              { text: "It sends back things you bought", why: "That's a store return." },
              { text: "It compares the tax you owe with what you've paid", why: "Then you get a refund, a bill or zero." },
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
              { text: "Nothing, because experts can tell by looking", why: "Nobody can know before seeing your numbers." },
              { text: "They should accept cards", why: "That's not the main problem." },
              { text: "Honest preparers don't promise before seeing your forms", why: "You're responsible for what's on your return, even if someone else fills it out." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "tax-deductions-explained",
      title: "Tax Deductions Explained",
      content: {
        minutes: 4,
        objectives: ["Explain how a deduction lowers your tax", "Choose between standard and itemized deductions"],
        explanation: [
          "A deduction lowers the income you're taxed on. It doesn't lower your tax dollar for dollar. If you're in the 12% bracket, a $100 deduction saves you $12, because you don't pay 12% on that $100.",
          "Most people take the standard deduction, one set amount with no receipts needed. Others itemize, which means adding up certain costs, such as mortgage interest, some state and local taxes, and gifts to charity. You pick whichever is larger.",
          "You may be able to claim a few others as well, such as student loan interest or money you put in certain retirement accounts. Never spend money just for the deduction. Spending $100 to save $12 still leaves you $88 poorer.",
        ],
        vocabulary: [
          { term: "Deduction", meaning: "An amount subtracted from your income before tax is worked out." },
          { term: "Itemize", meaning: "To list your own deductible costs instead of taking the standard deduction." },
        ],
        example: {
          title: "Which one is bigger?",
          body: "Farah is single and had $5,000 of mortgage interest, $4,000 of state and local taxes and $1,000 of gifts to charity in 2026. That's $10,000. The standard deduction is $16,100, so she takes that. In a year when her own list added up to $18,000, she'd itemize instead.",
        },
        activity: {
          kind: "sort",
          prompt: "Standard or itemize?",
          buckets: ["Standard is better", "Itemizing is better"],
          items: [
            { text: "Your deductible costs add up to $2,000, and the standard deduction is $16,100", bucket: 0, why: "The standard one is much larger." },
            { text: "Your deductible costs add up to $24,000, and the standard deduction is $16,100", bucket: 1, why: "Your own list takes off $7,900 more." },
            { text: "You rent, have one job and give $50 to charity", bucket: 0, why: "Your list would be far below the standard amount." },
            { text: "You have large mortgage interest and big gifts to charity that top the standard amount", bucket: 1, why: "When your total is higher, itemize." },
          ],
        },
        questions: [
          {
            id: "deductions-1",
            prompt: "You're in the 12% bracket and get a $500 deduction. How much tax do you save?",
            choices: [
              { text: "$500", why: "That would be a credit." },
              { text: "$60", why: "$500 × 0.12 = $60." },
              { text: "$12", why: "That's what a $100 deduction would save." },
            ],
            answer: 1,
          },
          {
            id: "deductions-2",
            prompt: "Why do most people take the standard deduction?",
            choices: [
              { text: "It's the only one allowed", why: "You can itemize if it helps you." },
              { text: "You have to be rich to use it", why: "Anyone who files can usually take it." },
              { text: "It's larger than their own list would be", why: "And there are no receipts to keep." },
            ],
            answer: 2,
          },
          {
            id: "deductions-3",
            prompt: "A friend buys $1,000 of supplies for a small business \"because it's free after taxes.\" What's true?",
            choices: [
              { text: "A deduction pays back only part of it", why: "In a 12% bracket, it cuts income tax by about $120." },
              { text: "It's free, just as your friend says", why: "The deduction lowers taxed income, not the price." },
              { text: "Business costs can't be deducted", why: "Many can. They still cost money." },
            ],
            answer: 0,
          },
          {
            id: "deductions-4",
            prompt: "When does it make sense to itemize?",
            choices: [
              { text: "When you have a lot of receipts", why: "What counts is the total, not the number." },
              { text: "When your list adds up to more than the standard amount", why: "Then you're taxed on less income." },
              { text: "When you want your refund faster", why: "It doesn't speed anything up." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "tax-credits-explained",
      title: "Tax Credits Explained",
      content: {
        minutes: 4,
        objectives: ["Tell a tax credit from a deduction", "Explain what refundable means"],
        explanation: [
          "A tax credit is subtracted straight from the tax you owe. A $500 credit cuts your tax by $500. That makes it worth more than a $500 deduction, which would save $60 in the 12% bracket.",
          "There are two kinds. A nonrefundable credit can bring your tax down to zero, but no further. With a refundable credit, you can get what's left as a refund, even if you owe nothing.",
          "Credits are made for certain situations. Some examples are the Child Tax Credit, the Earned Income Tax Credit for people with low to moderate wages, and the American Opportunity Tax Credit, worth up to $2,500 a year for college costs. The amounts and rules change, so check IRS.gov. If a parent claims you as a dependent, they may be the one who gets the credit for your college costs.",
        ],
        vocabulary: [
          { term: "Tax credit", meaning: "An amount taken straight off the tax you owe." },
          { term: "Refundable credit", meaning: "A credit you can get as a refund even if you owe no tax." },
          { term: "Nonrefundable credit", meaning: "A credit that can only lower your tax to zero." },
        ],
        example: {
          title: "The same $1,000, two ways",
          body: "Mei owes $700 in tax and qualifies for a $1,000 credit. If it's nonrefundable, her tax drops to $0 and the other $300 is lost. If it's refundable, her tax drops to $0 and she gets $300 as a refund.",
        },
        activity: {
          kind: "sort",
          prompt: "Deduction or credit?",
          buckets: ["Deduction", "Credit"],
          items: [
            { text: "It takes $400 off the tax you owe", bucket: 1, why: "Credits come straight off the tax." },
            { text: "It takes $400 off the income you're taxed on", bucket: 0, why: "That saves only a percent of the $400." },
            { text: "You could get part of it as a refund, even with no tax due", bucket: 1, why: "That's a refundable credit." },
            { text: "The standard amount most people subtract from their income", bucket: 0, why: "It's the standard deduction." },
          ],
        },
        questions: [
          {
            id: "credits-1",
            prompt: "You owe $900 in tax and get a $250 credit. What do you owe?",
            choices: [
              { text: "$650", why: "$900 − $250 = $650." },
              { text: "$870", why: "That treats the credit like a deduction in the 12% bracket." },
              { text: "$1,150", why: "A credit lowers your tax." },
            ],
            answer: 0,
          },
          {
            id: "credits-2",
            prompt: "In the 12% bracket, which saves you more?",
            choices: [
              { text: "A $1,000 deduction", why: "It saves $120." },
              { text: "A $1,000 credit", why: "It saves the full $1,000." },
              { text: "They save the same", why: "A credit comes straight off the tax." },
            ],
            answer: 1,
          },
          {
            id: "credits-3",
            prompt: "You owe $200 and have a $500 nonrefundable credit. What happens?",
            choices: [
              { text: "You get $300 back", why: "Only a refundable credit does that." },
              { text: "You still owe $200", why: "The credit covers it." },
              { text: "Your tax is zero, and the other $300 is lost", why: "A nonrefundable credit stops at zero." },
            ],
            answer: 2,
          },
          {
            id: "credits-4",
            prompt: "Why should people with low wages file, even if they owe nothing?",
            choices: [
              { text: "They have to pay a fee if they don't", why: "There's no such fee if you owe nothing and don't have to file." },
              { text: "A refundable credit could pay them money", why: "The Earned Income Tax Credit is one example. You only get it if you file." },
              { text: "Filing raises their pay", why: "Employers set pay." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-insurance",
      title: "What Is Insurance?",
      content: {
        minutes: 4,
        objectives: ["Explain how insurance spreads risk", "Read the basic parts of a policy"],
        explanation: [
          "Insurance is a trade. You pay a small, regular amount called a premium. In return, the insurance company promises to pay for certain large losses if they happen.",
          "It works because many people pay in, and only some have a loss in any year. Say 1,000 people each face a 1 in 100 chance of a $10,000 loss. About 10 of them will have one, for $100,000 in total. If everyone pays a bit over $100, there's enough to cover it.",
          "The details are in the policy, which is the contract. It says what's covered, up to what limit, and what's excluded. When something happens, you file a claim to ask for payment. If you never have a claim, you don't get your premiums back. You paid for protection, the way you pay for a seat belt you hope never to need.",
        ],
        vocabulary: [
          { term: "Premium", meaning: "The regular price you pay for insurance." },
          { term: "Policy", meaning: "The contract that says what's covered." },
          { term: "Claim", meaning: "A request for the insurance company to pay for a loss." },
          { term: "Exclusion", meaning: "Something the policy doesn't cover." },
        ],
        example: {
          title: "Phone plan math",
          body: "Ken can insure his $400 phone for $12 a month with a $100 deductible, which is the part he'd pay himself. Over two years that's $288 in premiums. If the phone breaks once, he pays $388 in total, which is nearly the price of a new one. He skips it and saves $12 a month instead.",
        },
        activity: {
          kind: "sort",
          prompt: "Which word fits?",
          buckets: ["Premium", "Claim", "Exclusion"],
          items: [
            { text: "$45 you pay each month to stay covered", bucket: 0, why: "That's the price of the policy." },
            { text: "You ask the company to pay after a tree hits your roof", bucket: 1, why: "A claim is your request for payment." },
            { text: "\"This policy does not cover floods\"", bucket: 2, why: "It names something that isn't covered." },
            { text: "You send photos of the damage and a repair estimate", bucket: 1, why: "They support your request." },
          ],
        },
        questions: [
          {
            id: "insurance-1",
            prompt: "Why can an insurance company pay out more to one person than that person paid in?",
            choices: [
              { text: "It prints its own money", why: "Only the government makes money." },
              { text: "Many people pay in, and only some have losses", why: "Risk is spread over the whole group." },
              { text: "It takes the money from the government", why: "Premiums are what pay the claims." },
            ],
            answer: 1,
          },
          {
            id: "insurance-2",
            prompt: "You pay $30 a month for renters insurance and never make a claim. What did you get for it?",
            choices: [
              { text: "Nothing at all", why: "You were covered the whole time." },
              { text: "All your money back at the end of the year", why: "Insurance isn't a savings account." },
              { text: "Protection in case something went wrong", why: "You would have been paid if your things had been stolen." },
            ],
            answer: 2,
          },
          {
            id: "insurance-3",
            prompt: "Where do you look to see if something is covered?",
            choices: [
              { text: "The policy", why: "It's the contract. Read what's covered and what's excluded." },
              { text: "The company's ad", why: "Ads leave out the details." },
              { text: "Your friend's policy", why: "Theirs may be different." },
            ],
            answer: 0,
          },
          {
            id: "insurance-4",
            prompt: "Which is the best use of insurance?",
            choices: [
              { text: "Small costs you could pay yourself", why: "Premiums would likely cost more than they're worth." },
              { text: "Things you're sure will happen", why: "Those belong in your budget." },
              { text: "Rare losses that would be too big to pay", why: "That's what it's designed for." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "why-do-people-need-insurance",
      title: "Why Do People Need Insurance?",
      content: {
        minutes: 4,
        objectives: ["Decide which risks are worth insuring", "Name four ways to handle a risk"],
        explanation: [
          "There are four ways to deal with a risk. You can avoid it, such as by not driving in an ice storm. You can reduce it, with a smoke alarm. You can accept it and pay from savings. Or you can transfer it to an insurance company.",
          "Ask two questions: how likely is it, and how bad would it be? Accept small losses, like a cracked mug. Insure the ones that could wipe you out, such as a house fire, a serious illness or a car crash where someone's hurt.",
          "Some insurance is required. Nearly every state requires drivers to have it, and lenders require it on a home with a mortgage. Life insurance pays people who depend on your income if you die, so most teens don't need it. Disability insurance replaces part of your pay if you can't work.",
        ],
        vocabulary: [
          { term: "Transfer risk", meaning: "To pay someone else to cover a loss, as with insurance." },
          { term: "Liability", meaning: "Being legally responsible for harm to someone else." },
          { term: "Life insurance", meaning: "Coverage that pays the people you name if you die." },
        ],
        example: {
          title: "One crash, two drivers",
          body: "Omar and Ty each cause a crash with $38,000 in damage and injuries. Omar's insurance pays all but his $500. Ty let his policy lapse to save $110 a month. He's sued, and his pay may be taken for years. He'd saved $660 before the crash.",
        },
        activity: {
          kind: "sort",
          prompt: "How is the risk handled?",
          buckets: ["Reduce it", "Accept it", "Transfer it"],
          items: [
            { text: "You wear a helmet when you ride a bike", bucket: 0, why: "A fall is less likely to hurt you badly." },
            { text: "You buy health insurance", bucket: 2, why: "The company takes on most of a big bill." },
            { text: "You skip a $60 warranty on a $70 speaker", bucket: 1, why: "If it breaks, you can afford another one." },
            { text: "You put smoke alarms in the hallway", bucket: 0, why: "They make a fire less harmful." },
          ],
        },
        questions: [
          {
            id: "need-insurance-1",
            prompt: "Which risk most needs insurance?",
            choices: [
              { text: "Losing a $15 umbrella", why: "You could easily buy another." },
              { text: "Causing a crash that badly hurts someone", why: "The cost could be far more than you'd ever saved." },
              { text: "Running out of printer paper", why: "That's an ordinary cost." },
            ],
            answer: 1,
          },
          {
            id: "need-insurance-2",
            prompt: "Who probably needs life insurance the most?",
            choices: [
              { text: "A parent whose pay supports two kids", why: "Their family would lose that income." },
              { text: "A 16-year-old with no dependents", why: "Nobody relies on their pay." },
              { text: "A retired person with no family or debts", why: "Nobody would be left short of money." },
            ],
            answer: 0,
          },
          {
            id: "need-insurance-3",
            prompt: "You put $500 in savings to cover small repairs instead of insuring for them. Which strategy is that?",
            choices: [
              { text: "Avoiding the risk", why: "The repairs could still happen." },
              { text: "Transferring the risk", why: "No one else will pay." },
              { text: "Accepting the risk", why: "You've decided you can pay for it yourself." },
            ],
            answer: 2,
          },
          {
            id: "need-insurance-4",
            prompt: "Why do nearly all states require drivers to have insurance?",
            choices: [
              { text: "So people buy newer cars", why: "The age of the car isn't the point." },
              { text: "So people they hurt can be paid", why: "Many drivers couldn't pay for a serious crash themselves." },
              { text: "So there's less traffic", why: "That isn't the goal." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  checkpoint: [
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
    {
      id: "u5c3-3",
      prompt: "You're in the 22% bracket. What does a $1,000 deduction save you?",
      choices: [
        { text: "$1,000", why: "That's what a credit would save." },
        { text: "$22", why: "That's the saving on $100." },
        { text: "$220", why: "$1,000 × 0.22 = $220." },
      ],
      answer: 2,
    },
    {
      id: "u5c3-4",
      prompt: "You owe $1,200 and get an $800 credit. What do you owe now?",
      choices: [
        { text: "$400", why: "$1,200 − $800 = $400." },
        { text: "$1,104", why: "That treats the credit like a deduction." },
        { text: "$2,000", why: "A credit lowers your tax." },
      ],
      answer: 0,
    },
    {
      id: "u5c3-5",
      prompt: "You owe $0 and have a $300 refundable credit. What do you get?",
      choices: [
        { text: "Nothing", why: "That's true of a nonrefundable credit." },
        { text: "A $300 refund, if you file", why: "Refundable credits can pay you even when you owe nothing." },
        { text: "A $300 bill", why: "Credits help you." },
      ],
      answer: 1,
    },
    {
      id: "u5c3-6",
      prompt: "Your own deductible costs add up to $9,000. The standard deduction is $16,100. What should you do?",
      choices: [
        { text: "Itemize, to use your receipts", why: "You'd be taxed on $7,100 more." },
        { text: "Add them together", why: "You choose one or the other." },
        { text: "Take the standard deduction", why: "It's the larger one." },
      ],
      answer: 2,
    },
    {
      id: "u5c3-7",
      prompt: "What's a premium?",
      choices: [
        { text: "A prize for safe drivers", why: "Safe driving can lower it, but that's not what it is." },
        { text: "The regular price of insurance", why: "You pay it whether or not you make a claim." },
        { text: "The amount the company pays you", why: "That's a claim payment." },
      ],
      answer: 1,
    },
    {
      id: "u5c3-8",
      prompt: "Which risk makes the most sense to accept?",
      choices: [
        { text: "Dropping a $20 pair of earbuds", why: "You could replace them without help." },
        { text: "A house fire", why: "It could cost more than a lifetime of savings." },
        { text: "A long hospital stay", why: "That could cost many thousands of dollars." },
      ],
      answer: 0,
    },
    {
      id: "u5c3-9",
      prompt: "Your policy lists floods under exclusions. What does that mean?",
      choices: [
        { text: "Floods are covered twice", why: "It's the opposite." },
        { text: "Floods are covered after a year", why: "Exclusions don't work that way." },
        { text: "Flood damage isn't covered", why: "You'd need separate coverage for it." },
      ],
      answer: 2,
    },
    {
      id: "u5c3-10",
      prompt: "500 people each have a 1 in 100 chance of a $5,000 loss this year. About how much will the group lose?",
      choices: [
        { text: "$2,500,000", why: "That's if everyone had a loss." },
        { text: "$25,000", why: "About 5 people × $5,000 = $25,000, or $50 for each person." },
        { text: "$5,000", why: "That's a single loss." },
      ],
      answer: 1,
    },
  ],
};
