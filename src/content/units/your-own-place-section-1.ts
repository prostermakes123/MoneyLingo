import type { Section } from "../schema";

export const section1: Section = {
  title: "A roof over your head",
  lessons: [
    {
      slug: "understanding-rent-and-utilities",
      title: "Read the Lease",
      content: {
        minutes: 4,
        objectives: ["Work out what moving in will cost", "Read the key parts of a lease"],
        opening: {
          kind: "scenario",
          prompt: "The apartment is great, and someone else wants it. The landlord hands you a 14-page lease and a pen. What do you do?",
          choices: [
            { text: "Sign now, read later", outcome: "You got it. You also agreed to every rule on all 14 pages." },
            { text: "Ask for an hour to read it", outcome: "Most landlords will say yes. An hour now can save you hundreds later." },
            { text: "Ask, \"Anything weird in here?\"", outcome: "You might get an honest answer. Only the paper counts, though." },
          ],
        },
        explanation: [
          "A common guide is to keep rent at or below about 30% of your gross pay. On $3,000 a month, that's $900. In many cities it's hard to find a place at that price, which is why people share. Many landlords ask for income of about three times the rent.",
          "Moving in costs more than one month's rent. You may need the first month, a security deposit and application fees. Then come utilities: electricity, gas, water, trash and internet. Ask which ones are included, and what they usually cost in winter and summer.",
          "A lease is a legal contract. Before you sign, check the length, the rent, the deposit rules, the notice you must give, and who fixes what. Take photos on the first day, so you aren't charged for old damage. And never send money for a place you or someone you trust hasn't seen. Fake listings are common.",
        ],
        vocabulary: [
          { term: "Lease", meaning: "The contract between a renter and a landlord." },
          { term: "Security deposit", meaning: "Money held in case of damage or unpaid rent." },
          { term: "Utilities", meaning: "Services such as electricity, water and internet." },
        ],
        example: { title: "What the first month really costs", body: "Devon finds a room for $750 a month. On the first day he owes $750 for rent, $750 for the deposit and $40 for the application. Then he pays $60 for his share of the utilities and $180 for a bed. The first month costs $1,780, more than twice the rent." },
        activity: {
          kind: "sort",
          prompt: "Usually before you move in, or every month?",
          buckets: ["Up front", "Every month"],
          items: [
            { text: "Security deposit", bucket: 0, why: "You pay it once. You may get it back if you leave the place in good shape." },
            { text: "Electricity", bucket: 1, why: "The bill changes with how much you use." },
            { text: "Application fee", bucket: 0, why: "It covers things like a credit check." },
            { text: "Internet", bucket: 1, why: "It's a regular bill, and roommates can split it." },
          ],
        },
        questions: [
          {
            id: "rent-utilities-1",
            prompt: "You earn $2,800 a month before taxes. What rent fits the 30% guide?",
            choices: [
              { text: "$280", why: "That's 10%." },
              { text: "$840", why: "$2,800 × 0.30 = $840." },
              { text: "$1,400", why: "That's half of your pay." },
            ],
            answer: 1,
          },
          {
            id: "rent-utilities-2",
            prompt: "Why take photos on the day you move in?",
            choices: [
              { text: "To show what was already damaged", why: "Then it's harder to charge you for it later." },
              { text: "To advertise the place", why: "That's the landlord's job." },
              { text: "Because the law requires it", why: "It's just a smart habit." },
            ],
            answer: 0,
          },
          {
            id: "rent-utilities-3",
            prompt: "A listing is far below the usual price. The \"owner\" is overseas and wants a deposit before you can see it. What is it?",
            choices: [
              { text: "A lucky find", why: "A very low price is part of the bait." },
              { text: "A normal way to rent", why: "Real landlords or agents can show you the place." },
              { text: "Probably a scam", why: "Don't send money for a home nobody you trust has seen." },
            ],
            answer: 2,
          },
          {
            id: "rent-utilities-4",
            prompt: "You sign a 12-month lease and want to leave after five. What could happen?",
            choices: [
              { text: "Nothing, since you can leave at any time", why: "A lease is a contract." },
              { text: "You get your deposit doubled", why: "That isn't how deposits work." },
              { text: "You may owe rent or a fee", why: "Check the lease, and ask if you can find someone to take over." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "renting-vs-buying-a-home",
      title: "Rent for Now or Buy?",
      content: {
        minutes: 4,
        objectives: ["Compare the costs of renting and buying", "Name signs that buying does or doesn't fit"],
        opening: {
          kind: "scenario",
          prompt: "Your cousin, 24, says, \"Stop renting! You're throwing money away.\" You might move for work in a year. What do you say?",
          choices: [
            { text: "\"You're right, I'll buy.\"", outcome: "Buying and selling cost thousands. In a year you could lose more than you paid in rent." },
            { text: "\"I'm paying for flexibility.\"", outcome: "Good answer. If the job calls, you pack and go." },
            { text: "\"What did it cost you to buy?\"", outcome: "Ask about closing costs, taxes and repairs. It's more than the mortgage." },
          ],
        },
        explanation: [
          "Renting means paying a landlord to live in a place they own. It's flexible, and the landlord pays for most repairs. But rent can go up, and you don't build equity.",
          "Buying lets you build equity, and a fixed-rate loan keeps the main payment steady. But you need money for a down payment and closing costs. You also pay for taxes, insurance and every repair, and the home could lose value.",
          "Time is a big part of it. Buying and selling both cost thousands of dollars, so if you'll move within a few years, renting often costs less. Neither one is always better. \"Rent is throwing money away\" isn't true: you're paying for a place to live, and owners pay interest, taxes and repairs that they never get back either.",
        ],
        vocabulary: [
          { term: "Landlord", meaning: "The person or company you rent from." },
          { term: "Equity", meaning: "What the home is worth minus what you owe on it." },
          { term: "Down payment", meaning: "The part of the price you pay up front." },
        ],
        example: { title: "Ines rents for now", body: "Ines may be moved to another city by her job in two years. Buying a $220,000 condo would cost about $7,000 to close, and perhaps $13,000 to sell later. She'd build only about $5,000 of equity in two years. She rents for $1,300 a month and puts $300 a month toward a future down payment." },
        activity: {
          kind: "sort",
          prompt: "Better fit: rent or buy?",
          buckets: ["Rent", "Buy"],
          items: [
            { text: "You'll probably move in a year", bucket: 0, why: "The costs of buying and selling would likely outweigh any gain." },
            { text: "You plan to stay ten years, and have savings for repairs", bucket: 1, why: "There's time to build equity." },
            { text: "You have no emergency fund", bucket: 0, why: "One broken furnace could put you in debt." },
            { text: "You have steady pay, good credit and a down payment saved", bucket: 1, why: "These help you get a loan you can afford." },
          ],
        },
        questions: [
          {
            id: "rent-buy-1",
            prompt: "What does a renter usually not have to pay for?",
            choices: [
              { text: "A new furnace", why: "Repairs to the building are generally the landlord's job." },
              { text: "Monthly rent", why: "That's the main cost of renting." },
              { text: "Their own furniture", why: "Renters usually bring their own." },
            ],
            answer: 0,
          },
          {
            id: "rent-buy-2",
            prompt: "Why can buying a home for only two years be a bad idea?",
            choices: [
              { text: "Homes can't be sold for five years", why: "You can sell at any time." },
              { text: "The costs can outweigh the gain", why: "It takes time to build enough equity to make up for them." },
              { text: "Owners don't pay property tax for two years", why: "They pay it from the start." },
            ],
            answer: 1,
          },
          {
            id: "rent-buy-3",
            prompt: "A friend says, \"Rent is throwing money away.\" What's missing from that?",
            choices: [
              { text: "Nothing, since owners pay no other costs", why: "They pay interest, taxes, insurance and repairs." },
              { text: "Rent is always cheaper", why: "It depends on the place and the time." },
              { text: "Owners have costs too", why: "Compare the full cost of each." },
            ],
            answer: 2,
          },
          {
            id: "rent-buy-4",
            prompt: "Which one builds equity?",
            choices: [
              { text: "Paying rent on time", why: "It's a good habit, but you don't own the place." },
              { text: "Paying down a mortgage", why: "Each payment lowers what you owe on the home." },
              { text: "Buying renters insurance", why: "It protects your things." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "mortgages-explained",
      title: "Inside a Mortgage Payment",
      content: {
        minutes: 5,
        objectives: ["Explain how a mortgage works", "Name costs that come with owning a home"],
        opening: {
          kind: "scenario",
          prompt: "A bank offers you two loans for the same house: $1,580 a month for 30 years, or $2,178 for 15. Which one?",
          choices: [
            { text: "30 years", outcome: "It's easier on your budget each month. You'd pay about $177,000 more in interest." },
            { text: "15 years", outcome: "You're done in half the time and save a fortune. A bad month would be a lot harder." },
            { text: "30 years, and pay extra when I can", outcome: "You keep the lower payment as a safety net. It only works if you really pay the extra." },
          ],
        },
        explanation: [
          "A mortgage is a loan to buy a home, usually paid back over 15 or 30 years. The home is the collateral. If the owner stops paying, the lender can take it through foreclosure.",
          "Because the loan is so large and so long, small differences matter. A 15-year loan has a bigger payment but far less interest. A fixed-rate mortgage keeps the same rate the whole time. With an adjustable-rate mortgage, the rate can change after the first years, and the payment can go up.",
          "The payment isn't the only cost. Owners also pay property tax, homeowners insurance, repairs and sometimes association fees. There are closing costs up front too, often 2% to 5% of the loan. As owners pay down the loan, or if the home gains value, they build equity.",
        ],
        vocabulary: [
          { term: "Mortgage", meaning: "A loan used to buy a home, with the home as collateral." },
          { term: "Equity", meaning: "What the home is worth minus what you owe on it." },
          { term: "Closing costs", meaning: "Fees paid when you finish buying a home." },
        ],
        example: { title: "15 years or 30?", body: "The Parks borrow $250,000 at 6.5%. Over 30 years the payment is about $1,580 a month, and they'd pay about $319,000 in interest, which is more than the loan itself. Over 15 years it's about $2,178 a month with $142,000 in interest. They pick 30 years to keep room in their budget, and plan to pay extra when they can." },
        activity: {
          kind: "sort",
          prompt: "One time or again and again?",
          buckets: ["One-time cost", "Ongoing cost"],
          items: [
            { text: "Down payment", bucket: 0, why: "You pay it once, when you buy." },
            { text: "Property tax", bucket: 1, why: "It's due every year, and it can go up." },
            { text: "Closing costs", bucket: 0, why: "These are fees for finishing the purchase." },
            { text: "Homeowners insurance", bucket: 1, why: "Lenders require it for as long as you have the loan." },
          ],
        },
        questions: [
          {
            id: "mortgages-1",
            prompt: "What's the collateral for a mortgage?",
            choices: [
              { text: "Your car", why: "A mortgage is backed by the home itself." },
              { text: "The home", why: "The lender can take it if payments stop." },
              { text: "Your future paychecks", why: "Income helps you qualify, but it isn't the collateral." },
            ],
            answer: 1,
          },
          {
            id: "mortgages-2",
            prompt: "A home is worth $260,000, and the owner owes $200,000. How much equity is that?",
            choices: [
              { text: "$60,000", why: "$260,000 − $200,000 = $60,000." },
              { text: "$460,000", why: "Subtract what's owed. Don't add it." },
              { text: "$200,000", why: "That's the debt." },
            ],
            answer: 0,
          },
          {
            id: "mortgages-3",
            prompt: "Which is true of a 15-year mortgage compared with a 30-year one at the same rate?",
            choices: [
              { text: "Lower payments and more interest", why: "It's the reverse." },
              { text: "The same payment for half as long", why: "Paying it off in half the time takes bigger payments." },
              { text: "Higher payments and less interest", why: "You pay it back faster, so interest has less time to build." },
            ],
            answer: 2,
          },
          {
            id: "mortgages-4",
            prompt: "Rent is $1,500, and a mortgage payment would be $1,500. Why might owning still cost more each month?",
            choices: [
              { text: "Mortgages charge a fee for each room", why: "There's no such fee." },
              { text: "Owners also pay taxes, insurance and repairs", why: "Those can add hundreds of dollars a month." },
              { text: "It can't, since the payments are equal", why: "The payment is only part of the cost." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u6c3-1",
      prompt: "When does renting usually make more sense than buying?",
      choices: [
        { text: "When you'll move within a couple of years", why: "Buying and selling both cost thousands of dollars." },
        { text: "When you have a large down payment and a steady job", why: "Those make buying easier." },
        { text: "When you want to build equity", why: "Renting doesn't build it." },
      ],
      answer: 0,
    },
    {
      id: "u6c3-2",
      prompt: "You earn $3,500 a month before taxes. What rent fits the 30% guide?",
      choices: [
        { text: "$350", why: "That's 10%." },
        { text: "$1,050", why: "$3,500 × 0.30 = $1,050." },
        { text: "$1,750", why: "That's half." },
      ],
      answer: 1,
    },
    {
      id: "u6c3-3",
      prompt: "Rent is $800, the deposit is $800 and the application is $45. What do you need to move in?",
      choices: [
        { text: "$800", why: "Add the deposit and the fee." },
        { text: "$845", why: "Don't forget the deposit." },
        { text: "$1,645", why: "$800 + $800 + $45 = $1,645." },
      ],
      answer: 2,
    },
    {
      id: "u6c3-9",
      prompt: "What should you do before you sign a lease?",
      choices: [
        { text: "Pay in cash and ask questions later", why: "Read it before you pay." },
        { text: "Trust what the ad says", why: "The lease is what counts." },
        { text: "Read every rule in it", why: "It's a legal contract." },
      ],
      answer: 2,
    },
    {
      id: "yp1-1",
      prompt: "A home is worth $210,000, and the owner owes $180,000. How much equity is there?",
      choices: [
        { text: "$210,000", why: "That's the whole value. The bank still has a claim on most of it." },
        { text: "$30,000", why: "$210,000 − $180,000." },
        { text: "$180,000", why: "That's the debt." },
      ],
      answer: 1,
    },
    {
      id: "yp1-2",
      prompt: "Your first year in a home, a $6,000 roof repair comes up. Who pays?",
      choices: [
        { text: "You do", why: "Owners pay for repairs. Renters usually don't." },
        { text: "The bank", why: "It lent you money for the house, not for the roof." },
        { text: "The person who sold it", why: "Usually not, unless they hid the problem." },
      ],
      answer: 0,
    },
    {
      id: "yp1-3",
      prompt: "What does an adjustable-rate mortgage do that a fixed-rate one doesn't?",
      choices: [
        { text: "It ends sooner", why: "The length isn't the difference." },
        { text: "It needs no down payment", why: "That's a separate question." },
        { text: "Its payment can go up", why: "The rate can change after the first years." },
      ],
      answer: 2,
    },
  ],
};
