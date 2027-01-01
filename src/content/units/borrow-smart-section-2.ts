import type { Section } from "../schema";

export const section2: Section = {
  title: "Your borrowing record",
  lessons: [
    {
      slug: "how-to-read-a-credit-report",
      title: "The File Lenders Keep on You",
      content: {
        minutes: 6,
        objectives: ["Know what's in a credit report", "Dispute a mistake"],
        opening: {
          kind: "scenario",
          prompt: "A company you've never heard of has a file with your name, your addresses and every loan you've had. What do you do?",
          choices: [
            { text: "Demand they delete it", outcome: "It's legal, and you can't remove facts that are true. You can fix what's wrong." },
            { text: "Ask to see it", outcome: "You have that right, and it's free. Mistakes happen, and only you can spot them." },
            { text: "Ignore it", outcome: "A lender or landlord may read it before you do." },
          ],
        },
        explanation: [
          "Lenders report how you borrow and repay to three credit bureaus: Equifax, Experian and TransUnion. Each keeps a report on you, with your personal information, your accounts, any debts in collections, and who has checked. Most negative marks stay for seven years.",
          "You can see all three free, once a week, at AnnualCreditReport.com. That's the only site authorized for the free reports the law gives you. Look at least once a year: do you know every account, and is any payment marked late when it wasn't? If you're under 18, you usually won't have one. If you do, someone may be using your information.",
          "If something's wrong, dispute it with the bureau and the company that reported it. It's free, and the bureau generally has 30 days to look into it. No one can erase true information, so avoid companies that charge for it. No history at all makes borrowing harder too, so start small.",
        ],
        vocabulary: [
          { term: "Credit bureau", meaning: "A company that collects records of how people borrow and repay." },
          { term: "Credit report", meaning: "A detailed record of your credit accounts and payments." },
          { term: "Dispute", meaning: "Telling a credit bureau that something on your report is wrong and asking it to look into it." },
          { term: "Collections", meaning: "Debts that were handed to a company that tries to collect them." },
        ],
        warmUp: {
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
        example: { title: "Grace gets it fixed", body: "Grace's report says her March card payment was 30 days late. Her bank statement shows she paid on March 3. She files a free dispute online with the bureau and attaches the statement. She tells the card company too. Three weeks later the late mark is gone." },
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
        ],
      },
    },
    {
      slug: "the-main-factors-behind-credit-scores",
      title: "What Moves Your Score",
      content: {
        minutes: 5,
        objectives: ["Say what a credit score is for", "Rank the habits that move it"],
        opening: {
          kind: "scenario",
          prompt: "Your friend says, \"Always leave a little on your card. It builds credit.\" True?",
          choices: [
            { text: "Sounds right", outcome: "It's a common myth. You'd pay interest for nothing." },
            { text: "No, pay it all", outcome: "Right. Paying in full builds credit just as well, and it's free." },
            { text: "Depends on the card", outcome: "It's the same for every card: on-time payments and low balances do the work." },
          ],
        },
        explanation: [
          "A credit score is a number, usually from 300 to 850, that estimates how likely you are to repay. It comes from your credit reports. A higher score can mean a cheaper loan. You have more than one, because companies use different formulas. None of them include your income, savings, race or religion.",
          "FICO, a widely used score, weighs five things: payment history (about 35%), amounts owed (30%), length of history (15%), new credit (10%) and the mix of accounts (10%).",
          "So two habits do most of the work: pay on time, every time, and keep balances low next to your limits. Applying for several cards in a short time can lower your score a little. Checking your own never does.",
        ],
        vocabulary: [
          { term: "Credit score", meaning: "A number that estimates how likely you are to repay what you borrow." },
          { term: "Payment history", meaning: "Your record of paying on time or late." },
          { term: "Hard inquiry", meaning: "A lender's check of your credit when you apply to borrow." },
          { term: "Credit utilization", meaning: "The share of your limit you're using." },
        ],
        warmUp: {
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
        example: { title: "Nico's two mistakes", body: "Nico has a card with a $500 limit. He heard that carrying a balance builds credit, so he always owes about $400. That's 80% of his limit, which pulls his score down, and he pays interest too. He pays it off, sets up automatic payments and keeps the balance under $100. Over the next months his score climbs." },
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
            id: "credit-score-1",
            prompt: "Ana earns far more than Joe, but Joe has the higher credit score. How can that be?",
            choices: [
              { text: "The score must be a mistake", why: "It can be right. Income isn't part of a credit score." },
              { text: "Joe's record shows he pays lenders back", why: "That's what the score measures. Lenders use it to judge risk." },
              { text: "Joe spends more each month", why: "Spending more doesn't raise a score." },
            ],
            answer: 1,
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
            id: "score-factors-1",
            prompt: "You can fix only one habit this year to help your FICO score. Which matters most?",
            choices: [
              { text: "Paying every bill on time", why: "Payment history is about 35% of the score." },
              { text: "Having many kinds of accounts", why: "The mix is only about 10%." },
              { text: "Opening new accounts", why: "New credit is about 10%, and several applications close together can lower your score." },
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
        ],
      },
    },
    {
      slug: "who-else-looks-at-your-credit",
      title: "Who Else Looks at Your Credit?",
      content: {
        minutes: 4,
        objectives: ["Know who can check your credit and why", "Respond if it's used to turn you down"],
        opening: {
          kind: "scenario",
          prompt: "You found the perfect apartment. The landlord wants to check your credit, and you've never had a card. What do you say?",
          choices: [
            { text: "\"I don't have any credit yet, but here are my pay stubs.\"", outcome: "Being upfront helps. Pay stubs and a reference show you can pay." },
            { text: "\"Go ahead,\" and hope", outcome: "The landlord finds nothing and may pick someone else." },
            { text: "\"Could my aunt sign with me?\"", outcome: "Many landlords accept a cosigner. Your aunt would owe the rent if you didn't pay." },
          ],
        },
        explanation: [
          "Lenders aren't the only ones who look. Landlords often check before renting to you. Phone and utility companies may check before they set up service, and a weak record can mean a deposit. In many states, insurers use credit information to help set prices.",
          "Some employers look too, mainly for jobs that handle money. They need your written permission first, and they see a report, not your score. Some states limit this. Your friends, your neighbors and a curious date can't look. The law requires a valid reason.",
          "If someone turns you down or charges you more because of a report, they have to tell you and name the bureau. That's called an adverse action notice. It gives you 60 days to get a free copy, so you can see why and fix any mistake.",
        ],
        vocabulary: [
          { term: "Adverse action notice", meaning: "A notice that you were turned down or charged more because of your credit report." },
          { term: "Permissible purpose", meaning: "A legal reason to look at someone's credit report." },
          { term: "Cosigner", meaning: "Someone who agrees to pay if you don't." },
        ],
        example: { title: "The $150 deposit", body: "Tariq signs up for electricity. The company checks his credit, finds a phone bill in collections, and asks for a $150 deposit. It sends him a notice naming the bureau. He gets his free report, sees the phone bill was paid, and disputes it. Next time, there's no deposit." },
        activity: {
          kind: "sort",
          prompt: "Can they check your credit report?",
          buckets: ["Yes, with a valid reason", "Only with your written OK", "No"],
          items: [
            { text: "A bank you applied to for a car loan", bucket: 0, why: "You applied for credit, so it has a reason." },
            { text: "A company thinking about hiring you as a cashier", bucket: 1, why: "Employers need your written permission, and some states limit it." },
            { text: "Your cousin, who wonders if you're in debt", bucket: 2, why: "Being curious isn't a legal reason." },
            { text: "A landlord you gave a rental application to", bucket: 0, why: "Renting is an accepted reason. Many ask you to sign for it anyway." },
          ],
        },
        questions: [
          {
            id: "who-looks-1",
            prompt: "You're turned down for an apartment because of your credit report. What are you owed?",
            choices: [
              { text: "The apartment", why: "The landlord can still say no." },
              { text: "A notice that names the credit bureau", why: "Then you can get the report for free." },
              { text: "A higher score", why: "Your score only changes when your record does." },
            ],
            answer: 1,
          },
          {
            id: "who-looks-2",
            prompt: "What does an employer see if you allow a credit check?",
            choices: [
              { text: "Your exact score", why: "Employers get a version of the report, without a score." },
              { text: "Your bank balance", why: "It isn't in a credit report." },
              { text: "A version of your credit report", why: "And only with your written permission." },
            ],
            answer: 2,
          },
          {
            id: "who-looks-3",
            prompt: "Why might weak credit raise your costs even if you never borrow?",
            choices: [
              { text: "Deposits and insurance prices can depend on it", why: "Utilities, landlords and some insurers look too." },
              { text: "Stores charge you more for food", why: "Shops don't check your credit at the register." },
              { text: "Your taxes go up", why: "The IRS doesn't use credit scores." },
            ],
            answer: 0,
          },
          {
            id: "who-looks-4",
            prompt: "You get an adverse action notice. What's a smart next step?",
            choices: [
              { text: "Get the free report within 60 days and check it", why: "You might find a mistake you can fix." },
              { text: "Throw it out", why: "You'd miss the reason, and it may be wrong." },
              { text: "Apply to ten more places today", why: "The same problem would follow you." },
            ],
            answer: 0,
          },
        ],
      },
    },
  ],
  simulation: { slug: "borrow-smart-simulation-2", title: "Credit Climb" },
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
      id: "u3c2-9",
      prompt: "Your balance is $300 on a $400 limit. Why might your score drop?",
      choices: [
        { text: "You're using 75% of your limit", why: "$300 ÷ $400 = 0.75, which is far above 30%." },
        { text: "$300 is over the legal limit", why: "There's no such law." },
        { text: "Scores drop when you use any credit", why: "Light use with on-time payments helps." },
      ],
      answer: 0,
    },
  ],
};
