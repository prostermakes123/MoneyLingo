import type { Section } from "../schema";

export const section2: Section = {
  title: "Scores and reports",
  lessons: [
    {
      slug: "what-is-a-credit-score",
      title: "What Is a Credit Score?",
      content: {
        minutes: 4,
        objectives: ["Explain what a credit score tells a lender", "Describe how a score can change what you pay"],
        explanation: [
          "A credit score is a number that estimates how likely you are to pay back what you borrow. Most scores run from 300 to 850, and higher is better. It's worked out from the information in your credit reports.",
          "Lenders use it to decide if they'll lend to you and at what rate. Landlords may check your credit, and so may some insurance companies where state law allows it. A higher score can mean cheaper loans and more choices.",
          "You don't have just one score. Different companies use different formulas and reports, so your numbers can vary. A score isn't a grade on you as a person. It doesn't include your income, your savings, your race or your religion.",
        ],
        vocabulary: [
          { term: "Credit score", meaning: "A number that estimates how likely you are to repay what you borrow." },
          { term: "Creditworthy", meaning: "Seen by lenders as likely to pay back a loan." },
        ],
        example: {
          title: "Two offers for the same car",
          body: "Ravi and Jess each borrow $12,000 for four years. Ravi's strong score gets him a 5% rate, and he pays about $1,260 in interest. Jess has missed payments, so she's offered 14%, and pays about $3,740. It's the same car, and it costs Jess about $2,480 more.",
        },
        activity: {
          kind: "sort",
          prompt: "Is it used in your credit score?",
          buckets: ["Used", "Not used"],
          items: [
            { text: "If you've paid your bills on time", bucket: 0, why: "It's the most important part of most scores." },
            { text: "How much money is in your savings account", bucket: 1, why: "Scores look at borrowing. Your savings aren't in your credit report." },
            { text: "Your salary", bucket: 1, why: "A lender may ask about it, but it isn't in the score." },
            { text: "How much of your credit limit you're using", bucket: 0, why: "Using most of your limit can lower your score." },
          ],
        },
        questions: [
          {
            id: "credit-score-1",
            prompt: "What does a credit score try to predict?",
            choices: [
              { text: "How rich you'll be", why: "It says nothing about wealth. A high earner can have a low score." },
              { text: "How likely you are to repay", why: "Lenders use it to judge risk." },
              { text: "How much you should spend", why: "That's what a budget is for." },
            ],
            answer: 1,
          },
          {
            id: "credit-score-2",
            prompt: "Which score would most likely get the lowest loan rate?",
            choices: [
              { text: "580", why: "Lenders would see more risk and charge more." },
              { text: "670", why: "That's decent, but higher scores usually do better." },
              { text: "790", why: "Most scores go up to 850, so this one is strong." },
            ],
            answer: 2,
          },
          {
            id: "credit-score-3",
            prompt: "Your score is 720 on one site and 735 on another. Why?",
            choices: [
              { text: "They use different formulas or reports", why: "Small differences are normal." },
              { text: "One of the sites must be a scam", why: "It's normal for scores to differ." },
              { text: "Your score doubles as an average of the two", why: "There's no single official score." },
            ],
            answer: 0,
          },
          {
            id: "credit-score-4",
            prompt: "Which of these can a low score lead to?",
            choices: [
              { text: "Higher income taxes", why: "Taxes don't depend on your credit." },
              { text: "A lower grade point average", why: "School and credit aren't linked." },
              { text: "Paying more interest on a loan", why: "Lenders charge more when they see more risk." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "the-main-factors-behind-credit-scores",
      title: "The Main Factors Behind Credit Scores",
      content: {
        minutes: 4,
        objectives: ["Name the five factors in a common score", "Pick the habits that matter most"],
        explanation: [
          "FICO, a widely used type of score, weighs five things. Payment history counts for about 35%. Amounts owed, including your utilization, is about 30%. The other three are smaller: length of history (15%), new credit (10%) and the mix of accounts (10%).",
          "So two habits do most of the work: pay on time, every time, and keep balances low next to your limits. A payment that's 30 or more days late can be reported and stay on your report for seven years.",
          "Applying for several cards in a short time can lower your score a little, because it can look like you're short of money. Checking your own credit never hurts it. And you don't need to carry a balance to build credit. Paying in full works just as well, and it's free.",
        ],
        vocabulary: [
          { term: "Payment history", meaning: "Your record of paying on time or late." },
          { term: "Hard inquiry", meaning: "A lender's check of your credit when you apply to borrow." },
          { term: "Soft inquiry", meaning: "A check that doesn't affect your score, such as checking your own." },
        ],
        example: {
          title: "Nico's two mistakes",
          body: "Nico has a card with a $500 limit. He heard that carrying a balance builds credit, so he always owes about $400. That's 80% of his limit, which pulls his score down, and he pays interest too. He pays it off, sets up automatic payments and keeps the balance under $100. Over the next months his score climbs.",
        },
        activity: {
          kind: "sort",
          prompt: "What does it do to your score?",
          buckets: ["Helps", "Hurts", "No effect"],
          items: [
            { text: "Paying every bill on time for a year", bucket: 0, why: "Payment history is the biggest factor." },
            { text: "Using 95% of your credit limit", bucket: 1, why: "High utilization looks risky." },
            { text: "Checking your own credit report", bucket: 2, why: "That's a soft inquiry, so look as often as you like." },
            { text: "Applying for five cards in one month", bucket: 1, why: "Each application can add a hard inquiry." },
          ],
        },
        questions: [
          {
            id: "score-factors-1",
            prompt: "Which factor counts the most in a FICO score?",
            choices: [
              { text: "Payment history", why: "It's about 35% of the score." },
              { text: "The mix of accounts", why: "That's only about 10%." },
              { text: "New credit", why: "That's about 10% too." },
            ],
            answer: 0,
          },
          {
            id: "score-factors-2",
            prompt: "A friend says you must carry a balance to build credit. What's true?",
            choices: [
              { text: "Your friend is right, so leave a little unpaid", why: "That only costs you interest." },
              { text: "You need at least 50% utilization", why: "That would probably lower your score." },
              { text: "Paying in full builds credit too", why: "You get the good record without paying interest." },
            ],
            answer: 2,
          },
          {
            id: "score-factors-3",
            prompt: "Which will likely hurt your score the most?",
            choices: [
              { text: "Checking your score every week", why: "That's a soft inquiry. It has no effect." },
              { text: "A payment that's 45 days late", why: "Once it's 30 days late it can be reported, and it can stay for seven years." },
              { text: "Paying your bill a week early", why: "That's on time, so it helps." },
            ],
            answer: 1,
          },
          {
            id: "score-factors-4",
            prompt: "You owe $700 on a $1,000 limit. What would help your score soonest?",
            choices: [
              { text: "Paying the balance down to $200", why: "That takes your utilization from 70% to 20%." },
              { text: "Opening three new cards today", why: "New applications can lower your score." },
              { text: "Closing the card with the balance on it", why: "You'd still owe the $700, and you'd have less total credit." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "how-credit-history-works",
      title: "How Credit History Works",
      content: {
        minutes: 4,
        objectives: ["Explain how a credit history begins", "Choose safe ways to start building one"],
        explanation: [
          "Your credit history is the record of how you've borrowed and repaid. Lenders report your accounts to three big companies: Equifax, Experian and TransUnion. They're called credit bureaus.",
          "Having no history is different from having a bad one, but it can still make borrowing hard, because lenders have nothing to go on. Good ways to start include a secured card, a small credit-builder loan, or being an authorized user on the card of someone who pays on time.",
          "Time helps. Most negative marks drop off after seven years, and some bankruptcies after ten. Accounts paid on time can stay on your report and keep helping you. Older accounts help too, so think before you close your first card if it has no annual fee.",
        ],
        vocabulary: [
          { term: "Credit bureau", meaning: "A company that collects records of how people borrow and repay." },
          { term: "Credit-builder loan", meaning: "A small loan made to help you build a payment record." },
          { term: "Credit invisible", meaning: "Having no credit record at the bureaus." },
        ],
        example: {
          title: "Imani starts at 18",
          body: "Imani's aunt has paid her card on time for ten years, and adds Imani as an authorized user. A year later Imani opens a secured card and uses it for one small bill a month. By 21 she has a record of on-time payments, so she can rent an apartment without a cosigner.",
        },
        activity: {
          kind: "sort",
          prompt: "Good way to start, or risky?",
          buckets: ["Good start", "Risky"],
          items: [
            { text: "A secured card used for one small bill a month", bucket: 0, why: "Low spending and on-time payments build a good record." },
            { text: "Borrowing a payday loan to \"build credit\"", bucket: 1, why: "These cost a lot, and paying them on time usually isn't reported." },
            { text: "Becoming an authorized user on a responsible relative's card", bucket: 0, why: "Their good record can help yours." },
            { text: "Cosigning a friend's car loan", bucket: 1, why: "If your friend doesn't pay, you owe the money, and your credit suffers." },
          ],
        },
        questions: [
          {
            id: "credit-history-1",
            prompt: "What do credit bureaus do?",
            choices: [
              { text: "Lend money to people with no credit", why: "They don't lend. They collect records." },
              { text: "Set the interest rate on your loans", why: "Lenders set the rates." },
              { text: "Keep records of how people borrow and repay", why: "Lenders send them the information." },
            ],
            answer: 2,
          },
          {
            id: "credit-history-2",
            prompt: "Dev has never borrowed anything. What will lenders see?",
            choices: [
              { text: "Little or no record", why: "That can make it harder to borrow, even though he's done nothing wrong." },
              { text: "A perfect score", why: "You need some history to have a score." },
              { text: "The lowest score possible", why: "No history isn't the same as a bad one." },
            ],
            answer: 0,
          },
          {
            id: "credit-history-3",
            prompt: "How long can a late payment usually stay on your report?",
            choices: [
              { text: "One month", why: "It lasts much longer." },
              { text: "Seven years", why: "That's true for most negative information." },
              { text: "Your whole life", why: "Most marks drop off in time." },
            ],
            answer: 1,
          },
          {
            id: "credit-history-4",
            prompt: "Your aunt adds you as an authorized user, then stops paying her bills. What could happen?",
            choices: [
              { text: "Nothing, since it's her card", why: "Her record on that card can show on your report too." },
              { text: "You'd be charged with a crime", why: "Missing payments isn't a crime, and the debt is hers." },
              { text: "Your credit could be hurt", why: "Choose someone reliable. You can also ask to be taken off." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "what-is-a-credit-report",
      title: "What Is a Credit Report?",
      content: {
        minutes: 4,
        objectives: ["Tell a credit report from a credit score", "Get your report safely, for free"],
        explanation: [
          "A credit report is the detailed record behind your score. Think of the score as a grade and the report as all the work that went into it. Each of the three bureaus keeps its own report, so they may not match exactly.",
          "You can see yours for free. AnnualCreditReport.com is the only site authorized for the free reports the law gives you, and you can check each bureau's report there once a week. Watch out for sites with similar names that sell subscriptions.",
          "Check at least once a year, and before you apply for a big loan. You're looking for mistakes and for accounts you didn't open, which can be a sign of identity theft. If you're under 18, you usually won't have a report. If one exists, someone may be using your information.",
        ],
        vocabulary: [
          { term: "Credit report", meaning: "A detailed record of your credit accounts and payments." },
          { term: "AnnualCreditReport.com", meaning: "The authorized site for your free credit reports." },
        ],
        example: {
          title: "Marcus finds a stranger's card",
          body: "Marcus is 20 and has one credit card. Before renting an apartment, he checks his three free reports. One lists a store card he never opened, with $900 owed. He reports it as fraud and disputes it with the bureau. If he hadn't looked, the landlord might have found it first.",
        },
        activity: {
          kind: "sort",
          prompt: "Report, score or neither?",
          buckets: ["Credit report", "Credit score", "Neither"],
          items: [
            { text: "A list of your accounts and when you opened them", bucket: 0, why: "The report has the details." },
            { text: "A single number, such as 710", bucket: 1, why: "That's a score." },
            { text: "Your checking account balance", bucket: 2, why: "Bank balances aren't part of your credit record." },
            { text: "A note that a payment was 60 days late", bucket: 0, why: "Late payments are listed on the report." },
          ],
        },
        questions: [
          {
            id: "credit-report-1",
            prompt: "How is a credit report different from a credit score?",
            choices: [
              { text: "They're two names for the same thing", why: "One is a detailed record, and the other is a number." },
              { text: "The report has the details behind the number", why: "Scores are worked out from what's in reports." },
              { text: "The report shows your income and savings", why: "Neither one shows those." },
            ],
            answer: 1,
          },
          {
            id: "credit-report-2",
            prompt: "Where can you get the free reports the law gives you?",
            choices: [
              { text: "AnnualCreditReport.com", why: "It's the only authorized site for them." },
              { text: "Any site with \"free credit\" in its name", why: "Some of those sell subscriptions or steal information." },
              { text: "Your state's motor vehicle office", why: "It handles licenses, not credit." },
            ],
            answer: 0,
          },
          {
            id: "credit-report-3",
            prompt: "Why should you look at the reports from all three bureaus?",
            choices: [
              { text: "The law says you have to", why: "It's a good idea, not a rule." },
              { text: "Your score is all three added together", why: "Scores aren't added up like that." },
              { text: "A mistake may show up on only one", why: "Each bureau keeps its own records." },
            ],
            answer: 2,
          },
          {
            id: "credit-report-4",
            prompt: "You're 16, and you find out you have a credit report with two loans on it. What does that suggest?",
            choices: [
              { text: "Your school opened them for you", why: "Schools don't do that." },
              { text: "Someone may have used your identity", why: "Tell a parent or guardian, and report it at IdentityTheft.gov." },
              { text: "It's normal at 16", why: "Most people under 18 have no report." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "how-to-read-a-credit-report",
      title: "How to Read a Credit Report",
      content: {
        minutes: 5,
        objectives: ["Find the main parts of a credit report", "Dispute a mistake"],
        explanation: [
          "Reports have four main parts. Personal information lists your name, addresses and birth date. Accounts shows each card and loan, with its balance, limit and payment record. Then come collections and public records, such as bankruptcies, and a list of who has checked your credit.",
          "Read it like a detective. Do you know every account? Are the balances about right? Is any payment marked late when you paid on time? Is there an address you've never lived at?",
          "If something's wrong, dispute it with the bureau that shows it, and with the company that reported it. It's free. Explain the mistake, and send copies of anything that proves it. The bureau generally has 30 days to investigate. Nobody can remove information that's true, so avoid companies that charge you and promise to.",
        ],
        vocabulary: [
          { term: "Dispute", meaning: "A formal request to fix a mistake." },
          { term: "Collections", meaning: "Debts that were handed to a company that tries to collect them." },
          { term: "In good standing", meaning: "An account that's paid as agreed." },
        ],
        example: {
          title: "Grace gets it fixed",
          body: "Grace's report says her March card payment was 30 days late. Her bank statement shows she paid on March 3. She files a free dispute online with the bureau and attaches the statement. She tells the card company too. Three weeks later the late mark is gone.",
        },
        activity: {
          kind: "sort",
          prompt: "Is this worth disputing?",
          buckets: ["Dispute it", "Leave it"],
          items: [
            { text: "A loan you never took out", bucket: 0, why: "It may be a mix-up or identity theft. Act quickly." },
            { text: "A late payment you really did make late", bucket: 1, why: "It's accurate, so it stays. Its effect fades with time." },
            { text: "A card you paid off, still shown as owing $300", bucket: 0, why: "Check the date first, since updates can take a month. If it's still wrong, dispute it." },
            { text: "An old address where you used to live", bucket: 1, why: "That's normal. It's only a worry if you never lived there." },
          ],
        },
        questions: [
          {
            id: "read-report-1",
            prompt: "Where on the report would you check for a card you don't recognize?",
            choices: [
              { text: "Personal information", why: "That's your name, addresses and birth date." },
              { text: "Accounts", why: "It lists every card and loan reported in your name." },
              { text: "Inquiries", why: "That shows who checked your credit. It can also be a clue, but accounts are listed separately." },
            ],
            answer: 1,
          },
          {
            id: "read-report-2",
            prompt: "Your report shows a late payment, but you paid on time. What should you do?",
            choices: [
              { text: "Dispute it and send proof", why: "It's free, and the bureau has to look into it." },
              { text: "Pay a company to clean your report", why: "You can do it yourself for free." },
              { text: "Ignore it, since it will drop off next month", why: "It could stay for seven years." },
            ],
            answer: 0,
          },
          {
            id: "read-report-3",
            prompt: "A company says it can erase true late payments for $400. What should you think?",
            choices: [
              { text: "It's a fair price for a better score", why: "Nobody can legally remove accurate information." },
              { text: "It works if you pay extra for speed", why: "Paying more doesn't change the rules." },
              { text: "It's a promise nobody can keep", why: "Walk away. Disputing real mistakes costs nothing." },
            ],
            answer: 2,
          },
          {
            id: "read-report-4",
            prompt: "Two reports are correct, and one shows a wrong balance. Who do you contact first?",
            choices: [
              { text: "The police", why: "This is a records mistake, not a crime." },
              { text: "All of your past employers", why: "They have nothing to do with it." },
              { text: "The bureau with the error, and the company that reported it", why: "Fixing it at both keeps the mistake from coming back." },
            ],
            answer: 2,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u3c2-1",
      prompt: "Most credit scores fall in which range?",
      choices: [
        { text: "0 to 100", why: "That's a school grade. Credit scores use bigger numbers." },
        { text: "300 to 850", why: "Higher is better." },
        { text: "1 to 10", why: "Scores use a much wider scale." },
      ],
      answer: 1,
    },
    {
      id: "u3c2-2",
      prompt: "Which of these is not part of your credit score?",
      choices: [
        { text: "Your savings balance", why: "Scores look at borrowing and repaying, not savings." },
        { text: "Your payment history", why: "It's the biggest factor." },
        { text: "Your credit utilization", why: "It's part of amounts owed, about 30%." },
      ],
      answer: 0,
    },
    {
      id: "u3c2-3",
      prompt: "Which habit helps your score the most?",
      choices: [
        { text: "Opening a new card every month", why: "Many applications can lower it." },
        { text: "Always owing a little on your card", why: "You'd pay interest for no benefit." },
        { text: "Paying on time, every time", why: "Payment history is about 35% of a FICO score." },
      ],
      answer: 2,
    },
    {
      id: "u3c2-4",
      prompt: "You check your own credit report. What happens to your score?",
      choices: [
        { text: "It drops 5 points", why: "Only applying to borrow adds a hard inquiry." },
        { text: "Nothing", why: "It's a soft inquiry." },
        { text: "It goes up for being responsible", why: "Checking doesn't raise it, but it helps you catch mistakes." },
      ],
      answer: 1,
    },
    {
      id: "u3c2-5",
      prompt: "What's a safe first step to build credit?",
      choices: [
        { text: "Cosign a loan for a friend", why: "You'd owe the money if your friend stopped paying." },
        { text: "Use a secured card for one small bill", why: "Pay it in full each month to build a good record." },
        { text: "Max out a card and pay it off slowly", why: "You'd owe interest and have high utilization." },
      ],
      answer: 1,
    },
    {
      id: "u3c2-6",
      prompt: "How often can you get a free report from each bureau at AnnualCreditReport.com?",
      choices: [
        { text: "Once a week", why: "All three bureaus offer this." },
        { text: "Once in your life", why: "You can check far more often." },
        { text: "Only after you're turned down for a loan", why: "You don't need a reason." },
      ],
      answer: 0,
    },
    {
      id: "u3c2-7",
      prompt: "How long do most negative marks stay on your report?",
      choices: [
        { text: "30 days", why: "That's about how long a bureau has to look into a dispute." },
        { text: "Two years", why: "It's longer." },
        { text: "Seven years", why: "Some bankruptcies can stay for ten." },
      ],
      answer: 2,
    },
    {
      id: "u3c2-8",
      prompt: "Your report lists a loan you never took out. What's the best response?",
      choices: [
        { text: "Pay it, so your score doesn't drop", why: "You don't owe it, and paying could confuse things." },
        { text: "Dispute it and report identity theft", why: "Act fast so it doesn't grow." },
        { text: "Wait and see if it goes away", why: "It could get worse while you wait." },
      ],
      answer: 1,
    },
    {
      id: "u3c2-9",
      prompt: "Your balance is $300 on a $400 limit. Why might your score drop?",
      choices: [
        { text: "You're using 75% of your limit", why: "$300 ÷ $400 = 0.75, which is far above 30%." },
        { text: "$300 is over the legal limit", why: "There's no such law." },
        { text: "Scores drop when you use any credit", why: "Light use with on-time payments helps." },
      ],
      answer: 0,
    },
    {
      id: "u3c2-10",
      prompt: "Why does no credit history make borrowing harder?",
      choices: [
        { text: "It means you have debts you're hiding", why: "It means there's nothing to show." },
        { text: "The law bans lending to new borrowers", why: "Plenty of lenders work with beginners." },
        { text: "Lenders can't tell how you'll handle a loan", why: "With no record, you're harder to judge." },
      ],
      answer: 2,
    },
  ],
};
