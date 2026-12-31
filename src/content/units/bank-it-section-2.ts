import type { Section } from "../schema";

export const section2: Section = {
  title: "Is it safe?",
  lessons: [
    {
      slug: "is-money-in-an-app-safe",
      title: "Is Money in an App Safe?",
      content: {
        minutes: 4,
        objectives: ["Tell an insured bank from a money app", "Send money by app without losing it"],
        opening: {
          kind: "scenario",
          prompt: "You have $400 sitting in a payment app. The company is in the news for running out of cash. What do you do?",
          choices: [
            { text: "Move it to your bank account today", outcome: "At an insured bank, it's protected if that bank fails. Transfers can take a day or more, or cost a fee for instant." },
            { text: "Leave it, since the app says \"FDIC\"", outcome: "Read the fine print. The insurance may only cover the bank behind the app, not the app company." },
            { text: "Spend it quickly", outcome: "You'd use up money you may need. Moving it is just as fast." },
          ],
        },
        explanation: [
          "Many money apps aren't banks. Some keep your balance themselves. Others pass it to an insured bank, and it may be covered if that bank fails, as long as the rules are followed and the records are right. FDIC insurance doesn't cover the app company going out of business.",
          "That has happened. In 2024, a company that connected apps to banks went bankrupt, and more than 100,000 people lost access to their accounts for a time. So treat an app as a way to move money, not a place to keep it.",
          "Sending money by app is also a bit like handing over cash. If you type the wrong name or pay a scammer, you may not get it back. Pay people you know, check the name and amount, and lock the app with a PIN.",
        ],
        vocabulary: [
          { term: "Payment app", meaning: "An app for sending, receiving or holding money. The company often isn't a bank." },
          { term: "Pass-through insurance", meaning: "FDIC coverage that can reach your money through an app, if it's held at an insured bank in the right way." },
          { term: "Instant transfer", meaning: "Moving money to your bank in minutes, often for a fee." },
        ],
        example: { title: "Devon empties the app", body: "Devon's friends pay him back through an app, and the balance grows to $260. He reads the terms: \"We are not a bank.\" On Friday he starts a free transfer to his checking account, and it lands on Monday. He keeps $20 in the app for splitting pizza." },
        activity: {
          kind: "sort",
          prompt: "Which protection fits?",
          buckets: ["Deposit insurance", "No deposit insurance"],
          items: [
            { text: "$800 in savings at an FDIC-insured online bank", bucket: 0, why: "Being online doesn't matter. The bank is insured." },
            { text: "$150 held by an app company that isn't a bank and has no partner bank", bucket: 1, why: "There's no insured bank anywhere in the picture." },
            { text: "You send $60 to the wrong person", bucket: 1, why: "Insurance covers a failed bank, not a mistake or a scam." },
            { text: "$500 in checking at a credit union insured by the NCUA", bucket: 0, why: "NCUA coverage works like the FDIC's." },
            { text: "Crypto you bought inside a banking app", bucket: 1, why: "Crypto isn't a deposit, wherever you buy it." },
          ],
        },
        questions: [
          {
            id: "app-safe-1",
            prompt: "An app says, \"Funds held at Partner Bank, Member FDIC.\" The app company fails, not the bank. What's true?",
            choices: [
              { text: "The FDIC pays you the next day", why: "The FDIC steps in when an insured bank fails. This bank didn't." },
              { text: "FDIC insurance doesn't cover the app's failure", why: "You may get your money, but it could take time to sort out the records." },
              { text: "You owe the app money", why: "You're the one owed." },
            ],
            answer: 1,
          },
          {
            id: "app-safe-2",
            prompt: "Your app balance reaches $350. What's a good habit?",
            choices: [
              { text: "Leave it there as savings", why: "It may not be insured, and it may not earn interest." },
              { text: "Ask friends to hold it", why: "That adds a new risk." },
              { text: "Move most of it to your bank", why: "It's safer there and just as easy to use." },
            ],
            answer: 2,
          },
          {
            id: "app-safe-3",
            prompt: "A stranger \"accidentally\" sends you $200 and asks for it back. What should you do?",
            choices: [
              { text: "Don't send anything, and contact the app", why: "The first payment may be stolen and get reversed. Then you'd be out your own $200." },
              { text: "Send $200 back right away", why: "If the first payment is reversed, you lose the money you sent." },
              { text: "Keep it and spend it", why: "It can be taken back out of your balance." },
            ],
            answer: 0,
          },
          {
            id: "app-safe-4",
            prompt: "Which one can you check in the FDIC's BankFind tool?",
            choices: [
              { text: "If your friend's account is real", why: "BankFind lists banks, not people." },
              { text: "If a company is an insured bank", why: "Type in the name. If it's not there, ask who holds the money." },
              { text: "If a payment was sent", why: "Your app or bank shows that." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "who-watches-the-banks",
      title: "Who Watches the Banks?",
      content: {
        minutes: 4,
        objectives: ["Match a problem to the agency that handles it", "Write a complaint that gets an answer"],
        opening: {
          kind: "scenario",
          prompt: "Your bank charged you a $35 fee you never agreed to. They won't remove it. What next?",
          choices: [
            { text: "Give up and pay", outcome: "You're out $35, and the bank may do it to others too." },
            { text: "Complain to the CFPB online", outcome: "It's a free government service. It sends your complaint to the company, and most companies answer." },
            { text: "Post about it", outcome: "It may get attention. It doesn't require the bank to answer you." },
          ],
        },
        explanation: [
          "No single agency watches everything. The FDIC insures deposits at banks, and the NCUA does it for credit unions. They and other regulators also check that banks have enough money and follow the rules.",
          "The Consumer Financial Protection Bureau, or CFPB, handles problems with accounts, cards and loans. The Federal Trade Commission, or FTC, takes reports about scams and dishonest businesses. Your state has a consumer protection office too, often run by the attorney general.",
          "Start with the company. Write down the date, the amount and what you want them to do. If that fails, file a complaint with the right agency and attach your proof. The rules protect you, but they don't cover every mistake, so reading your statements still matters.",
        ],
        vocabulary: [
          { term: "Regulator", meaning: "An agency that makes sure companies follow the rules." },
          { term: "CFPB", meaning: "The federal agency that handles complaints about accounts, cards and loans." },
          { term: "FTC", meaning: "The federal agency that takes reports about scams and dishonest businesses." },
        ],
        example: { title: "Lina's two-line complaint", body: "Lina's bank promised a free student account, then charged $12 a month for three months. She calls, and they refuse. She files a complaint with the CFPB: what happened, the dates, the $36, and a photo of the ad. The bank writes back and returns the money." },
        activity: {
          kind: "sort",
          prompt: "Who do you go to first?",
          buckets: ["The company", "CFPB", "FTC"],
          items: [
            { text: "You see a fee on your account and haven't asked about it yet", bucket: 0, why: "Always start here. Many problems end with one call." },
            { text: "Your bank refuses to fix a wrong charge after two calls", bucket: 1, why: "The CFPB handles complaints about accounts, cards and loans." },
            { text: "A fake store took your money and vanished", bucket: 2, why: "The FTC collects reports about scams at ReportFraud.ftc.gov. Tell your bank too." },
            { text: "A lender keeps ignoring your letters about a loan error", bucket: 1, why: "Loans are the CFPB's area." },
            { text: "A text claims you won a prize if you pay shipping", bucket: 2, why: "It's a scam report, even if you didn't lose anything." },
          ],
        },
        questions: [
          {
            id: "bank-watch-1",
            prompt: "An FDIC-insured bank fails on Friday. You had $1,900 there. What usually happens?",
            choices: [
              { text: "You wait years for part of it", why: "Insured deposits are usually available within days." },
              { text: "You lose it", why: "You're far under the $250,000 limit." },
              { text: "You get all of it, often by the next business day", why: "The FDIC usually moves accounts to another bank or pays you." },
            ],
            answer: 2,
          },
          {
            id: "bank-watch-2",
            prompt: "What makes a complaint stronger?",
            choices: [
              { text: "Writing it in capital letters", why: "Facts get answers. Shouting doesn't." },
              { text: "Dates, amounts and proof", why: "They let someone check your story quickly." },
              { text: "Leaving out what you want", why: "Say what would fix it, such as a $36 refund." },
            ],
            answer: 1,
          },
          {
            id: "bank-watch-3",
            prompt: "A credit union's deposits are usually insured by which agency?",
            choices: [
              { text: "The NCUA", why: "It gives credit union members matching coverage." },
              { text: "The IRS", why: "The IRS collects federal taxes." },
              { text: "The FTC", why: "The FTC deals with scams and unfair business practices." },
            ],
            answer: 0,
          },
          {
            id: "bank-watch-4",
            prompt: "Your new bank has regulators watching it. Why still read your statement?",
            choices: [
              { text: "Regulators read each customer's statement", why: "They check the bank, not your purchases." },
              { text: "You don't need to", why: "A wrong charge could sit there for months." },
              { text: "Only you know which charges are yours", why: "And reporting a wrong charge late can cost you." },
            ],
            answer: 2,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u2c2-8",
      prompt: "Which one should you never share, even with your employer?",
      choices: [
        { text: "Your PIN", why: "Nobody needs it but you. Anyone who has it and your card can take out cash." },
        { text: "Your bank's name", why: "Your employer may need it for direct deposit, and it isn't secret." },
        { text: "Your routing number, because it belongs only to you", why: "It belongs to your bank, and many customers share it." },
      ],
      answer: 0,
    },
    {
      id: "u2c2-10",
      prompt: "A caller says they're from your bank and need your PIN to stop a theft. What should you do?",
      choices: [
        { text: "Give it to them, because the money could be gone in minutes", why: "Fear and hurry are how this scam works. A real bank won't ask for your PIN." },
        { text: "Hang up and call the number on your card", why: "That way you know you're talking to your real bank." },
        { text: "Ask them to prove it by telling you your name", why: "Scammers often know your name already." },
      ],
      answer: 1,
    },
    {
      id: "bi2-1",
      prompt: "Which $1,000 is protected by deposit insurance?",
      choices: [
        { text: "$1,000 of stock bought at a bank", why: "Investments aren't deposits." },
        { text: "$1,000 in savings at an insured bank", why: "It's a deposit, and far below the limit." },
        { text: "$1,000 of gift cards", why: "They're not in a bank." },
      ],
      answer: 1,
    },
    {
      id: "bi2-2",
      prompt: "A company won't fix an error on your loan. Which agency takes your complaint?",
      choices: [
        { text: "The CFPB", why: "It covers accounts, cards and loans." },
        { text: "The FDIC", why: "It mainly insures deposits and watches banks." },
        { text: "The Social Security office", why: "It runs benefits." },
      ],
      answer: 0,
    },
    {
      id: "bi2-3",
      prompt: "You plan to save $1,200. Where does it fit best?",
      choices: [
        { text: "A payment app balance", why: "It may not be insured or earn anything." },
        { text: "A drawer", why: "It can be lost or stolen." },
        { text: "An insured savings account", why: "It's protected and earns interest." },
      ],
      answer: 2,
    },
    {
      id: "bi2-4",
      prompt: "You sent $45 to the wrong username. What's true?",
      choices: [
        { text: "The FDIC refunds you", why: "It covers failed banks." },
        { text: "You may not get it back", why: "Ask the person and the app right away, but there's no guarantee." },
        { text: "Your bank must pay you double", why: "No rule says that." },
      ],
      answer: 1,
    },
  ],
};
