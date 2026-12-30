import type { Section } from "../schema";

export const section3: Section = {
  title: "Homes, cars and shopping",
  lessons: [
    {
      slug: "renting-vs-buying-a-home",
      title: "Renting vs. Buying a Home",
      content: {
        minutes: 4,
        objectives: ["Compare the costs of renting and buying", "Name signs that buying does or doesn't fit"],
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
        example: {
          title: "Ines rents for now",
          body: "Ines may be moved to another city by her job in two years. Buying a $220,000 condo would cost about $7,000 to close, and perhaps $13,000 to sell later. She'd build only about $5,000 of equity in two years. She rents for $1,300 a month and puts $300 a month toward a future down payment.",
        },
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
      slug: "understanding-rent-and-utilities",
      title: "Understanding Rent and Utilities",
      content: {
        minutes: 4,
        objectives: ["Work out what moving in will cost", "Read the key parts of a lease"],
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
        example: {
          title: "What the first month really costs",
          body: "Devon finds a room for $750 a month. On the first day he owes $750 for rent, $750 for the deposit and $40 for the application. Then he pays $60 for his share of the utilities and $180 for a bed. The first month costs $1,780, more than twice the rent.",
        },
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
      slug: "buying-a-car-the-full-cost",
      title: "Buying a Car: The Full Cost",
      content: {
        minutes: 5,
        objectives: ["Add up what a car really costs", "Follow safe steps for buying a used car"],
        explanation: [
          "The price tag is only the start. You also pay sales tax or title fees, registration, insurance, gas, maintenance, repairs and parking. Together these can cost as much each month as the loan payment.",
          "Cars also lose value. A new one can lose around a fifth of its value in the first year. That's why a reliable car that's a few years old is often a better deal.",
          "For a used car, look up its value and reliability, get a vehicle history report, and pay a mechanic you choose to inspect it. It might cost $100 to $200, and it could save you thousands. Look for the Buyers Guide on a dealer's window. \"As is\" means that after you buy, repairs are your problem. Settle the price before you talk about monthly payments, and be ready to walk away.",
        ],
        vocabulary: [
          { term: "Depreciation", meaning: "The value something loses over time." },
          { term: "As is", meaning: "Sold with no promise to fix problems later." },
          { term: "Vehicle history report", meaning: "A record of a car's past, such as crashes and owners." },
        ],
        example: {
          title: "The $200 car payment",
          body: "Jaya thinks a car will cost her $200 a month. Then she adds it up: $200 for the loan, $160 for insurance, $110 for gas, $60 for maintenance and repairs, and $20 for registration and parking. It's $550 a month, so she looks for a cheaper car.",
        },
        activity: {
          kind: "sort",
          prompt: "One time or ongoing?",
          buckets: ["Mostly one time", "Ongoing"],
          items: [
            { text: "Title fee", bucket: 0, why: "You pay it when the car becomes yours." },
            { text: "Insurance", bucket: 1, why: "You need it for as long as you drive." },
            { text: "An inspection before you buy", bucket: 0, why: "It's a small cost that can prevent a big one." },
            { text: "Oil changes and tires", bucket: 1, why: "Every car needs them." },
          ],
        },
        questions: [
          {
            id: "car-cost-1",
            prompt: "A car costs $180 for the loan, $150 for insurance, $100 for gas and $50 for repairs each month. What's the full monthly cost?",
            choices: [
              { text: "$180", why: "That's only the loan." },
              { text: "$330", why: "Add the gas and repairs." },
              { text: "$480", why: "$180 + $150 + $100 + $50 = $480." },
            ],
            answer: 2,
          },
          {
            id: "car-cost-2",
            prompt: "Why have your own mechanic inspect a used car?",
            choices: [
              { text: "The law says you must", why: "It's your choice, and a good one." },
              { text: "They won't hide problems", why: "The seller may not know about them, or may not tell you." },
              { text: "It makes the car new again", why: "It only tells you what shape it's in." },
            ],
            answer: 1,
          },
          {
            id: "car-cost-3",
            prompt: "A used car is sold \"as is.\" The engine fails a week later. Who pays?",
            choices: [
              { text: "Usually you do", why: "That's what \"as is\" means, though some states limit it." },
              { text: "The dealer, always", why: "They made no promise to fix it." },
              { text: "The last owner", why: "They sold it already." },
            ],
            answer: 0,
          },
          {
            id: "car-cost-4",
            prompt: "A new car costs $30,000 and loses 20% in the first year. What's it worth then?",
            choices: [
              { text: "$29,980", why: "20% isn't $20." },
              { text: "$6,000", why: "That's how much it lost." },
              { text: "$24,000", why: "$30,000 × 0.20 = $6,000, and $30,000 − $6,000 = $24,000." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "consumer-rights-and-smart-shopping",
      title: "Consumer Rights and Smart Shopping",
      content: {
        minutes: 4,
        objectives: ["Know what you can and can't return", "Handle a problem with a purchase"],
        explanation: [
          "Many people think every store must take returns. In most places there's no such federal rule. A store sets its own policy, though it can't sell you something defective and lie about it. Check the policy and keep the receipt.",
          "There are some special protections. Under a federal rule, you have three business days to cancel many sales of $25 or more made at your home, such as with a door-to-door seller. It doesn't cover things you buy at a store or online. Warranties are promises to fix or replace a product, and the seller has to honor what's written.",
          "If something goes wrong, go step by step. Contact the seller, explain calmly and say what you want. Put it in writing. If you paid by credit card, you can dispute a charge for something that never came. If that fails, complain to your state's attorney general or consumer protection office.",
        ],
        vocabulary: [
          { term: "Warranty", meaning: "A written promise to fix or replace a product for a set time." },
          { term: "Dispute a charge", meaning: "To ask your card company to look into a payment." },
          { term: "Free trial", meaning: "A free start that often turns into a paid plan unless you cancel." },
        ],
        example: {
          title: "The headphones that never came",
          body: "Cam orders $70 headphones with a credit card. After four weeks there's no package, and the store ignores two emails. Cam sends the card company the order, the emails and a short note. The $70 charge is removed while they look into it. With cash or a gift card, it would have been much harder.",
        },
        activity: {
          kind: "scenario",
          prompt: "You bought $45 shoes online, and the wrong size came. The store says all sales are final. What do you do?",
          choices: [
            { text: "Reread the policy and send photos of the order and the box", outcome: "\"Final sale\" usually covers changing your mind, not the store's mistake. With proof, many stores will fix it." },
            { text: "Dispute the charge with your card company right away", outcome: "It might work, but they'll ask if you tried the store first. Give the store a chance to fix it." },
            { text: "Sell them to a friend for $30", outcome: "You lose $15 but save time. You also gave up on something the store probably owed you." },
          ],
        },
        questions: [
          {
            id: "consumer-1",
            prompt: "You buy a jacket at a store and change your mind. When can you return it?",
            choices: [
              { text: "Always, within three days", why: "The three-day federal rule doesn't cover store purchases." },
              { text: "When the store's policy allows it", why: "Check before you buy, especially on sale items." },
              { text: "Never", why: "Many stores do allow it." },
            ],
            answer: 1,
          },
          {
            id: "consumer-2",
            prompt: "A seller at your door talks you into a $300 vacuum. The next day you regret it. What can you probably do?",
            choices: [
              { text: "Cancel within three business days", why: "A federal rule covers many sales of $25 or more made at your home." },
              { text: "Nothing, because you signed", why: "The rule was made for this." },
              { text: "Keep it and stop paying", why: "Cancel properly, in writing." },
            ],
            answer: 0,
          },
          {
            id: "consumer-3",
            prompt: "You sign up for a free trial that needs your card number. What should you do?",
            choices: [
              { text: "Nothing, because it's free", why: "It may turn into a paid plan." },
              { text: "Use a friend's card number instead", why: "That makes it their problem." },
              { text: "Set a reminder to cancel", why: "Check how to cancel before you sign up." },
            ],
            answer: 2,
          },
          {
            id: "consumer-4",
            prompt: "Your order never arrives, and the seller won't answer. Which way of paying gives you the most help?",
            choices: [
              { text: "Cash", why: "There's nobody to ask for it back." },
              { text: "A gift card", why: "That's like cash." },
              { text: "A credit card", why: "You can dispute charges for things you never got." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "recognizing-financial-scams",
      title: "Recognizing Financial Scams",
      content: {
        minutes: 5,
        objectives: ["Spot the signs most scams share", "Know what to do if you're targeted"],
        explanation: [
          "Scams change, but the pattern doesn't. Someone contacts you out of the blue. They pretend to be a person or company you trust. There's a problem or a prize. You have to act right now, often in secret. And you have to pay in a certain way.",
          "How they want to be paid is the biggest clue. Anyone who says you must pay with gift cards, cryptocurrency, a wire transfer or a payment app is almost surely a scammer. No government agency or real company demands gift cards.",
          "Teens are often targeted with fake jobs, online shopping, game trades and fake checks. With a fake check, you deposit it and send part of the money on. Days later the check bounces, and you owe the bank all of it. If you're targeted, stop, don't reply, and check using a number you look up yourself. Tell someone you trust and report it at ReportFraud.ftc.gov. Being scammed isn't your fault.",
        ],
        vocabulary: [
          { term: "Imposter scam", meaning: "Someone pretending to be a person or company you trust." },
          { term: "Fake check scam", meaning: "You deposit a bad check, send money on, and end up owing it." },
          { term: "Urgency", meaning: "Pressure to act before you can think." },
        ],
        example: {
          title: "The easy online job",
          body: "Tess gets a message: $400 a week to \"process payments\" from home, with no interview. They send her a $1,900 check and tell her to keep $400 and send $1,500 to a supplier. Her bank shows the money the next day, but her uncle warns her that checks can bounce later. She doesn't send anything. Five days later, the check bounces.",
        },
        activity: {
          kind: "sort",
          prompt: "Warning sign or normal?",
          buckets: ["Warning sign", "Normal"],
          items: [
            { text: "\"Pay your fine with gift cards within one hour.\"", bucket: 0, why: "No real agency takes gift cards." },
            { text: "Your bank's app asks you to confirm a purchase you just made", bucket: 1, why: "You started it, and it's in the official app." },
            { text: "\"Don't tell your parents about this offer.\"", bucket: 0, why: "Scammers want you alone with the decision." },
            { text: "A store emails a receipt after you buy something there", bucket: 1, why: "It matches something you did." },
          ],
        },
        questions: [
          {
            id: "scams-1",
            prompt: "A caller says your Social Security number is \"suspended\" and you must pay in cryptocurrency. What is it?",
            choices: [
              { text: "A real call from the government", why: "Numbers don't get suspended, and agencies don't demand crypto." },
              { text: "An imposter scam", why: "Hang up. Don't call the number they give you." },
              { text: "A bank error", why: "It has nothing to do with your bank." },
            ],
            answer: 1,
          },
          {
            id: "scams-2",
            prompt: "You're sent a $2,000 check and told to send $1,600 of it to someone else. What will probably happen?",
            choices: [
              { text: "You'll keep $400", why: "The whole check is likely fake." },
              { text: "The sender will be charged", why: "They're usually impossible to find." },
              { text: "You'll owe the bank", why: "Money showing in your account doesn't mean the check was good." },
            ],
            answer: 2,
          },
          {
            id: "scams-3",
            prompt: "Your \"cousin\" messages from a new account, asking for $200 fast. What should you do first?",
            choices: [
              { text: "Call your cousin on the number you already have", why: "Check using a contact you trust, not the one in the message." },
              { text: "Send $50, just in case", why: "That's still money lost to a scammer." },
              { text: "Ask the account to prove who it is", why: "They may have details from social media." },
            ],
            answer: 0,
          },
          {
            id: "scams-4",
            prompt: "You sent money to a scammer. What's the best next step?",
            choices: [
              { text: "Keep it secret, because it feels embarrassing", why: "It happens to many people, and speed matters." },
              { text: "Send more to get it back", why: "\"Recovery\" offers are often a second scam." },
              { text: "Contact your bank right away", why: "They may be able to stop it. Then report it at ReportFraud.ftc.gov." },
            ],
            answer: 2,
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
      id: "u6c3-4",
      prompt: "Which cost do car buyers often forget?",
      choices: [
        { text: "The price on the windshield", why: "That's hard to miss." },
        { text: "Insurance, gas and repairs", why: "Together they can match the loan payment." },
        { text: "The color", why: "That isn't a separate cost." },
      ],
      answer: 1,
    },
    {
      id: "u6c3-5",
      prompt: "What does \"as is\" mean when you buy a used car?",
      choices: [
        { text: "It has been fully repaired", why: "It makes no promise about its condition." },
        { text: "You can return it for a month", why: "You usually can't." },
        { text: "You pay for repairs after you buy it", why: "Get it inspected first." },
      ],
      answer: 2,
    },
    {
      id: "u6c3-6",
      prompt: "You bought a shirt at a store and don't like it. What decides if you can return it?",
      choices: [
        { text: "The store's policy", why: "There's usually no federal right to return something just because you changed your mind." },
        { text: "A federal three-day rule", why: "That covers certain sales away from a store." },
        { text: "The brand of the shirt", why: "The store sets the rules." },
      ],
      answer: 0,
    },
    {
      id: "u6c3-7",
      prompt: "Which way of paying is a sure sign of a scam when someone demands it?",
      choices: [
        { text: "A credit card", why: "It gives you the right to dispute a charge." },
        { text: "Gift cards", why: "No real company or agency demands them." },
        { text: "A check to your landlord", why: "That's a common way to pay rent." },
      ],
      answer: 1,
    },
    {
      id: "u6c3-8",
      prompt: "A message says your account will be closed in 10 minutes unless you tap a link. What's the safest move?",
      choices: [
        { text: "Tap it quickly", why: "Hurrying you is the trick." },
        { text: "Reply and ask if it's real", why: "A scammer will say yes." },
        { text: "Open the company's app or site yourself", why: "If there's a real problem, you'll see it there." },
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
      id: "u6c3-10",
      prompt: "You deposit a check, and the money shows up the next day. What does that prove?",
      choices: [
        { text: "The check is good", why: "Banks can make money available before a check fully clears." },
        { text: "Nothing yet", why: "Never send on money from a check you weren't expecting." },
        { text: "The sender is honest", why: "It says nothing about them." },
      ],
      answer: 1,
    },
  ],
};
