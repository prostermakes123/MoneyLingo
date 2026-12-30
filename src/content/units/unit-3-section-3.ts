import type { Section } from "../schema";

export const section3: Section = {
  title: "What debt costs",
  lessons: [
    {
      slug: "what-is-interest-on-debt",
      title: "What Is Interest on Debt?",
      content: {
        minutes: 4,
        objectives: ["Explain why debt costs more than you borrowed", "Name three things that change the total cost"],
        explanation: [
          "In Unit 2, interest was money you earned. With debt, it's money you pay. The lender charges a percent of what you owe for as long as you owe it.",
          "Three things decide the total: how much you borrow, the rate, and how long you take. Borrow less, get a lower rate or pay it back sooner, and you pay less interest.",
          "On most loans, each payment is split in two. Part covers the interest that has built up, and the rest lowers the principal. Early on, more goes to interest because you owe more. Paying extra toward the principal shrinks every interest charge that comes after it.",
        ],
        vocabulary: [
          { term: "Principal", meaning: "The amount you borrowed and still owe, not counting interest." },
          { term: "Term", meaning: "How long you have to pay back a loan." },
          { term: "Finance charge", meaning: "The cost of borrowing, in dollars." },
        ],
        example: {
          title: "Where Lucas's $50 goes",
          body: "Lucas owes $1,000 at 12% a year, which is 1% a month. In the first month, interest is $10. He pays $50, so $10 covers interest and $40 lowers his debt to $960. Next month interest is $9.60, so a little more of his $50 goes to the debt.",
        },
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
            id: "debt-interest-3",
            prompt: "Why does paying a loan back sooner cost less?",
            choices: [
              { text: "Lenders give your interest back", why: "Interest you've paid isn't returned. You avoid future interest." },
              { text: "The rate goes down each year", why: "On a fixed-rate loan it stays the same." },
              { text: "Interest has less time to build up", why: "Fewer months means fewer interest charges." },
            ],
            answer: 2,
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
      title: "Understanding APR",
      content: {
        minutes: 4,
        objectives: ["Explain what APR includes", "Compare two loans using APR"],
        explanation: [
          "APR stands for annual percentage rate. It's the yearly cost of borrowing, shown as a percent. On many loans it includes certain fees as well as interest, so it's a fairer way to compare than the interest rate alone.",
          "To estimate a credit card's monthly rate, divide the APR by 12. A 24% APR is about 2% a month. On a $500 balance, that's about $10 a month. A card can have several APRs: one for purchases, a higher one for cash advances, and sometimes a low one that ends after a few months.",
          "Lenders must tell you the APR before you sign. Compare loans of the same length, and look at the total you'll pay as well. A fixed APR stays the same. A variable one can go up or down.",
        ],
        vocabulary: [
          { term: "APR", meaning: "Annual percentage rate: the yearly cost of borrowing." },
          { term: "Introductory rate", meaning: "A low rate that ends after a set time." },
          { term: "Origination fee", meaning: "A charge for setting up a loan." },
        ],
        example: {
          title: "Two $2,000 loans",
          body: "Both loans last one year. Loan A has a 9% interest rate and a $100 fee. Loan B has an 11% rate and no fee. Loan A looks cheaper, but the fee alone is 5% of what you borrow. When Kofi compares APRs, Loan B's is lower, so he picks B.",
        },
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
            id: "apr-1",
            prompt: "Why is APR better for comparing loans than the plain interest rate?",
            choices: [
              { text: "It can include fees", why: "That shows more of the real cost." },
              { text: "It's always the lower number", why: "With fees added, it's often higher." },
              { text: "It tells you the monthly payment", why: "That depends on the amount and the time too." },
            ],
            answer: 0,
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
      slug: "minimum-payments-explained",
      title: "Minimum Payments Explained",
      content: {
        minutes: 4,
        objectives: ["Explain what the minimum payment does and doesn't do", "Compare the cost of small and large payments"],
        explanation: [
          "The minimum payment is the least you can pay and still be on time. It's often around 1% to 3% of the balance plus interest, or a set amount such as $25 or $35, whichever is more.",
          "Paying it avoids a late fee and protects your payment history. But most of it can go to interest, so your debt hardly moves. Your statement has to show how long it would take to pay off the balance with minimum payments, and what that would cost.",
          "If you can't pay in full, pay as much over the minimum as you can. Even a small extra amount helps, because all of it lowers the balance. And if you can't make the minimum, call the card company before the due date. Some have hardship plans.",
        ],
        vocabulary: [
          { term: "Minimum payment", meaning: "The least you can pay and still be on time." },
          { term: "Hardship plan", meaning: "Easier terms a lender may offer if you're struggling." },
        ],
        example: {
          title: "$1,000, three ways",
          body: "Say you owe $1,000 at 24% APR and stop using the card. Pay $25 a month, and it takes 82 months and about $1,030 in interest. Pay $50, and it's 26 months and about $290. Pay $100, and it's 12 months and about $127. Doubling the payment from $25 to $50 saves about $740.",
        },
        activity: {
          kind: "scenario",
          prompt: "You owe $600 at 24% APR. What will you pay each month?",
          choices: [
            { text: "$30 a month", outcome: "You're done in 26 months and pay about $174 in interest. It's easier each month, but you're paying for over two years." },
            { text: "$60 a month", outcome: "You're done in 12 months and pay about $76 in interest. That saves nearly $100 compared with paying $30." },
            { text: "Wait and pay nothing this month", outcome: "You'd probably get a late fee, and interest keeps building. After 30 days, the late payment can show on your credit report." },
          ],
        },
        questions: [
          {
            id: "minimum-payments-1",
            prompt: "What does making the minimum payment on time do for you?",
            choices: [
              { text: "It stops interest from building up", why: "Interest is still charged on what's left." },
              { text: "It avoids a late fee", why: "It also protects your payment history. It just doesn't lower the debt much." },
              { text: "It pays off the card in a year", why: "With a large balance it can take many years." },
            ],
            answer: 1,
          },
          {
            id: "minimum-payments-2",
            prompt: "You owe $1,000 at 2% interest a month and pay $25. How much does your debt drop?",
            choices: [
              { text: "$25", why: "Interest takes $20 of it first." },
              { text: "$20", why: "That's the interest." },
              { text: "$5", why: "$1,000 × 0.02 = $20 of interest, so only $5 is left for the debt." },
            ],
            answer: 2,
          },
          {
            id: "minimum-payments-3",
            prompt: "You can pay $15 more than the minimum. Is it worth it?",
            choices: [
              { text: "Yes, all of it lowers your balance", why: "The interest is already covered, so extra money goes straight to the debt." },
              { text: "No, only paying in full makes a difference", why: "Every extra dollar cuts future interest." },
              { text: "No, the bank will raise your minimum", why: "Paying more doesn't do that." },
            ],
            answer: 0,
          },
          {
            id: "minimum-payments-4",
            prompt: "You lose your job and can't make the minimum. What should you do?",
            choices: [
              { text: "Ignore the bills until you find work", why: "Fees and late marks add up fast." },
              { text: "Get a cash advance from the same card", why: "That adds a fee and more debt." },
              { text: "Call the card company before it's due", why: "They may lower the payment for a while." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "how-credit-card-debt-builds",
      title: "How Credit Card Debt Builds",
      content: {
        minutes: 4,
        objectives: ["Explain how a small balance turns into a large one", "Choose a plan to pay debt off"],
        explanation: [
          "Card debt rarely starts with one big purchase. It grows when you spend a bit more than you pay each month. Interest is added to the balance, and then interest is charged on that too.",
          "Fees speed it up. Miss a due date and you may owe a late fee, and some cards then raise your rate. Meanwhile the thing you bought may be long gone while you're still paying for it.",
          "To get out, stop adding to the balance, pay at least the minimum on everything, and put any extra toward one debt. The avalanche method goes after the highest rate first, which costs the least. The snowball method goes after the smallest balance first, which gives you quick wins. Either one works if you stick with it.",
        ],
        vocabulary: [
          { term: "Avalanche method", meaning: "Paying extra on the debt with the highest rate first." },
          { term: "Snowball method", meaning: "Paying extra on the smallest debt first." },
          { term: "Late fee", meaning: "A charge for missing the due date." },
        ],
        example: {
          title: "Tasha's extra $50",
          body: "Tasha charges $200 a month and pays $150. After a year of that she has added $600 of debt, plus about $70 in interest at 24% APR. No single month felt like a problem. She stops using the card and starts paying $100 a month, and it's gone in about eight months.",
        },
        activity: {
          kind: "sort",
          prompt: "Does the debt grow or shrink?",
          buckets: ["Grows", "Shrinks"],
          items: [
            { text: "You charge $120 and pay $80 each month", bucket: 0, why: "You add $40 a month, plus interest." },
            { text: "You stop using the card and pay double the minimum", bucket: 1, why: "Nothing new is added, and more goes to the balance." },
            { text: "You skip a payment to buy concert tickets", bucket: 0, why: "A late fee and interest are added to what you owe." },
            { text: "You put a $200 birthday gift toward the balance", bucket: 1, why: "All of it lowers the debt, and the interest that follows." },
          ],
        },
        questions: [
          {
            id: "card-debt-1",
            prompt: "You charge $300 and pay $250 every month. What happens over six months?",
            choices: [
              { text: "You break even", why: "You're paying less than you charge." },
              { text: "You add over $300 of debt", why: "$50 × 6 = $300, plus interest." },
              { text: "You pay the debt down by $250", why: "The new charges are bigger than the payments." },
            ],
            answer: 1,
          },
          {
            id: "card-debt-2",
            prompt: "You owe $400 at 28% and $900 at 12%. Which gets the extra money with the avalanche method?",
            choices: [
              { text: "The $400 at 28%", why: "It has the highest rate, so it costs you the most per dollar." },
              { text: "The $900 at 12%", why: "It's bigger, but each dollar costs less." },
              { text: "Split it evenly", why: "That works too, but it isn't the avalanche method." },
            ],
            answer: 0,
          },
          {
            id: "card-debt-3",
            prompt: "What's the best first step when card debt is growing?",
            choices: [
              { text: "Get another card to pay for groceries", why: "That can add more debt." },
              { text: "Close your eyes and hope", why: "The interest won't wait." },
              { text: "Stop adding new charges", why: "You can't empty a tub with the water running." },
            ],
            answer: 2,
          },
          {
            id: "card-debt-4",
            prompt: "Why might someone choose the snowball method, even if it costs a bit more?",
            choices: [
              { text: "It lowers the interest rate", why: "The rates stay the same." },
              { text: "Quick wins help them keep going", why: "Clearing a small debt early can be motivating." },
              { text: "The bank requires it", why: "You choose the order, as long as every minimum is paid." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "good-debt-vs-bad-debt",
      title: "Good Debt vs. Bad Debt",
      content: {
        minutes: 4,
        objectives: ["Judge if borrowing is likely to be worth it", "Spot loans that are designed to trap you"],
        explanation: [
          "People often call debt good if it helps you earn more or own something that may gain value, and the rate is low. Examples are a reasonable student loan or a mortgage. Bad debt has a high rate and pays for something that's soon used up.",
          "These labels are only a starting point. A degree you don't finish or a house you can't afford can turn \"good\" debt bad. A car loan loses on value, but it may be the only way to get to a job. Ask what it costs in total, what it gives you, and if you could still pay if something went wrong.",
          "Some loans are especially risky. A payday loan might charge $15 for every $100 you borrow for two weeks. That's an APR of almost 400%. Many people can't repay it all at once, so they borrow again and pay the fee again.",
        ],
        vocabulary: [
          { term: "Payday loan", meaning: "A small, short loan with a very high cost, due on your next payday." },
          { term: "Depreciate", meaning: "To lose value over time, as most cars do." },
        ],
        example: {
          title: "Two $3,000 loans",
          body: "Ben borrows $3,000 at 7% for a certificate that raises his pay by $4,000 a year. Carl puts a $3,000 vacation on a card at 25% and pays it off over three years. Ben's loan costs a few hundred dollars and pays for itself. Carl's costs about $1,300 in interest, and the trip was over in a week.",
        },
        activity: {
          kind: "sort",
          prompt: "More likely to help or to hurt?",
          buckets: ["More likely to help", "More likely to hurt"],
          items: [
            { text: "A small loan for training that leads to a better-paid job", bucket: 0, why: "It can raise your income, if you finish and the pay is real." },
            { text: "A payday loan to buy a gaming console", bucket: 1, why: "The cost is huge, and the console isn't urgent." },
            { text: "Paying for restaurant meals on a card at 27% over two years", bucket: 1, why: "You'd still be paying long after the meals are gone." },
            { text: "A mortgage with payments that fit comfortably in the budget", bucket: 0, why: "Homes can gain value, though it isn't guaranteed." },
          ],
        },
        questions: [
          {
            id: "good-bad-debt-1",
            prompt: "What makes debt more likely to be worth it?",
            choices: [
              { text: "It has a low rate and helps you earn or own more", why: "It still has to fit your budget." },
              { text: "It has the smallest monthly payment", why: "A small payment can hide a long, costly loan." },
              { text: "Your friends have the same loan", why: "Their money situation may be nothing like yours." },
            ],
            answer: 0,
          },
          {
            id: "good-bad-debt-2",
            prompt: "A payday lender charges $15 to borrow $100 for two weeks. You renew it four times. How much have you paid in fees after five periods?",
            choices: [
              { text: "$15", why: "That's only the first two weeks." },
              { text: "$60", why: "Count the first loan as well as the four renewals." },
              { text: "$75", why: "$15 × 5 = $75, and you still owe the $100." },
            ],
            answer: 2,
          },
          {
            id: "good-bad-debt-3",
            prompt: "When can a student loan turn into a bad deal?",
            choices: [
              { text: "When the school is close to home", why: "Living at home can lower the cost." },
              { text: "When you borrow a lot and don't finish", why: "You'd owe the money without the degree that was meant to help you repay it." },
              { text: "When it has a fixed rate", why: "A fixed rate makes payments easier to predict." },
            ],
            answer: 1,
          },
          {
            id: "good-bad-debt-4",
            prompt: "You need $150 for a car repair before payday. Which should you try first?",
            choices: [
              { text: "Your emergency fund", why: "It costs nothing in interest, and this is what it's for." },
              { text: "A payday loan", why: "Try almost anything else first, such as a payment plan with the shop." },
              { text: "A cash advance from a credit card", why: "It usually has a fee, and interest starts the same day." },
            ],
            answer: 0,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u3c3-1",
      prompt: "Which change lowers the total interest on a loan?",
      choices: [
        { text: "A longer term", why: "You'd pay interest for more months." },
        { text: "A higher APR", why: "That raises the cost." },
        { text: "Borrowing less", why: "There's less for the lender to charge interest on." },
      ],
      answer: 2,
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
      id: "u3c3-3",
      prompt: "What can APR include that a plain interest rate leaves out?",
      choices: [
        { text: "Your credit score", why: "The score can affect your APR, but it isn't part of it." },
        { text: "Certain loan fees", why: "So it shows more of the true cost." },
        { text: "Your monthly budget", why: "Only you know that." },
      ],
      answer: 1,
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
    {
      id: "u3c3-5",
      prompt: "You owe $1,000 at 24% APR. Which payment costs the least in the end?",
      choices: [
        { text: "$25 a month", why: "It takes 82 months and costs about $1,030 in interest." },
        { text: "$100 a month", why: "It takes 12 months and costs about $127 in interest." },
        { text: "$50 a month", why: "It takes 26 months and costs about $290 in interest." },
      ],
      answer: 1,
    },
    {
      id: "u3c3-6",
      prompt: "Why does paying only the minimum take so long?",
      choices: [
        { text: "Much of it covers interest", why: "Little is left to lower the balance." },
        { text: "The bank holds your payment for a month", why: "Payments are credited promptly." },
        { text: "Minimum payments don't count toward the debt", why: "They do, but not by much." },
      ],
      answer: 0,
    },
    {
      id: "u3c3-7",
      prompt: "You charge $90 more than you pay each month. After four months, how much debt have you added, before interest?",
      choices: [
        { text: "$90", why: "That's one month." },
        { text: "$360", why: "$90 × 4 = $360." },
        { text: "$225", why: "Multiply $90 by all four months." },
      ],
      answer: 1,
    },
    {
      id: "u3c3-8",
      prompt: "Which debt comes first with the avalanche method?",
      choices: [
        { text: "The oldest one", why: "Age doesn't matter here." },
        { text: "The smallest one", why: "That's the snowball method." },
        { text: "The one with the highest rate", why: "It costs the most for each dollar you owe." },
      ],
      answer: 2,
    },
    {
      id: "u3c3-9",
      prompt: "Which borrowing is most likely to pay off?",
      choices: [
        { text: "A low-rate loan for training you'll finish and use", why: "It can raise your income." },
        { text: "A credit card balance for a holiday trip", why: "The trip ends, and the interest doesn't." },
        { text: "A payday loan for new clothes", why: "The fees are very high for something that can wait." },
      ],
      answer: 0,
    },
    {
      id: "u3c3-10",
      prompt: "Why are payday loans so hard to escape?",
      choices: [
        { text: "They last for 30 years", why: "They're usually due in about two weeks." },
        { text: "They're illegal to pay back early", why: "You can pay early. The trouble is having the money." },
        { text: "The whole amount is due fast, so people borrow again", why: "Each time adds another fee." },
      ],
      answer: 2,
    },
  ],
};
