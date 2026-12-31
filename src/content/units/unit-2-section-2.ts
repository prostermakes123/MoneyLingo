import type { Section } from "../schema";

export const section2: Section = {
  title: "Cards, ATMs and statements",
  simulation: "The Missing $83",
  lessons: [
    {
      slug: "what-is-a-debit-card",
      title: "What Is a Debit Card?",
      content: {
        minutes: 4,
        objectives: ["Explain where debit card money comes from", "Know what to do if a card goes missing"],
        explanation: [
          "A debit card spends money you already have. When you tap, swipe or insert it, the payment comes out of your checking account. A credit card is different: it borrows money that you pay back later.",
          "Your PIN is a secret code that proves the card is yours. Cover the keypad when you type it, and never share it. A real bank won't call or text to ask for it.",
          "If your card is lost or stolen, tell your bank right away. By federal law, reporting within two business days of finding out limits your loss to $50. Wait longer and it can rise to $500, or even more if you ignore your statements for over 60 days. Many banking apps also let you lock a card in seconds.",
        ],
        vocabulary: [
          { term: "Debit card", meaning: "A card that pays straight from your checking account." },
          { term: "PIN", meaning: "Personal identification number: a secret code for your card." },
          { term: "Card lock", meaning: "A setting in many banking apps that stops new purchases on your card." },
        ],
        example: {
          title: "Kiara's missing card",
          body: "Kiara can't find her debit card after a concert. She locks it in her bank's app and reports it that night. Someone had already spent $90. Because she reported it so fast, the most she can lose is $50, and her bank decides to return all of it.",
        },
        activity: {
          kind: "sort",
          prompt: "Safe or risky?",
          buckets: ["Safe", "Risky"],
          items: [
            { text: "Covering the keypad when you enter your PIN", bucket: 0, why: "It keeps people and hidden cameras from seeing your code." },
            { text: "Texting your PIN to a friend who's buying you lunch", bucket: 1, why: "Once it's shared, you can't control who sees it. Pay your friend back instead." },
            { text: "Reading your card number to a caller who says they're your bank", bucket: 1, why: "Callers can fake a bank's number. Hang up and call the number on your card." },
            { text: "Getting an alert for every purchase", bucket: 0, why: "You'll spot a purchase you didn't make within minutes." },
          ],
        },
        questions: [
          {
            id: "debit-card-1",
            prompt: "Where does the money come from when you pay with a debit card?",
            choices: [
              { text: "A loan from the bank", why: "That's how a credit card works." },
              { text: "Your checking account", why: "The payment comes out of money you already have." },
              { text: "The store's bank account", why: "The store receives the money. It doesn't supply it." },
            ],
            answer: 1,
          },
          {
            id: "debit-card-2",
            prompt: "You get a text: \"This is your bank. Reply with your PIN to unlock your card.\" What should you do?",
            choices: [
              { text: "Reply quickly, so your card doesn't stay locked", why: "Rushing you is part of the trick. Your bank won't ask for your PIN." },
              { text: "Reply with only half of the PIN", why: "Any part of it helps a scammer. Don't reply at all." },
              { text: "Ignore it and call the number on your card", why: "That number reaches your real bank, which can tell you if anything is wrong." },
            ],
            answer: 2,
          },
          {
            id: "debit-card-3",
            prompt: "Your debit card is stolen. Why report it right away?",
            choices: [
              { text: "The law limits your loss more when you're quick", why: "Reporting within two business days of finding out caps it at $50." },
              { text: "Your bank pays a reward for fast reports", why: "There's no reward. The benefit is losing less money." },
              { text: "The police can't help after one day", why: "You can report a theft later too. It's your possible loss that grows while you wait." },
            ],
            answer: 0,
          },
          {
            id: "debit-card-4",
            prompt: "What's the main difference between a debit card and a credit card?",
            choices: [
              { text: "Debit cards only work at ATMs", why: "They work in stores and online too." },
              { text: "Debit uses your money, and credit borrows it", why: "With credit you get a bill later, and you can owe interest." },
              { text: "Credit cards are free money up to a limit", why: "Everything you charge has to be paid back." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "how-debit-card-transactions-work",
      title: "How Debit Card Transactions Work",
      content: {
        minutes: 4,
        objectives: ["Explain what pending and posted mean", "Use your available balance to know what you can spend"],
        explanation: [
          "A debit purchase happens in two steps. First, the store asks your bank if you have enough money. If the bank says yes, it sets that amount aside, and the purchase shows as pending. A day or more later the money moves to the store, and the purchase is posted.",
          "That's why your app may show two numbers. The current balance often leaves out purchases that are still pending. The available balance subtracts them, so use that one to decide what you can spend.",
          "Sometimes the amount set aside isn't the final price. Gas stations and hotels often place a hold for more than you end up paying, because they don't know the total yet. The extra is released later, which can take a few days.",
        ],
        vocabulary: [
          { term: "Pending", meaning: "Approved, but the money hasn't moved to the store yet." },
          { term: "Posted", meaning: "Finished. The money has left your account." },
          { term: "Hold", meaning: "Money your bank sets aside until the final amount is known." },
        ],
        example: {
          title: "Theo's $100 hold",
          body: "Theo has $140 in checking. He pays at the pump, and the station places a $100 hold. He only buys $30 of gas, but for now his available balance is $40. His $55 dinner is declined that night. Two days later the hold is replaced by the real $30, and he has $110.",
        },
        activity: {
          kind: "sort",
          prompt: "Is it pending, posted or a hold?",
          buckets: ["Pending", "Posted", "Hold"],
          items: [
            { text: "Your $6 smoothie was approved a minute ago and hasn't reached the shop's bank", bucket: 0, why: "It's approved, but the money hasn't moved yet." },
            { text: "Last week's $22 T-shirt, with the money already at the store's bank", bucket: 1, why: "The purchase is finished." },
            { text: "A hotel sets aside $150 at check-in in case of extra charges", bucket: 2, why: "The final bill isn't known yet, so the hotel sets aside extra." },
            { text: "A pump sets aside $100 before you've bought any gas", bucket: 2, why: "The station doesn't know how much you'll buy." },
          ],
        },
        questions: [
          {
            id: "debit-transactions-1",
            prompt: "Which number tells you what you can safely spend right now?",
            choices: [
              { text: "The available balance", why: "It already subtracts pending purchases and holds." },
              { text: "The current balance", why: "It can include money that's already promised to a pending purchase." },
              { text: "The balance on last month's statement", why: "That's out of date. Plenty may have changed since." },
            ],
            answer: 0,
          },
          {
            id: "debit-transactions-2",
            prompt: "Your current balance is $90. You have pending purchases of $25 and $15. What's your available balance?",
            choices: [
              { text: "$90", why: "That leaves out the pending purchases, which are already promised." },
              { text: "$130", why: "That adds the purchases. They take money away." },
              { text: "$50", why: "$90 − $25 − $15 = $50." },
            ],
            answer: 2,
          },
          {
            id: "debit-transactions-3",
            prompt: "Why might a gas station place a hold for more than you spend?",
            choices: [
              { text: "It's charging you a fee for using a card", why: "A hold isn't a fee. The extra goes back to your available balance." },
              { text: "It doesn't know your total yet", why: "You pay before you pump, so it sets aside enough to cover a full tank." },
              { text: "Your bank made a mistake", why: "Holds like this are normal at the pump." },
            ],
            answer: 1,
          },
          {
            id: "debit-transactions-4",
            prompt: "What's a good way to avoid a big hold when your balance is low?",
            choices: [
              { text: "Pay inside for an exact amount", why: "If you pay for $20 of gas up front, the station already knows the total." },
              { text: "Swipe the card twice so the first hold goes away", why: "That could place a second hold and tie up even more money." },
              { text: "Buy gas only on weekends", why: "Holds can happen any day, and weekends may make them last longer." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "understanding-bank-statements",
      title: "Understanding Bank Statements",
      content: {
        minutes: 5,
        objectives: ["Check the math on a statement", "Spot charges that need a closer look"],
        explanation: [
          "A bank statement lists everything that happened in your account over a period, usually a month. You'll see the starting balance, money in, money out, any fees and the ending balance.",
          "The math always follows the same pattern: starting balance + money in − money out = ending balance.",
          "Take five minutes to read it. Look for purchases you don't recognize, fees you didn't expect and subscriptions you forgot about. Store names can look odd on a statement, so search the name before you panic. If it still isn't yours, tell your bank soon, because waiting more than 60 days can cost you.",
        ],
        vocabulary: [
          { term: "Statement", meaning: "A summary of everything in your account for a period, usually a month." },
          { term: "Deposit", meaning: "Money added to your account." },
          { term: "Dispute", meaning: "Telling your bank that a charge is wrong and asking it to look into it." },
        ],
        example: {
          title: "Sofia finds $14",
          body: "Sofia starts the month with $210. She deposits $400 and spends $365, so she expects $245. Her statement says $231. The missing $14 is a photo app she tried once and never canceled. She cancels it and saves $168 a year.",
        },
        activity: {
          kind: "sort",
          prompt: "You're reading your statement. What do you do with each line?",
          buckets: ["Looks fine", "Look into it"],
          items: [
            { text: "$320 deposit from your job on payday", bucket: 0, why: "It's the right amount on the right day." },
            { text: "$1.00 from a company you've never heard of", bucket: 1, why: "Thieves sometimes test a card with a tiny charge before a big one." },
            { text: "$12 monthly fee on an account you were told is free", bucket: 1, why: "Ask your bank. You may have missed a rule, or it may take the fee off." },
            { text: "$8.50 from the taco truck you visited Tuesday", bucket: 0, why: "You remember it, and the amount fits." },
          ],
        },
        questions: [
          {
            id: "statements-1",
            prompt: "You start with $300, deposit $250 and spend $410. What's your ending balance?",
            choices: [
              { text: "$140", why: "$300 + $250 − $410 = $140." },
              { text: "$960", why: "That adds everything. Money you spend is subtracted." },
              { text: "$460", why: "That subtracts the deposit and adds the spending. It's the other way around." },
            ],
            answer: 0,
          },
          {
            id: "statements-2",
            prompt: "There's a $9 charge from \"SQ BLUE DOOR\" that you don't recognize. What should you do first?",
            choices: [
              { text: "Close your account today", why: "That's a big step for a charge that might be yours." },
              { text: "Forget it, since it's only $9", why: "A small charge can be a test before a bigger one." },
              { text: "Look up the name and check your receipts", why: "Store names often look strange on statements. If it still isn't yours, tell your bank." },
            ],
            answer: 2,
          },
          {
            id: "statements-3",
            prompt: "Why read your statement if you already check your balance?",
            choices: [
              { text: "Banks close accounts when people don't read them", why: "Nobody checks whether you read it. You do it to protect yourself." },
              { text: "A balance won't show you a wrong charge", why: "The balance is one number. The statement shows every line behind it." },
              { text: "The statement shows next month's spending", why: "It only covers what already happened." },
            ],
            answer: 1,
          },
          {
            id: "statements-4",
            prompt: "Dev finds a $16 monthly subscription he forgot about. How much does canceling it save in a year?",
            choices: [
              { text: "$160", why: "That's 10 months. A year has 12." },
              { text: "$192", why: "$16 × 12 = $192." },
              { text: "$16", why: "That's one month. The charge comes back every month until he cancels." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "what-is-an-atm",
      title: "What Is an ATM?",
      content: {
        minutes: 4,
        objectives: ["Know what an ATM can do", "Avoid paying to get your own money"],
        explanation: [
          "An ATM is a machine that lets you use your bank account without a teller. You can take out cash and check your balance, and at many of your own bank's machines you can deposit cash or checks.",
          "Banks belong to ATM networks. Using a machine in your network is usually free. Outside it, you can be charged twice: once by the machine's owner, and again by your own bank. The machine has to show its owner's fee before you agree, but your bank's fee may not appear on the screen.",
          "To skip fees, find a network ATM in your bank's app, or ask for cash back when you buy something with your debit card. Stay aware too. Use well-lit machines, cover your PIN, and walk away if the card slot looks loose or strange.",
        ],
        vocabulary: [
          { term: "ATM", meaning: "Automated teller machine: a machine for getting cash and other banking tasks." },
          { term: "Network", meaning: "The group of ATMs your bank lets you use, usually for free." },
          { term: "Skimmer", meaning: "A device thieves attach to a card slot to copy cards." },
        ],
        example: {
          title: "Mateo's expensive $20",
          body: "Mateo needs $20 at a street fair. The ATM there charges $3.50, and his bank adds $2.50 for leaving its network. He pays $6 to get $20. The next week he buys a $2 drink at a grocery store and asks for $20 cash back, which costs him nothing extra.",
        },
        activity: {
          kind: "scenario",
          prompt: "You need $40 in cash tonight. The ATM next to you charges $4, and your bank adds $3. Your bank's own ATM is a 10-minute walk away. What do you do?",
          choices: [
            { text: "Use the ATM right here", outcome: "You get your cash now and pay $7 for it. Do that once a month and it's $84 a year." },
            { text: "Walk to your bank's ATM", outcome: "It takes 20 minutes there and back, and it's free. It's a well-lit spot, so you feel fine about going." },
            { text: "Buy gum and ask for cash back", outcome: "You pay $2 for the gum and get your $40 with no fee. Some stores limit how much cash they'll give, so check first." },
          ],
        },
        questions: [
          {
            id: "atm-1",
            prompt: "An out-of-network ATM charges $3 and your bank adds $2. You take out $60. How much leaves your account?",
            choices: [
              { text: "$63", why: "That leaves out your own bank's $2 fee." },
              { text: "$60", why: "You get $60 in cash, but the two fees come out as well." },
              { text: "$65", why: "$60 + $3 + $2 = $65." },
            ],
            answer: 2,
          },
          {
            id: "atm-2",
            prompt: "Which is usually free?",
            choices: [
              { text: "An ATM in your bank's network", why: "Most banks don't charge you for using their own network." },
              { text: "Any ATM inside a store", why: "It depends on who owns the machine. Many store ATMs charge a fee." },
              { text: "Any ATM, as long as you take out more than $100", why: "Fees don't usually go away for bigger withdrawals." },
            ],
            answer: 0,
          },
          {
            id: "atm-3",
            prompt: "The card slot on an ATM is loose and sticks out oddly. What should you do?",
            choices: [
              { text: "Push it back in and carry on", why: "It could be a skimmer that copies your card." },
              { text: "Use a different ATM and report it", why: "A loose slot can be a sign of a skimmer. Telling the bank protects the next person too." },
              { text: "Go ahead, but type your PIN very quickly", why: "Speed doesn't help. A skimmer and a hidden camera can still copy everything." },
            ],
            answer: 1,
          },
          {
            id: "atm-4",
            prompt: "What does \"cash back\" at a store checkout mean?",
            choices: [
              { text: "You pay extra on your debit card and get that amount in cash", why: "A $5 purchase with $20 cash back takes $25 from your account." },
              { text: "The store gives you free money", why: "It's your own money, taken from your checking account." },
              { text: "You return something for a refund", why: "That's a refund. Cash back comes with a purchase." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "what-is-a-bank-routing-number",
      title: "What Is a Bank Routing Number?",
      content: {
        minutes: 4,
        objectives: ["Tell a routing number from an account number", "Know when it's safe to share them"],
        explanation: [
          "A routing number is nine digits that say which bank an account is at. An account number says which account at that bank is yours. Think of the routing number as the building's address and the account number as your apartment.",
          "You need both to set up direct deposit at a new job or to pay some bills from your account. On a paper check, the routing number is at the bottom left, with your account number next to it. Your bank's app shows both too. Some banks use more than one routing number, so pick the one marked for direct deposit.",
          "The routing number isn't secret, and lots of customers share the same one. Your account number is private, because the two together can be used to take money out. Share them only with people you trust to pay you or be paid, and only when you started the conversation.",
        ],
        vocabulary: [
          { term: "Routing number", meaning: "Nine digits that identify a bank or credit union." },
          { term: "Account number", meaning: "The number that identifies your own account." },
          { term: "Voided check", meaning: "A check marked VOID so nobody can spend it. Employers use it to read your numbers." },
        ],
        example: {
          title: "Aisha's first payday",
          body: "Aisha starts at a bakery, and the direct deposit form asks for two numbers. She copies both from her bank's app and checks them twice. Her coworker mixed up two digits in his account number, and his pay arrived a week late.",
        },
        activity: {
          kind: "sort",
          prompt: "Someone wants your routing and account numbers. Is it OK to share?",
          buckets: ["Usually OK", "Don't share"],
          items: [
            { text: "Your new employer's direct deposit form", bucket: 0, why: "They need both numbers to pay you. Hand it in directly or use the company's own site." },
            { text: "A text saying you won a $500 prize and need to give your account details", bucket: 1, why: "It's a common scam. Real prizes don't need your account details by text." },
            { text: "A stranger online who wants to deposit a check in your account", bucket: 1, why: "The check is fake. When it bounces, you owe the bank the money." },
            { text: "Your power company's own website, to pay a bill", bucket: 0, why: "You went to the site yourself, and paying from a bank account is normal." },
          ],
        },
        questions: [
          {
            id: "routing-1",
            prompt: "What does a routing number identify?",
            choices: [
              { text: "Your own account", why: "That's the account number." },
              { text: "Your debit card", why: "The number on the front or back of the card does that." },
              { text: "Your bank", why: "It tells other banks where to send the money." },
            ],
            answer: 2,
          },
          {
            id: "routing-2",
            prompt: "Two friends bank at the same local credit union. What will probably be the same for both?",
            choices: [
              { text: "Their account numbers", why: "Each account has its own number, or the money would get mixed up." },
              { text: "Their routing number", why: "It belongs to the credit union, not to one person." },
              { text: "Their PINs", why: "Each person picks a PIN and keeps it secret." },
            ],
            answer: 1,
          },
          {
            id: "routing-3",
            prompt: "What do you need to set up direct deposit?",
            choices: [
              { text: "Your routing number and account number", why: "One points to your bank and the other to your account." },
              { text: "Your debit card number and PIN", why: "Those are for spending. No employer needs your PIN." },
              { text: "Your online banking password", why: "Never share it. Nobody needs it to pay you." },
            ],
            answer: 0,
          },
          {
            id: "routing-4",
            prompt: "Someone online offers you $200 to deposit their check and send most of it back. What's going on?",
            choices: [
              { text: "It's an easy way to earn money as a teen", why: "It's a trap that can leave you owing the whole check." },
              { text: "It's fine if the bank accepts the check at first", why: "Banks can take days or weeks to find out a check is fake. By then your money is gone." },
              { text: "It's a scam, and you'd owe the bank", why: "The check bounces after you've sent real money, and the bank takes it back from you." },
            ],
            answer: 2,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u2c2-1",
      prompt: "You buy a $30 game with a debit card. What happens?",
      choices: [
        { text: "You get a bill for $30 next month", why: "That's a credit card. Debit uses money you already have." },
        { text: "$30 comes out of your checking account", why: "A debit card pays straight from checking." },
        { text: "The bank lends you $30 and adds interest", why: "Debit isn't a loan, so there's no interest." },
      ],
      answer: 1,
    },
    {
      id: "u2c2-2",
      prompt: "You notice your debit card is missing. What should you do first?",
      choices: [
        { text: "Lock the card and tell your bank", why: "Fast reporting limits what you can lose." },
        { text: "Wait a week in case it turns up", why: "Waiting more than two business days can raise your possible loss from $50 to $500." },
        { text: "Post a photo of the card online and ask if anyone has seen it", why: "That would show your card number to everyone." },
      ],
      answer: 0,
    },
    {
      id: "u2c2-3",
      prompt: "Your current balance is $120. A $45 purchase is pending. How much can you safely spend?",
      choices: [
        { text: "$120", why: "$45 of that is already promised to the pending purchase." },
        { text: "$165", why: "A pending purchase takes money away. It doesn't add any." },
        { text: "$75", why: "$120 − $45 = $75, which is your available balance." },
      ],
      answer: 2,
    },
    {
      id: "u2c2-4",
      prompt: "A gas station places a $100 hold, and you pump $35 of gas. What will you pay in the end?",
      choices: [
        { text: "$35", why: "The hold is released, and only the real price is charged." },
        { text: "$100", why: "The hold is temporary. It isn't the price." },
        { text: "$135", why: "The hold isn't added on top. It's replaced by the real amount." },
      ],
      answer: 0,
    },
    {
      id: "u2c2-5",
      prompt: "A statement shows a $500 starting balance, $200 in deposits and $620 in withdrawals. What's the ending balance?",
      choices: [
        { text: "$920", why: "That subtracts the deposits and adds the withdrawals." },
        { text: "$80", why: "$500 + $200 − $620 = $80." },
        { text: "$1,320", why: "That adds everything. Withdrawals are subtracted." },
      ],
      answer: 1,
    },
    {
      id: "u2c2-6",
      prompt: "Why look into a $1 charge you don't recognize?",
      choices: [
        { text: "Every $1 charge is a scam", why: "Some are real, like a small purchase or a store checking your card. That's why you look it up." },
        { text: "Your bank charges you for each one you miss", why: "There's no such fee. The risk is a thief using your card again." },
        { text: "It may be a thief testing your card", why: "If a small charge goes unnoticed, a bigger one can follow." },
      ],
      answer: 2,
    },
    {
      id: "u2c2-7",
      prompt: "Which way of getting $20 in cash is most likely to cost you two fees?",
      choices: [
        { text: "Your own bank's ATM", why: "That's usually free." },
        { text: "An ATM outside your bank's network", why: "The machine's owner and your own bank can each charge you." },
        { text: "Cash back with a purchase at a grocery store", why: "Many stores don't charge for this." },
      ],
      answer: 1,
    },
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
      id: "u2c2-9",
      prompt: "Which pair is right?",
      choices: [
        { text: "Routing number: your account. Account number: your bank.", why: "That's backwards." },
        { text: "Routing number: your card. Account number: your PIN.", why: "Neither is right. Your card number and PIN are separate." },
        { text: "Routing number: your bank. Account number: your account.", why: "Together they tell a payment exactly where to go." },
      ],
      answer: 2,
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
  ],
};
