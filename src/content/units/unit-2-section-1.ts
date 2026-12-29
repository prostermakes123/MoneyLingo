import type { Section } from "../schema";

export const section1: Section = {
  title: "Accounts and banks",
  lessons: [
    {
      slug: "why-should-you-save-money",
      title: "Why Should You Save Money?",
      content: {
        minutes: 4,
        objectives: ["Name three reasons people save", "Explain why saving first works better than saving what's left"],
        explanation: [
          "Saving means keeping some of today's money for later. People usually save for three reasons: surprises, like a cracked phone; goals, like a car; and choices, like being able to leave a job that isn't working out.",
          "Savings also keep small problems small. If you can pay for a repair, it's over that day. If you have to borrow for it, you may still be paying, with interest, months later.",
          "Many people plan to save whatever is left at the end of the month, and then nothing is left. Moving money to savings as soon as you're paid is called paying yourself first. Even $5 a week is $260 in a year.",
        ],
        vocabulary: [
          { term: "Saving", meaning: "Keeping money now so you can use it later." },
          { term: "Pay yourself first", meaning: "Move money to savings as soon as you're paid, before you spend." },
          { term: "Emergency fund", meaning: "Savings kept for surprises, like a repair or lost work hours." },
        ],
        example: {
          title: "Two flat tires",
          body: "Nadia and Owen each get a flat tire that costs $110. Nadia has $150 saved, so she pays and moves on. Owen has nothing saved. He misses two shifts while he finds the money, and loses $120 in pay. The same flat tire cost him $230.",
        },
        activity: {
          kind: "scenario",
          prompt: "You get $80 for your birthday. Your phone screen is starting to crack, and new shoes are on sale for $75. What do you do?",
          choices: [
            { text: "Buy the shoes", outcome: "You love them. Two weeks later the screen gives out, the repair is $90, and you have $5." },
            { text: "Save all $80", outcome: "When the screen gives out, you only need $10 more. The shoes are back to full price by then." },
            { text: "Save $50 and spend $30", outcome: "You enjoy some of it now. When the screen gives out, you're $40 short instead of $85 short." },
          ],
        },
        questions: [
          {
            id: "why-save-1",
            prompt: "What does \"pay yourself first\" mean?",
            choices: [
              { text: "Buy something fun before you pay your bills", why: "That's spending first. The idea is to put savings first." },
              { text: "Save part of your pay before you spend any", why: "The money is set aside before everyday spending can use it up." },
              { text: "Ask your boss to pay you early", why: "It's about what you do with your pay, not when it comes." },
            ],
            answer: 1,
          },
          {
            id: "why-save-2",
            prompt: "Tomas saves $15 a week. How much will he have after 10 weeks?",
            choices: [
              { text: "$150", why: "$15 × 10 weeks = $150." },
              { text: "$25", why: "That adds the two numbers. Multiply the weekly amount by the number of weeks." },
              { text: "$105", why: "That's 7 weeks of saving. He saved for 10." },
            ],
            answer: 0,
          },
          {
            id: "why-save-3",
            prompt: "How can savings make a surprise bill cheaper?",
            choices: [
              { text: "Stores have to give savers a discount", why: "The price is the same for everyone. What changes is how you pay it." },
              { text: "The bill goes away if you wait", why: "Waiting often makes a problem bigger, and some bills add late fees." },
              { text: "You can avoid paying interest on a loan", why: "Paying from savings means you don't pay extra to borrow." },
            ],
            answer: 2,
          },
          {
            id: "why-save-4",
            prompt: "Zoe can only save $4 a week. Is it worth it?",
            choices: [
              { text: "No, savings only help once you have thousands of dollars", why: "Plenty of surprises cost under $200, so a small amount can cover them." },
              { text: "Yes, it adds up and builds a habit", why: "It's about $208 in a year, and it's easier to save more later once the habit is there." },
              { text: "No, she should wait until she earns more", why: "Spending tends to grow with pay. Starting small now makes it easier to keep going." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-a-savings-account",
      title: "What Is a Savings Account?",
      content: {
        minutes: 4,
        objectives: ["Explain what a savings account is for", "Know what deposit insurance does and doesn't cover"],
        explanation: [
          "A savings account is a place at a bank or credit union to keep money you don't plan to spend soon. The bank pays you a little extra for keeping it there, which is called interest.",
          "It's safer than a drawer. At an FDIC-insured bank, up to $250,000 per person is protected if the bank fails. Credit unions have matching coverage through the NCUA. It doesn't cover investments like stocks, even if you buy them at a bank.",
          "Before you open one, compare the interest rate, the monthly fee and the minimum balance. Ask about withdrawals too. The federal limit of six a month ended in 2020, but many banks still set their own. If you're under 18, you'll usually need an adult on the account.",
        ],
        vocabulary: [
          { term: "Interest", meaning: "Money a bank pays you for keeping your savings there." },
          { term: "FDIC insurance", meaning: "Government-backed protection for deposits if an insured bank fails." },
          { term: "Minimum balance", meaning: "The least you have to keep in an account to avoid a fee or earn interest." },
        ],
        example: {
          title: "The fee that ate the interest",
          body: "Priya puts $200 in a savings account that pays 3% a year, or about $6. But the account charges $5 a month when the balance is under $300. That's $60 in fees for $6 of interest. She switches to an account with no monthly fee and keeps all of her interest.",
        },
        activity: {
          kind: "sort",
          prompt: "Would deposit insurance cover it?",
          buckets: ["Covered", "Not covered"],
          items: [
            { text: "$900 in savings when an FDIC-insured bank fails", bucket: 0, why: "This is what the insurance is for. It's well under the $250,000 limit." },
            { text: "$400 in a jar that gets stolen", bucket: 1, why: "The insurance only covers deposits at an insured bank or credit union." },
            { text: "Stock that drops after you bought it at your bank", bucket: 1, why: "Investments aren't covered, wherever you buy them." },
            { text: "$2,000 at a federally insured credit union that fails", bucket: 0, why: "The NCUA protects credit union members up to the same limit." },
          ],
        },
        questions: [
          {
            id: "savings-account-1",
            prompt: "What is a savings account mainly for?",
            choices: [
              { text: "Paying for lunch and gas every day", why: "Everyday spending fits a checking account better." },
              { text: "Borrowing money for a car", why: "That's a loan. In a savings account, the money is yours." },
              { text: "Money you won't need right away", why: "It stays safe and earns some interest until you need it." },
            ],
            answer: 2,
          },
          {
            id: "savings-account-2",
            prompt: "An FDIC-insured bank fails. Marcus has $3,000 in savings there. What happens to it?",
            choices: [
              { text: "It's protected, because it's under the limit", why: "Coverage goes up to $250,000 per person at each insured bank, so all of it is safe." },
              { text: "He loses it, because the bank is out of money", why: "Deposit insurance exists so this doesn't happen." },
              { text: "He gets half back", why: "Deposits under the limit are covered in full." },
            ],
            answer: 0,
          },
          {
            id: "savings-account-3",
            prompt: "An account earns you $8 a year but charges $4 a month. How do you come out after a year?",
            choices: [
              { text: "$4 ahead", why: "That takes off one month's fee. There are 12." },
              { text: "$40 behind", why: "The fees are $4 × 12 = $48, and $48 − $8 = $40 lost." },
              { text: "$8 ahead", why: "That leaves out the fee, which costs $48 over the year." },
            ],
            answer: 1,
          },
          {
            id: "savings-account-4",
            prompt: "Can a bank limit how often you take money out of savings?",
            choices: [
              { text: "No, federal law gives you unlimited free withdrawals", why: "No federal law promises that. Each bank sets its own rules." },
              { text: "Yes, federal law allows exactly six a month", why: "That federal limit ended in 2020." },
              { text: "Yes, so check the account's rules first", why: "Many banks still have a limit and may charge a fee for going over it." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "what-is-a-checking-account",
      title: "What Is a Checking Account?",
      content: {
        minutes: 5,
        objectives: ["Explain what a checking account is for", "Know how an overdraft happens and how to avoid the fee"],
        explanation: [
          "A checking account is for money that moves. Your paycheck goes in, and you pay out of it with a debit card, an app, a transfer or a paper check. Most pay little or no interest.",
          "Spending more than you have is called an overdraft. The bank may decline the payment, or cover it and charge you a fee. For everyday debit card purchases and ATM withdrawals, a bank can only charge that fee if you agreed to its overdraft coverage. Checks and automatic payments can bring a fee even if you never agreed.",
          "To avoid trouble, turn on low-balance alerts and keep a small cushion. Some accounts charge a monthly fee, but many drop it for students or if you have your pay sent straight there.",
        ],
        vocabulary: [
          { term: "Direct deposit", meaning: "Pay sent straight from your employer to your account." },
          { term: "Overdraft", meaning: "Spending more than your account has in it." },
          { term: "Balance", meaning: "How much money is in your account." },
        ],
        example: {
          title: "Luis's $38 sandwich",
          body: "Luis has $6 in checking and has agreed to overdraft coverage. He buys an $8 sandwich with his debit card. The bank covers it and charges a $30 fee, so the sandwich costs him $38. He turns the coverage off. Next time, his card is simply declined.",
        },
        activity: {
          kind: "scenario",
          prompt: "You're opening your first checking account. The bank asks if you want overdraft coverage on your debit card, with a $30 fee each time. What do you say?",
          choices: [
            { text: "Yes", outcome: "Your card works even when you're short. It saves you once at a gas station, and then a $4 snack costs you $34." },
            { text: "No", outcome: "Your card gets declined at lunch one day, which is awkward. You pay no fee." },
            { text: "No, and set an alert for when you're under $25", outcome: "Your phone buzzes before you run out, so you skip a purchase. You still have to read the alerts." },
          ],
        },
        questions: [
          {
            id: "checking-account-1",
            prompt: "Which job is a checking account made for?",
            choices: [
              { text: "Getting paid and paying bills", why: "It's built for money that goes in and out often." },
              { text: "Growing money for 20 years", why: "Most checking accounts pay little or no interest." },
              { text: "Keeping your passport and jewelry safe", why: "That's a safe deposit box. An account holds money." },
            ],
            answer: 0,
          },
          {
            id: "checking-account-2",
            prompt: "Your account has $20 and a $35 automatic payment goes through. What is this called?",
            choices: [
              { text: "A direct deposit", why: "That's money coming in, like a paycheck." },
              { text: "Interest", why: "Interest is money the bank pays you on your balance." },
              { text: "An overdraft", why: "The payment is $15 more than you have." },
            ],
            answer: 2,
          },
          {
            id: "checking-account-3",
            prompt: "You never agreed to overdraft coverage. You try to buy a $15 shirt with your debit card and have $9. What should happen?",
            choices: [
              { text: "The bank has to give you the other $6 for free", why: "A bank doesn't have to cover you. It can turn the purchase down." },
              { text: "Your card is declined, with no overdraft fee", why: "A bank needs your OK before it can charge an overdraft fee on an everyday debit purchase." },
              { text: "The purchase goes through and you owe a fee", why: "For everyday debit purchases, that fee needs your OK first." },
            ],
            answer: 1,
          },
          {
            id: "checking-account-4",
            prompt: "What's a good way to avoid overdrafts?",
            choices: [
              { text: "Check your balance once a year", why: "A lot of money can move in a year. You'd find out far too late." },
              { text: "Turn on low-balance alerts", why: "You hear about it while there's still time to stop spending or add money." },
              { text: "Write checks instead of using a debit card", why: "Checks come out of the same account, and they can bring a fee even if you never agreed to coverage." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "checking-vs-savings-accounts",
      title: "Checking vs. Savings Accounts",
      content: {
        minutes: 4,
        objectives: ["Choose the right account for a goal", "Use both accounts together"],
        explanation: [
          "Think of checking as your wallet and savings as your safe. Checking makes money easy to spend. Savings pays more interest and makes money a bit harder to reach, which helps you leave it alone.",
          "Many people use both. Pay lands in checking, a set amount moves to savings, and bills and everyday spending come out of what's left.",
          "Keep enough in checking for the bills coming up, plus a cushion. If too much sits there, you miss out on interest and it's easy to spend. If you keep too little, you risk an overdraft.",
        ],
        vocabulary: [
          { term: "Transfer", meaning: "Moving money from one account to another." },
          { term: "Cushion", meaning: "A little extra left in checking so you don't run out." },
          { term: "Withdrawal", meaning: "Taking money out of an account." },
        ],
        example: {
          title: "Amara splits her pay",
          body: "Amara is paid $320 every two weeks. On payday, $60 moves to savings by itself. The other $260 stays in checking for her phone bill, gas and food. After five paychecks she has $300 saved, and she never had to remember to move it.",
        },
        activity: {
          kind: "sort",
          prompt: "Where would this money fit best?",
          buckets: ["Checking", "Savings"],
          items: [
            { text: "$45 for a phone bill due Friday", bucket: 0, why: "It's leaving in a few days, so keep it where you can pay from." },
            { text: "$500 for emergencies", bucket: 1, why: "You don't know when you'll need it, so let it earn interest until then." },
            { text: "$30 a week for lunches", bucket: 0, why: "You'll spend it a little at a time with your debit card." },
            { text: "$800 toward a car next summer", bucket: 1, why: "It has months to wait, and it's harder to spend by accident there." },
          ],
        },
        questions: [
          {
            id: "checking-savings-1",
            prompt: "What's a main difference between the two accounts?",
            choices: [
              { text: "Only checking accounts can be insured", why: "Both are covered at an insured bank or credit union." },
              { text: "Savings usually pays more interest", why: "Savings rewards you for leaving money alone. Checking is built for spending." },
              { text: "You have to be 21 to open a savings account", why: "Teens can have either one, usually with an adult on the account." },
            ],
            answer: 1,
          },
          {
            id: "checking-savings-2",
            prompt: "Eli has $1,400 in checking. His bills and spending come to about $500 a month. What's a sensible move?",
            choices: [
              { text: "Move all $1,400 to savings today", why: "Then his next bill could cause an overdraft." },
              { text: "Leave everything where it is, because it's safest there", why: "Savings at an insured bank is just as safe, and it pays more interest." },
              { text: "Move about $700 to savings", why: "That leaves $700, enough for a month's costs and a $200 cushion." },
            ],
            answer: 2,
          },
          {
            id: "checking-savings-3",
            prompt: "Hana gets $250 a paycheck and moves $40 of it to savings. How much stays in checking?",
            choices: [
              { text: "$210", why: "$250 − $40 = $210." },
              { text: "$290", why: "That adds the $40. Money moved to savings leaves checking." },
              { text: "$40", why: "That's the part that went to savings." },
            ],
            answer: 0,
          },
          {
            id: "checking-savings-4",
            prompt: "Why can it help that savings is a little harder to reach?",
            choices: [
              { text: "Banks charge you less when they can't find you", why: "Fees don't work that way. This is about your own habits." },
              { text: "Money you can't see grows faster", why: "Growth depends on the interest rate, not on whether you look." },
              { text: "You get a moment to think before spending it", why: "One extra step can be enough to stop an impulse buy." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "how-banks-make-money",
      title: "How Banks Make Money",
      content: {
        minutes: 4,
        objectives: ["Explain how a bank earns from deposits and loans", "Spot the fees you can avoid"],
        explanation: [
          "When you deposit money, the bank doesn't just lock it away. It lends much of it to other people for things like homes, cars and businesses. You can still take yours out, because the bank keeps some on hand and not everyone withdraws at once.",
          "Borrowers pay the bank a higher interest rate than the bank pays savers. The gap between the two is called the spread, and it's a main way banks earn money.",
          "Banks also earn from fees, such as monthly, overdraft and ATM fees. And when you pay by card, the store pays a small charge, and part of it goes to your bank. That helps explain how some accounts can be free for you.",
        ],
        vocabulary: [
          { term: "Loan", meaning: "Money you borrow and pay back, usually with interest." },
          { term: "Spread", meaning: "The gap between the rate a bank charges borrowers and the rate it pays savers." },
          { term: "Credit union", meaning: "A not-for-profit that works like a bank but is owned by its members." },
        ],
        example: {
          title: "Where $1,000 goes",
          body: "Grace keeps $1,000 in savings and earns 2%, or $20 a year. Her bank lends that $1,000 to Ben for his bakery at 8%, and he pays $80. The bank keeps the $60 gap. Out of that it pays its workers and covers loans that never get paid back, and some of what's left is profit.",
        },
        activity: {
          kind: "sort",
          prompt: "Does this bring money in for the bank, or cost it money?",
          buckets: ["Brings money in", "Costs the bank"],
          items: [
            { text: "Interest on a family's home loan", bucket: 0, why: "Interest from borrowers is a main source of a bank's income." },
            { text: "Interest paid on your savings", bucket: 1, why: "The bank pays you for the use of your money." },
            { text: "A $12 monthly account fee", bucket: 0, why: "Fees are income for the bank. This is one you can often avoid." },
            { text: "A borrower who never pays back a loan", bucket: 1, why: "The bank loses the money it lent. That's one reason it checks borrowers first." },
          ],
        },
        questions: [
          {
            id: "banks-earn-1",
            prompt: "What do banks do with much of the money people deposit?",
            choices: [
              { text: "Lend it to other customers", why: "They earn interest on those loans and share a little of it with savers." },
              { text: "Keep all of it in the vault until you come back", why: "Banks keep some cash on hand, but most deposits are put to work." },
              { text: "Send it to the government", why: "Your deposit isn't a tax. It still belongs to you." },
            ],
            answer: 0,
          },
          {
            id: "banks-earn-2",
            prompt: "A bank pays savers 1% and charges borrowers 6%. On $1,000 for a year, how big is the gap?",
            choices: [
              { text: "$70", why: "That adds the rates. The bank pays out the 1%, so subtract it." },
              { text: "$50", why: "It takes in $60 and pays out $10, which leaves $50 before its other costs." },
              { text: "$60", why: "That's what borrowers pay. The bank still owes savers $10." },
            ],
            answer: 1,
          },
          {
            id: "banks-earn-3",
            prompt: "Which of these can you often avoid by picking a different account?",
            choices: [
              { text: "The interest the bank pays you", why: "That's money coming to you, so you'd want to keep it." },
              { text: "The interest other people pay on their loans", why: "That's between the bank and its borrowers." },
              { text: "A monthly fee", why: "Plenty of accounts have no monthly fee, especially for students." },
            ],
            answer: 2,
          },
          {
            id: "banks-earn-4",
            prompt: "Who owns a credit union?",
            choices: [
              { text: "The federal government", why: "The government insures many of them, but it doesn't own them." },
              { text: "Its members", why: "The people with accounts there own it, so extra earnings can go toward better rates or lower fees." },
              { text: "Investors who bought its stock", why: "That describes many banks. Credit unions are not-for-profit." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u2c1-1",
      prompt: "Which plan is \"paying yourself first\"?",
      choices: [
        { text: "Saving whatever is left on the last day of the month", why: "That puts savings last, and often nothing is left." },
        { text: "Moving $25 to savings every payday", why: "Savings come out before you start spending." },
        { text: "Paying off your friends first", why: "Paying people back matters, but this phrase is about saving." },
      ],
      answer: 1,
    },
    {
      id: "u2c1-2",
      prompt: "You save $20 every two weeks. How much is that in a year of 52 weeks?",
      choices: [
        { text: "$1,040", why: "That's $20 every week. You save every two weeks, so 26 times." },
        { text: "$240", why: "That's $20 a month. Every two weeks comes to 26 times a year, not 12." },
        { text: "$520", why: "52 ÷ 2 = 26 times, and 26 × $20 = $520." },
      ],
      answer: 2,
    },
    {
      id: "u2c1-3",
      prompt: "Which of these is covered by deposit insurance?",
      choices: [
        { text: "$5,000 in savings at an FDIC-insured bank", why: "Deposits are covered up to $250,000 per person at each insured bank." },
        { text: "$5,000 of stock bought through a bank that is FDIC-insured", why: "Investments aren't covered, even when a bank sells them." },
        { text: "$5,000 in a safe at home", why: "Only deposits at an insured bank or credit union are covered." },
      ],
      answer: 0,
    },
    {
      id: "u2c1-4",
      prompt: "Savings account A pays $10 a year and has no fee. Account B pays $25 a year and charges $2 a month. Which leaves you with more?",
      choices: [
        { text: "Account B, because it pays more interest", why: "Its fees are $24 a year, so you keep only $1." },
        { text: "They come out the same", why: "A leaves you $10 and B leaves you $1." },
        { text: "Account A", why: "You keep all $10. With B, $24 in fees leaves just $1 of the $25." },
      ],
      answer: 2,
    },
    {
      id: "u2c1-5",
      prompt: "What does direct deposit do?",
      choices: [
        { text: "Sends your pay straight to your account", why: "Your employer sends the money there, so there's no check to cash." },
        { text: "Moves your savings into stocks", why: "That's investing. Direct deposit is about how your pay arrives." },
        { text: "Lets you spend more than your account has in it", why: "That's an overdraft." },
      ],
      answer: 0,
    },
    {
      id: "u2c1-6",
      prompt: "When can a bank charge an overdraft fee on an everyday debit card purchase?",
      choices: [
        { text: "Any time your balance goes below $100", why: "An overdraft is about spending more than you have, not a set amount." },
        { text: "Only if you agreed to overdraft coverage", why: "Without your OK, the bank can decline the purchase but can't charge that fee." },
        { text: "Never, because overdraft fees are against the law", why: "They're allowed in some cases, including when you've agreed to coverage." },
      ],
      answer: 1,
    },
    {
      id: "u2c1-7",
      prompt: "You have $600 for a trip nine months from now. Where does it fit best?",
      choices: [
        { text: "Savings", why: "It can earn interest and stay out of your everyday spending until the trip." },
        { text: "Checking", why: "It's insured there too, but it would earn less and be easier to spend." },
        { text: "Cash in your backpack", why: "It could be lost or stolen, and it earns nothing." },
      ],
      answer: 0,
    },
    {
      id: "u2c1-8",
      prompt: "Why keep a cushion in your checking account?",
      choices: [
        { text: "To earn as much interest as you can", why: "Savings usually pays more. A cushion is about not running out." },
        { text: "Because the law says you need at least $100", why: "No law sets that. Some banks have their own minimums." },
        { text: "So a surprise charge doesn't cause an overdraft", why: "A little extra covers a bill you forgot or one that's higher than usual." },
      ],
      answer: 2,
    },
    {
      id: "u2c1-9",
      prompt: "Why do banks charge borrowers more interest than they pay savers?",
      choices: [
        { text: "The government sets both rates for every bank", why: "Banks choose their own rates, though they follow the wider economy." },
        { text: "The gap pays their costs and profit", why: "It covers workers, buildings and loans that aren't paid back. Some of what's left is profit." },
        { text: "Savers asked for less", why: "Savers would like more. Banks compete for them, so it pays to compare." },
      ],
      answer: 1,
    },
    {
      id: "u2c1-10",
      prompt: "What's one way a credit union is different from most banks?",
      choices: [
        { text: "Its members own it", why: "It's a not-for-profit, so extra earnings can go back to members." },
        { text: "It can't offer checking accounts or debit cards", why: "Most credit unions offer both." },
        { text: "Your deposits there can't be insured", why: "The NCUA insures deposits at federally insured credit unions." },
      ],
      answer: 0,
    },
  ],
};
