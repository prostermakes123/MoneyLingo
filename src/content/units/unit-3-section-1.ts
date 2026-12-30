import type { Section } from "../schema";

export const section1: Section = {
  title: "Credit cards",
  lessons: [
    {
      slug: "what-is-credit",
      title: "What Is Credit?",
      content: {
        minutes: 4,
        objectives: ["Explain what credit is", "Name what lenders look at before they lend"],
        explanation: [
          "Credit is the ability to get something now and pay for it later. Someone trusts you with money, goods or a service, and you promise to pay it back. That trust usually has a price: interest, fees or both.",
          "Credit comes in two main shapes. A loan gives you one amount that you pay back in set payments. A credit card is revolving credit: you can borrow, pay it back and borrow again, up to a limit.",
          "Lenders want to know if you'll pay them back. They look at your income, what you already owe and how you've handled credit before. People with a strong record usually get lower rates, so good habits now can save you money for years.",
        ],
        vocabulary: [
          { term: "Credit", meaning: "Getting money, goods or services now with a promise to pay later." },
          { term: "Lender", meaning: "The person or business that lends the money." },
          { term: "Revolving credit", meaning: "Credit you can use, pay back and use again, up to a limit." },
        ],
        example: {
          title: "Two ways to get a bike",
          body: "Mei wants a $300 bike. She could save $50 a month and buy it in six months for $300. Or she could borrow and ride it today, then pay back $340 over a year. Credit gets her the bike sooner, and the extra $40 is the price of not waiting.",
        },
        activity: {
          kind: "sort",
          prompt: "Is this credit?",
          buckets: ["Credit", "Not credit"],
          items: [
            { text: "You take home a phone today and pay for it over 24 months", bucket: 0, why: "You have the phone before you've paid for it." },
            { text: "You pay cash for lunch", bucket: 1, why: "You paid in full on the spot, so you owe nothing." },
            { text: "You borrow $5,000 for a car", bucket: 0, why: "A loan is money now and payments later." },
            { text: "You buy a $25 gift card with your debit card", bucket: 1, why: "The money came straight from your account. Nobody lent you anything." },
          ],
        },
        questions: [
          {
            id: "credit-1",
            prompt: "What are you doing when you use credit?",
            choices: [
              { text: "Spending money you've already saved", why: "That's paying with cash or a debit card." },
              { text: "Borrowing, with a promise to pay later", why: "Someone else pays now, and you owe them." },
              { text: "Getting a discount from the store", why: "Credit often makes something cost more, not less." },
            ],
            answer: 1,
          },
          {
            id: "credit-2",
            prompt: "Which of these is revolving credit?",
            choices: [
              { text: "A credit card", why: "You can borrow, repay and borrow again, up to your limit." },
              { text: "A car loan", why: "You get one amount and pay it off in set payments." },
              { text: "A savings account", why: "That's your own money. Nobody is lending to you." },
            ],
            answer: 0,
          },
          {
            id: "credit-3",
            prompt: "Why would a lender ask about your income?",
            choices: [
              { text: "To decide how much tax you owe", why: "Lenders don't set taxes." },
              { text: "To share it with your friends and family", why: "Lenders use it to make a decision, not to announce it." },
              { text: "To judge if you can afford the payments", why: "Income is one sign that you'll be able to pay the loan back." },
            ],
            answer: 2,
          },
          {
            id: "credit-4",
            prompt: "You borrow $200 and pay back $230. What does the extra $30 stand for?",
            choices: [
              { text: "A tip for the lender", why: "It isn't optional. You agreed to it when you borrowed." },
              { text: "The cost of borrowing", why: "Interest and fees are the price of using someone else's money." },
              { text: "Money you'll get back at the end", why: "It's a cost, so it doesn't come back." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "debit-vs-credit",
      title: "Debit vs. Credit",
      content: {
        minutes: 4,
        objectives: ["Compare what happens to your money with each card", "Choose the card that fits the situation"],
        explanation: [
          "The two cards look almost the same, but the money comes from different places. Debit takes money from your checking account. Credit uses the bank's money, and you get a bill later.",
          "Each has strengths. With debit, you can't build up a card balance you'll owe interest on. Credit cards can help you build a credit history if you pay on time. If you don't pay the full bill, though, you'll usually owe interest.",
          "Fraud works differently too. With a stolen credit card, federal law limits what you owe for charges you didn't make to $50, and many cards make it $0. With a stolen debit card, your own money is gone while the bank looks into it, and your possible loss grows if you're slow to report it.",
        ],
        vocabulary: [
          { term: "Debit card", meaning: "A card that pays from your own checking account." },
          { term: "Credit card", meaning: "A card that borrows money you pay back later." },
          { term: "Fraud", meaning: "Someone tricks you or uses your information to take money." },
        ],
        example: {
          title: "The same $80 shoes",
          body: "Andre pays for $80 shoes with debit, and his balance drops from $200 to $120. Bea pays with credit, and her checking account doesn't change. Three weeks later a bill for $80 arrives. She pays all of it, so the shoes cost her $80 too. If she'd paid only part, she'd owe interest on the rest.",
        },
        activity: {
          kind: "sort",
          prompt: "Debit or credit?",
          buckets: ["Debit", "Credit"],
          items: [
            { text: "The money leaves your checking account soon after you pay", bucket: 0, why: "Debit uses money you already have." },
            { text: "You get a bill at the end of the month", bucket: 1, why: "The card company paid first, and now you pay it back." },
            { text: "Paying on time can help you build a credit history", bucket: 1, why: "Card companies usually report your payments. Everyday debit purchases usually aren't reported." },
            { text: "A purchase could overdraw your account", bucket: 0, why: "Only debit draws straight from checking." },
          ],
        },
        questions: [
          {
            id: "debit-credit-1",
            prompt: "You have $50 in checking and pay for a $40 meal with a credit card. How much is in checking right after?",
            choices: [
              { text: "$10", why: "That would be true with a debit card." },
              { text: "$50", why: "The card company paid. You'll owe $40 on your bill." },
              { text: "$0", why: "Nothing was taken from checking." },
            ],
            answer: 1,
          },
          {
            id: "debit-credit-2",
            prompt: "You tend to spend more than you planned. Why might debit suit you better?",
            choices: [
              { text: "You can't build up a card balance and owe interest", why: "You're using your own money, so there's no bill to carry." },
              { text: "Debit cards make everything cheaper", why: "The price is the same either way." },
              { text: "Debit cards can never be stolen", why: "Any card can be stolen. Report it fast." },
            ],
            answer: 0,
          },
          {
            id: "debit-credit-3",
            prompt: "A thief uses your credit card number. How much can federal law make you pay?",
            choices: [
              { text: "Everything the thief spent", why: "The law protects you from most of it." },
              { text: "Half of what the thief spent", why: "The limit is a fixed amount, not a share." },
              { text: "$50 at most", why: "And many cards promise you'll owe nothing." },
            ],
            answer: 2,
          },
          {
            id: "debit-credit-4",
            prompt: "When does a credit card purchase cost the same as a debit purchase?",
            choices: [
              { text: "When you make the minimum payment", why: "You'd owe interest on the rest." },
              { text: "When you pay the full bill on time", why: "On most cards, you then owe no interest on purchases." },
              { text: "Always, because the price tag is the same", why: "Interest can make it cost far more later." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-a-credit-card",
      title: "What Is a Credit Card?",
      content: {
        minutes: 4,
        objectives: ["Explain what a credit card company does", "Name the main costs to compare"],
        explanation: [
          "A credit card lets you borrow for each purchase, up to a limit. The bank that gives you the card pays the store. Then it sends you a bill, called a statement, about once a month.",
          "Cards aren't free just because they arrive in the mail. Look for the interest rate, called the APR. Look for an annual fee, late fees, and extra charges for cash advances, which means getting cash from the card. Rewards can be nice, but interest usually costs more than rewards pay.",
          "Under federal law, if you're under 21 you can only get your own card if you show you can make the payments yourself, or if someone 21 or older signs on with you. Some teens start as an authorized user on a parent's card. A secured card, which needs a deposit, is another common first step.",
        ],
        vocabulary: [
          { term: "Annual fee", meaning: "A yearly charge for having the card." },
          { term: "Authorized user", meaning: "Someone allowed to use another person's card account." },
          { term: "Secured card", meaning: "A credit card backed by a deposit you pay up front." },
        ],
        example: {
          title: "Leo's first card",
          body: "Leo is 19 and has a part-time job. He gets a secured card by putting down a $200 deposit, so his limit is $200. He charges his $15 phone plan each month and pays the full bill. He pays no interest, and he's building a record of on-time payments.",
        },
        activity: {
          kind: "sort",
          prompt: "Is it a cost or a benefit?",
          buckets: ["Cost", "Benefit"],
          items: [
            { text: "A $95 annual fee", bucket: 0, why: "You pay it every year, even if you never use the card." },
            { text: "1% cash back on purchases", bucket: 1, why: "It's a real perk, as long as you aren't paying interest." },
            { text: "A 5% fee for a cash advance", bucket: 0, why: "Getting cash this way often costs a fee plus interest from the first day." },
            { text: "Protection from charges you didn't make", bucket: 1, why: "The law limits what you owe for fraud." },
          ],
        },
        questions: [
          {
            id: "credit-card-1",
            prompt: "Who pays the store when you use a credit card?",
            choices: [
              { text: "You do, straight from your checking account", why: "That's debit." },
              { text: "The bank that gave you the card", why: "You owe the bank, and it bills you later." },
              { text: "The store waits until you pay your bill", why: "The store gets paid within days, no matter when you pay." },
            ],
            answer: 1,
          },
          {
            id: "credit-card-2",
            prompt: "A card pays 2% back on purchases but charges 24% interest a year. You carry a balance all year. What's likely?",
            choices: [
              { text: "Interest costs you more than the rewards", why: "Rewards only win if you pay the bill in full." },
              { text: "Rewards cancel out the interest", why: "2% is far smaller than 24%." },
              { text: "You pay nothing because of the rewards", why: "Rewards don't remove interest." },
            ],
            answer: 0,
          },
          {
            id: "credit-card-3",
            prompt: "You're 18 and want your own credit card. What does federal law require?",
            choices: [
              { text: "A high school diploma", why: "It isn't about school." },
              { text: "At least two years with a bank", why: "There's no rule like that." },
              { text: "Proof you can pay, or a cosigner who's 21 or older", why: "The rule applies until you turn 21." },
            ],
            answer: 2,
          },
          {
            id: "credit-card-4",
            prompt: "What makes a secured card different?",
            choices: [
              { text: "It can't be used online", why: "It works like other credit cards." },
              { text: "You put down a deposit first", why: "The deposit protects the bank if you don't pay." },
              { text: "It takes money from checking for each purchase", why: "That's debit. A secured card still sends you a bill." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "how-credit-cards-work",
      title: "How Credit Cards Work",
      content: {
        minutes: 5,
        objectives: ["Follow a purchase from the store to the bill", "Use the grace period to avoid interest"],
        explanation: [
          "Credit cards run on a cycle of about a month. Everything you buy in that time goes on one statement. The statement shows what you owe, the smallest payment allowed and the due date.",
          "Most cards have a grace period, which is the time between the statement and the due date. By law it's at least 21 days if the card offers one. Pay the full statement balance by then, and you owe no interest on purchases.",
          "If you pay less than the full balance, the rest is charged interest. You usually lose the grace period too, so new purchases can start building interest right away. Paying late can add a fee, and being 30 or more days late can hurt your credit.",
        ],
        vocabulary: [
          { term: "Statement balance", meaning: "The total you owed when the cycle ended." },
          { term: "Minimum payment", meaning: "The smallest amount you can pay and still be on time." },
          { term: "Grace period", meaning: "Time to pay your statement in full without interest." },
        ],
        example: {
          title: "Hana's June",
          body: "Hana's cycle ends June 5 with a balance of $240, due June 28. On June 10 she buys a $30 book, which goes on the next statement. On June 25 she pays the full $240. She owes no interest, and the $30 isn't due until late July.",
        },
        activity: {
          kind: "sort",
          prompt: "Will you owe interest on purchases?",
          buckets: ["No interest", "Interest"],
          items: [
            { text: "You pay the full statement balance two days early", bucket: 0, why: "Paying in full by the due date keeps your grace period." },
            { text: "You pay the minimum on time", bucket: 1, why: "It avoids a late fee, but the rest of the balance is charged interest." },
            { text: "You pay half the bill on time", bucket: 1, why: "The half you left is charged interest." },
            { text: "You buy something after the statement ends and pay last month's bill in full", bucket: 0, why: "The new purchase goes on the next bill, with its own due date." },
          ],
        },
        questions: [
          {
            id: "card-cycle-1",
            prompt: "Which payment avoids interest on purchases?",
            choices: [
              { text: "The minimum payment", why: "That only avoids a late fee." },
              { text: "The full statement balance", why: "Pay it by the due date, and most cards charge no interest." },
              { text: "Half the balance", why: "The other half will be charged interest." },
            ],
            answer: 1,
          },
          {
            id: "card-cycle-2",
            prompt: "Your statement balance is $180. You've bought $40 more since then. How much must you pay by the due date to avoid interest?",
            choices: [
              { text: "$220", why: "You can pay it all, but the $40 isn't due until the next bill." },
              { text: "$40", why: "That's the new spending. The $180 is what's due now." },
              { text: "$180", why: "The statement balance is what counts." },
            ],
            answer: 2,
          },
          {
            id: "card-cycle-3",
            prompt: "What does the grace period give you?",
            choices: [
              { text: "Time to pay in full with no interest", why: "It's at least 21 days on cards that offer one." },
              { text: "Permission to skip a payment", why: "You still have to pay by the due date." },
              { text: "A lower price on purchases", why: "Prices don't change." },
            ],
            answer: 0,
          },
          {
            id: "card-cycle-4",
            prompt: "You'll be on a trip when your bill is due. What's the smartest move?",
            choices: [
              { text: "Pay when you get back, a week late", why: "You could be charged a late fee and interest." },
              { text: "Set up automatic payment for the full balance", why: "It pays on time without you, as long as checking has enough." },
              { text: "Cut up the card so the bill can't arrive", why: "You'd still owe the money." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "understanding-credit-limits",
      title: "Understanding Credit Limits",
      content: {
        minutes: 4,
        objectives: ["Explain what a credit limit is", "Work out credit utilization"],
        explanation: [
          "A credit limit is the most you can owe on a card at one time. The bank sets it based on things like your income and credit record. A limit isn't a goal or a budget. It's how much the bank will risk, not how much you can afford.",
          "How much of your limit you use matters. This share is called credit utilization: balance ÷ limit. If you owe $150 on a $500 limit, you're using $150 ÷ $500 = 30%. Many experts suggest staying under 30%, and lower is better.",
          "If you try to go over your limit, the purchase will probably be declined. Paying during the month frees up room. If a bank offers you a higher limit, you can say no if you think it would tempt you to spend.",
        ],
        vocabulary: [
          { term: "Credit limit", meaning: "The most you can owe on a card at one time." },
          { term: "Available credit", meaning: "Your limit minus what you owe." },
          { term: "Credit utilization", meaning: "The share of your limit you're using." },
        ],
        example: {
          title: "Sofia's $400 surprise",
          body: "Sofia has a $1,000 limit and usually owes about $100, or 10%. Then she charges a $400 car repair. Now she owes $500, which is 50%. She pays $300 before the statement closes, so the bill shows $200, or 20%.",
        },
        activity: {
          kind: "sort",
          prompt: "What's the utilization?",
          buckets: ["Under 30%", "30% or more"],
          items: [
            { text: "$50 owed on a $500 limit", bucket: 0, why: "$50 ÷ $500 = 10%." },
            { text: "$450 owed on a $900 limit", bucket: 1, why: "$450 ÷ $900 = 50%." },
            { text: "$400 owed on a $2,000 limit", bucket: 0, why: "$400 ÷ $2,000 = 20%." },
            { text: "$285 owed on a $300 limit", bucket: 1, why: "$285 ÷ $300 = 95%. The dollars are small, but it's nearly the whole limit." },
          ],
        },
        questions: [
          {
            id: "credit-limit-1",
            prompt: "Your limit is $800 and you owe $200. What's your available credit?",
            choices: [
              { text: "$1,000", why: "That adds them. What you owe uses up the limit." },
              { text: "$200", why: "That's what you owe." },
              { text: "$600", why: "$800 − $200 = $600." },
            ],
            answer: 2,
          },
          {
            id: "credit-limit-2",
            prompt: "You owe $240 on a card with a $600 limit. What's your utilization?",
            choices: [
              { text: "40%", why: "$240 ÷ $600 = 0.40." },
              { text: "24%", why: "Divide by the limit, not by 1,000." },
              { text: "60%", why: "That's the share you haven't used." },
            ],
            answer: 0,
          },
          {
            id: "credit-limit-3",
            prompt: "Your bank raises your limit from $500 to $2,000. What does that mean for your budget?",
            choices: [
              { text: "You can afford $1,500 more", why: "Your income hasn't changed, and anything you borrow has to be paid back." },
              { text: "Nothing, since your income is the same", why: "A limit is what the bank will risk. It isn't extra money." },
              { text: "You have to spend more to keep the card", why: "There's no such rule." },
            ],
            answer: 1,
          },
          {
            id: "credit-limit-4",
            prompt: "What's a quick way to lower your utilization?",
            choices: [
              { text: "Pay down the balance", why: "Owing less means using a smaller share of the limit." },
              { text: "Close your other cards", why: "That can raise it, because you'd have less total credit." },
              { text: "Ask for a lower limit", why: "The same balance would then be a bigger share." },
            ],
            answer: 0,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u3c1-1",
      prompt: "What's the difference between a loan and a credit card?",
      choices: [
        { text: "A loan never charges interest", why: "Most loans do." },
        { text: "A card lets you borrow again as you pay it back", why: "That's revolving credit. A loan is one amount with set payments." },
        { text: "A card uses the money in your checking account", why: "That's a debit card." },
      ],
      answer: 1,
    },
    {
      id: "u3c1-2",
      prompt: "You pay $60 with debit. What happens?",
      choices: [
        { text: "$60 leaves your checking account", why: "Debit uses your own money." },
        { text: "You owe the bank $60 next month", why: "That's credit." },
        { text: "Your credit limit drops by $60", why: "Debit cards don't have a credit limit." },
      ],
      answer: 0,
    },
    {
      id: "u3c1-3",
      prompt: "Which fee do you pay just for having a card?",
      choices: [
        { text: "A late fee", why: "That's for missing the due date." },
        { text: "A cash advance fee", why: "That's for getting cash from the card." },
        { text: "An annual fee", why: "You pay it once a year, even if you don't use the card." },
      ],
      answer: 2,
    },
    {
      id: "u3c1-4",
      prompt: "Your statement balance is $320, and the minimum is $25. What should you pay to avoid interest on purchases?",
      choices: [
        { text: "$25", why: "You'd be on time, but you'd owe interest on the rest." },
        { text: "$160", why: "Half still leaves $160 to be charged interest." },
        { text: "$320", why: "Paying it in full by the due date keeps your grace period." },
      ],
      answer: 2,
    },
    {
      id: "u3c1-5",
      prompt: "You owe $90 on a $300 limit. What's your utilization?",
      choices: [
        { text: "90%", why: "That treats the dollars as a percent. Divide by the limit." },
        { text: "30%", why: "$90 ÷ $300 = 0.30." },
        { text: "27%", why: "That would be about $81 on a $300 limit." },
      ],
      answer: 1,
    },
    {
      id: "u3c1-6",
      prompt: "A thief uses your credit card number for $700. What's the most federal law can make you pay?",
      choices: [
        { text: "$50", why: "And many cards promise $0." },
        { text: "$350", why: "The limit isn't half." },
        { text: "$700", why: "The law protects you from most of it." },
      ],
      answer: 0,
    },
    {
      id: "u3c1-7",
      prompt: "Tom is 19 with no income and wants his own credit card. What would he need?",
      choices: [
        { text: "Good grades", why: "Lenders don't ask for grades." },
        { text: "A cosigner who's 21 or older", why: "Under 21, you need your own way to pay or a cosigner." },
        { text: "Nothing special, since he's over 18", why: "The rule runs until 21." },
      ],
      answer: 1,
    },
    {
      id: "u3c1-8",
      prompt: "What usually happens if you pay only part of your bill?",
      choices: [
        { text: "The rest is forgiven", why: "You still owe it." },
        { text: "The bank closes the card", why: "Paying at least the minimum keeps the account in good standing." },
        { text: "You owe interest on what's left", why: "And new purchases may start building interest right away." },
      ],
      answer: 2,
    },
    {
      id: "u3c1-9",
      prompt: "Your card has a $5,000 limit. How much should you plan to spend with it?",
      choices: [
        { text: "Up to $5,000", why: "That's the bank's limit, not your budget." },
        { text: "What your budget can pay off each month", why: "Then you never owe interest on purchases." },
        { text: "At least $1,500, to use 30%", why: "30% is a ceiling to stay under, not a target." },
      ],
      answer: 1,
    },
    {
      id: "u3c1-10",
      prompt: "When is a credit card's cash back worth it?",
      choices: [
        { text: "When you pay in full every month", why: "Then you keep the reward and owe no interest." },
        { text: "When you carry a balance to earn more", why: "Interest will cost more than you earn." },
        { text: "When you buy things you don't need", why: "Spending $100 to get $2 back leaves you $98 poorer." },
      ],
      answer: 0,
    },
  ],
};
