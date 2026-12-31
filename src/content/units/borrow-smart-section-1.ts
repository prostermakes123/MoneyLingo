import type { Section } from "../schema";

export const section1: Section = {
  title: "Cards without the trap",
  lessons: [
    {
      slug: "what-is-interest-on-debt",
      title: "Using Tomorrow's Money Today",
      content: {
        minutes: 5,
        objectives: ["Explain what credit costs", "Name three things that change the total"],
        opening: {
          kind: "scenario",
          prompt: "A $300 bike would get you to work. You can save $50 a month, or borrow and pay back $340 over a year. What do you do?",
          choices: [
            { text: "Save for six months", outcome: "You pay $300 and own it. You need another way to work until then." },
            { text: "Borrow", outcome: "You ride today. The extra $40 is the price of not waiting." },
            { text: "Buy a used one for $120", outcome: "You wait about ten weeks and borrow nothing." },
          ],
        },
        explanation: [
          "Credit means getting something now and paying for it later. A loan gives you one amount to pay back in set payments. A credit card is revolving credit: you can borrow, pay it back and borrow again, up to a limit.",
          "The price is interest, a percent of what you owe for as long as you owe it. Three things decide the total: how much you borrow, the rate, and how long you take. Lenders charge less to people who look likely to repay, based on their income, debts and record.",
          "Each loan payment is split. Part covers interest, and the rest lowers the principal. Early on, more goes to interest because you owe more. Paying extra toward the principal shrinks every interest charge after it.",
        ],
        vocabulary: [
          { term: "Credit", meaning: "Getting money, goods or services now with a promise to pay later." },
          { term: "Revolving credit", meaning: "Credit you can use, pay back and use again, up to a limit." },
          { term: "Principal", meaning: "The amount you first save or borrow, before any interest." },
          { term: "Term", meaning: "How long you have to pay back a loan." },
        ],
        warmUp: {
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
        example: { title: "Where Lucas's $50 goes", body: "Lucas owes $1,000 at 12% a year, which is 1% a month. In the first month, interest is $10. He pays $50, so $10 covers interest and $40 lowers his debt to $960. Next month interest is $9.60, so a little more of his $50 goes to the debt." },
        activity: {
          kind: "sort",
          prompt: "Does it raise or lower the total interest?",
          buckets: ["Raises it", "Lowers it"],
          items: [
            { text: "Taking six years to pay instead of three", bucket: 0, why: "You're charged interest for twice as long." },
            { text: "Making a bigger down payment", bucket: 1, why: "You borrow less, so there's less to charge interest on." },
            { text: "Accepting a 15% rate instead of 9%", bucket: 0, why: "A higher rate makes every month cost more." },
            { text: "Paying an extra $20 toward the principal each month", bucket: 1, why: "A smaller balance means smaller interest charges." },
          ],
        },
        questions: [
          {
            id: "credit-2",
            prompt: "Tess borrows $80, pays it back, then borrows $50 more without applying again. What is she using?",
            choices: [
              { text: "A credit card", why: "You can borrow, repay and borrow again, up to your limit." },
              { text: "A car loan", why: "You get one amount and pay it off in set payments." },
              { text: "A savings account", why: "That's your own money. Nobody is lending to you." },
            ],
            answer: 0,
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
          {
            id: "debt-interest-1",
            prompt: "You owe $500 at 24% a year, or 2% a month. How much interest builds up in one month?",
            choices: [
              { text: "$120", why: "That's a whole year of interest." },
              { text: "$10", why: "$500 × 0.02 = $10." },
              { text: "$2", why: "That's 2% of $100, not of $500." },
            ],
            answer: 1,
          },
          {
            id: "debt-interest-2",
            prompt: "You pay $60 on a loan, and $15 of it is interest. How much does your debt go down?",
            choices: [
              { text: "$45", why: "$60 − $15 = $45." },
              { text: "$60", why: "The interest has to be covered first." },
              { text: "$75", why: "Interest takes away from your payment. It doesn't add to it." },
            ],
            answer: 0,
          },
          {
            id: "debt-interest-4",
            prompt: "Two loans are both for $5,000 at 8%. One lasts 2 years and the other lasts 5. Which costs more in total?",
            choices: [
              { text: "The 2-year loan, because the payments are bigger", why: "Each payment is bigger, but there are far fewer of them." },
              { text: "The 5-year loan", why: "You pay interest for three more years." },
              { text: "They cost the same, since the rate is the same", why: "Time matters as well as the rate." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "understanding-apr",
      title: "Read a Card Offer",
      content: {
        minutes: 5,
        objectives: ["Find the costs in a card offer", "Use APR to compare"],
        opening: {
          kind: "scenario",
          prompt: "A letter says: \"You're pre-approved! 0% for 6 months, then 29.99%. $95 a year.\" What's your first thought?",
          choices: [
            { text: "Free money for six months", outcome: "Only if you pay it all off by then. After that it's close to 30%, and the $95 is due either way." },
            { text: "What will I really pay?", outcome: "Good question. The answer is in the APR after the offer, the annual fee and your own habits." },
            { text: "Shred it", outcome: "You skip the risk. When you do want a card, you can compare offers yourself." },
          ],
        },
        explanation: [
          "A credit card lets you borrow for each purchase, up to a limit. APR, the annual percentage rate, is the yearly cost of borrowing. On many loans it includes some fees too, so it's better for comparing than the interest rate alone. Divide it by 12 for a monthly rate: 24% APR is about 2% a month.",
          "One card can have several APRs: for purchases, for cash advances, and a low one that ends. Then look for an annual fee, late fees and cash advance fees. Rewards are nice, but interest usually costs more than rewards pay.",
          "If you're under 21, you can only get your own card if you show you can make the payments yourself, or someone 21 or older signs with you. Common first steps are a secured card, which needs a deposit, or being an authorized user on a parent's card.",
        ],
        vocabulary: [
          { term: "APR", meaning: "Annual percentage rate: the yearly cost of borrowing." },
          { term: "Annual fee", meaning: "A yearly charge for having the card." },
          { term: "Secured card", meaning: "A credit card backed by a deposit you pay up front." },
          { term: "Authorized user", meaning: "Someone allowed to use another person's card account." },
        ],
        warmUp: {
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
        example: { title: "Leo's first card", body: "Leo is 19 and has a part-time job. He gets a secured card by putting down a $200 deposit, so his limit is $200. He charges his $15 phone plan each month and pays the full bill. He pays no interest, and he's building a record of on-time payments." },
        activity: {
          kind: "sort",
          prompt: "Which offer costs less?",
          buckets: ["Offer A", "Offer B"],
          items: [
            { text: "A: 12% APR for 2 years. B: 18% APR for 2 years. Same amount", bucket: 0, why: "Same amount and time, so the lower APR wins." },
            { text: "A: 15% APR. B: 10% APR. Same amount and time", bucket: 1, why: "B has the lower yearly cost." },
            { text: "A: 0% for 3 months, then 29%. B: 14% the whole time. You need 2 years to pay", bucket: 1, why: "The 0% ends quickly, and most of your two years would be at 29%." },
            { text: "A: $1,000 at 10% for 1 year. B: $1,000 at 10% for 3 years", bucket: 0, why: "The APR is the same, but B charges interest for longer." },
          ],
        },
        questions: [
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
            id: "apr-2",
            prompt: "A card has an 18% APR. About how much is that per month?",
            choices: [
              { text: "18%", why: "That's for a full year." },
              { text: "6%", why: "Divide by 12 months, not 3." },
              { text: "1.5%", why: "18 ÷ 12 = 1.5." },
            ],
            answer: 2,
          },
          {
            id: "apr-3",
            prompt: "A card offers 0% for six months. What should you check first?",
            choices: [
              { text: "The color of the card", why: "That won't cost you anything." },
              { text: "The APR after six months", why: "Any balance left will be charged that rate." },
              { text: "If the store gives out free bags", why: "The rate matters far more." },
            ],
            answer: 1,
          },
          {
            id: "apr-4",
            prompt: "You owe $1,200 on a card with a 20% APR. About how much interest builds up in one month?",
            choices: [
              { text: "$20", why: "20% ÷ 12 is about 1.67%, and $1,200 × 0.0167 is about $20." },
              { text: "$240", why: "That's about a full year." },
              { text: "$2", why: "Check the decimal. 1% of $1,200 is already $12." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "how-credit-cards-work",
      title: "One Month With a Credit Card",
      content: {
        minutes: 5,
        objectives: ["Follow one billing cycle", "Use a card without paying interest"],
        opening: {
          kind: "scenario",
          prompt: "Your first card bill: $240 owed, $25 minimum, due in three weeks. You have $300. What do you pay?",
          choices: [
            { text: "$25", outcome: "You're on time, and you'll pay interest on the other $215." },
            { text: "$240", outcome: "You pay no interest at all. The purchases cost you exactly what they cost." },
            { text: "$120", outcome: "Better than the minimum. The half you didn't pay still gets charged interest." },
          ],
        },
        explanation: [
          "Debit takes money from your checking account right away. Credit uses the bank's money, and you get a bill about once a month. The statement shows what you owe, the smallest payment allowed and the due date.",
          "Most cards have a grace period of at least 21 days between the statement and the due date. Pay the full statement balance by then, and you owe no interest on purchases. Pay less, and the rest is charged interest, and new purchases can start building interest right away.",
          "Paying 30 or more days late can hurt your credit. Set up automatic payment so you never miss. Credit has one edge over debit: if a thief uses your card number, federal law limits what you owe to $50, and your own cash isn't gone while the bank looks into it.",
        ],
        vocabulary: [
          { term: "Statement balance", meaning: "The total you owed when the cycle ended." },
          { term: "Minimum payment", meaning: "The least you must pay on a debt each month." },
          { term: "Grace period", meaning: "Time to pay your statement in full without interest." },
        ],
        warmUp: {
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
        example: { title: "Hana's June", body: "Hana's cycle ends June 5 with a balance of $240, due June 28. On June 10 she buys a $30 book, which goes on the next statement. On June 25 she pays the full $240. She owes no interest, and the $30 isn't due until late July." },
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
            id: "card-cycle-1",
            prompt: "Your statement says $412, with a $25 minimum. How do you use the card and pay no interest?",
            choices: [
              { text: "Pay $25 on time", why: "That only avoids a late fee." },
              { text: "Pay $412 by the due date", why: "Most cards charge no interest on purchases when you pay the whole statement each month." },
              { text: "Pay $206 now and the rest next month", why: "The other half will be charged interest." },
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
      title: "How Much of Your Limit Is Too Much?",
      content: {
        minutes: 4,
        objectives: ["Explain what a credit limit is", "Work out credit utilization"],
        opening: {
          kind: "scenario",
          prompt: "Your card has a $500 limit. You owe $90, and you want a $380 game console. What do you do?",
          choices: [
            { text: "Put it on the card", outcome: "You'd owe $470, or 94% of your limit. That can pull your score down and is hard to pay off." },
            { text: "Save up first", outcome: "You wait, and your score and budget stay healthy." },
            { text: "Ask for a higher limit", outcome: "The bank may say yes. You still can't afford any more than you could yesterday." },
          ],
        },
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
        example: { title: "Sofia's $400 surprise", body: "Sofia has a $1,000 limit and usually owes about $100, or 10%. Then she charges a $400 car repair. Now she owes $500, which is 50%. She pays $300 before the statement closes, so the bill shows $200, or 20%." },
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
      id: "u3c1-10",
      prompt: "When is a credit card's cash back worth it?",
      choices: [
        { text: "When you pay in full every month", why: "Then you keep the reward and owe no interest." },
        { text: "When you carry a balance to earn more", why: "Interest will cost more than you earn." },
        { text: "When you buy things you don't need", why: "Spending $100 to get $2 back leaves you $98 poorer." },
      ],
      answer: 0,
    },
    {
      id: "u3c3-2",
      prompt: "You owe $800 at 1.5% a month. How much interest builds up in a month?",
      choices: [
        { text: "$12", why: "$800 × 0.015 = $12." },
        { text: "$120", why: "That's 15%." },
        { text: "$1.50", why: "That's 1.5% of $100." },
      ],
      answer: 0,
    },
    {
      id: "u3c3-4",
      prompt: "A card has a 27% APR. About what is the monthly rate?",
      choices: [
        { text: "27%", why: "That's for the year." },
        { text: "0.27%", why: "Divide 27 by 12, not by 100." },
        { text: "2.25%", why: "27 ÷ 12 = 2.25." },
      ],
      answer: 2,
    },
  ],
};
