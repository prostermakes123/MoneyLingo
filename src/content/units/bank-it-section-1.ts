import type { Section } from "../schema";

export const section1: Section = {
  title: "A home for your pay",
  lessons: [
    {
      slug: "online-banks-vs-traditional-banks",
      title: "Bank, Credit Union or App?",
      content: {
        minutes: 4,
        objectives: ["Compare banks, credit unions and online banks", "Explain how a bank earns money from your deposits"],
        opening: {
          kind: "scenario",
          prompt: "Your first paycheck is coming. Where should it go?",
          choices: [
            { text: "A bank with a branch near work", outcome: "You can deposit cash and talk to someone. Check the fees, because some accounts charge every month." },
            { text: "A credit union your aunt belongs to", outcome: "You'd be a part owner. Rates are often good, though there may be fewer branches and rules about who can join." },
            { text: "A money app everyone at school uses", outcome: "It's quick to set up. Many apps aren't banks, so find out who really holds your money." },
          ],
        },
        explanation: [
          "Banks don't lock your deposit away. They lend much of it to other customers and charge those borrowers a higher rate than they pay you. That gap, called the spread, plus fees, is how they earn money. You can still take yours out.",
          "A bank is a business with owners. A credit union belongs to its members, so extra earnings can go toward better rates or lower fees. Both can have branches where you deposit cash and talk to someone. Online banks usually don't, but they often pay more on savings and charge fewer fees.",
          "What makes any of them safe is insurance. Look a bank up with the FDIC's BankFind tool, or a credit union with the NCUA. If it isn't listed there, your deposit isn't protected the same way.",
        ],
        vocabulary: [
          { term: "Credit union", meaning: "A not-for-profit that works like a bank but is owned by its members." },
          { term: "Spread", meaning: "The gap between the rate a bank charges borrowers and the rate it pays savers." },
          { term: "Online bank", meaning: "A bank you use mainly by app, website or phone, with few or no branches." },
          { term: "BankFind", meaning: "The FDIC's free tool for checking if a bank is insured." },
        ],
        warmUp: {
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
        example: { title: "Rosa uses both", body: "Rosa gets cash tips, so she keeps checking at a bank near her job where she can deposit them. Her $1,000 in savings earned 0.5% there, about $5 a year. She finds an online bank that pays 4% with no fee, and checks that it's insured. The same $1,000 now earns about $40 a year." },
        activity: {
          kind: "sort",
          prompt: "Which one usually fits better?",
          buckets: ["Online bank", "Bank with branches"],
          items: [
            { text: "You deposit cash from tips every week", bucket: 1, why: "Cash is easiest to deposit at a branch or its ATM." },
            { text: "You want a high rate on savings you rarely touch", bucket: 0, why: "Online banks often pay more, and you won't need a branch much." },
            { text: "You like to sort out problems face to face", bucket: 1, why: "A branch gives you a person to talk to." },
            { text: "You already do all your banking on your phone, with no cash", bucket: 0, why: "You wouldn't miss the branches, and you may pay fewer fees." },
          ],
        },
        questions: [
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
            id: "banks-earn-4",
            prompt: "Omar opens an account at a credit union. What does he become?",
            choices: [
              { text: "A government employee", why: "The government insures many credit unions, but it doesn't run them." },
              { text: "A part owner with a vote", why: "The people with accounts there own it, so extra earnings can go toward better rates or lower fees." },
              { text: "A stock investor", why: "Many banks have stock investors. Credit unions are not-for-profit." },
            ],
            answer: 1,
          },
          {
            id: "online-banks-1",
            prompt: "Why can many online banks pay higher savings rates?",
            choices: [
              { text: "They don't pay for many branches", why: "Lower costs leave room for better rates and fewer fees." },
              { text: "They skip deposit insurance to save money", why: "Many are insured just like other banks. Always check." },
              { text: "The law requires them to pay more", why: "Each bank sets its own rate." },
            ],
            answer: 0,
          },
          {
            id: "online-banks-2",
            prompt: "What's the best way to know if a bank is FDIC-insured?",
            choices: [
              { text: "See if its app has good reviews", why: "Reviews tell you about the app, not the insurance." },
              { text: "Look for an FDIC logo in its ad", why: "Anyone can copy a logo. Check the FDIC's own list." },
              { text: "Search for it in BankFind", why: "It's the FDIC's own tool. Match the web address too, in case of a fake." },
            ],
            answer: 2,
          },
          {
            id: "online-banks-4",
            prompt: "Who might be happier with a bank that has branches?",
            choices: [
              { text: "Someone who's paid in cash", why: "Depositing cash is usually easier at a branch." },
              { text: "Someone who wants the highest savings rate they can find", why: "Online banks often win on rates." },
              { text: "Someone who travels a lot and does everything by phone", why: "They'd rarely visit a branch, so an online bank could fit well." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "checking-vs-savings-accounts",
      title: "One Account to Spend, One to Save",
      content: {
        minutes: 5,
        objectives: ["Choose checking or savings for a job", "Avoid overdraft and monthly fees"],
        opening: {
          kind: "scenario",
          prompt: "You have $300. Your phone bill is due Friday, and you want to save for a trip. How do you keep it?",
          choices: [
            { text: "All in checking", outcome: "The bill gets paid. The trip money sits one tap away from lunch, and it earns little or nothing." },
            { text: "All in savings", outcome: "It earns a bit of interest. But the bill comes out of checking, so you'd have to move money first or risk a fee." },
            { text: "Some in each", outcome: "Checking covers the bill plus a small cushion. The rest is harder to spend by accident." },
          ],
        },
        explanation: [
          "Checking is for money that moves. Your pay goes in, and you spend from it with a card, an app or a transfer. Savings is for money you'll need later. It pays interest and is a little harder to reach, which helps you leave it alone.",
          "Spending more than you have is an overdraft. For everyday debit card purchases, a bank can only charge an overdraft fee if you agreed to that coverage. Checks and automatic payments can bring a fee even if you didn't. Low-balance alerts and a small cushion help you avoid both.",
          "At an FDIC-insured bank, up to $250,000 per person is protected if the bank fails. Before opening any account, compare the monthly fee, the minimum balance and the interest rate. If you're under 18, you'll usually need an adult on the account.",
        ],
        vocabulary: [
          { term: "Overdraft", meaning: "Spending more than your account has in it." },
          { term: "FDIC insurance", meaning: "Government-backed protection for deposits if an insured bank fails." },
          { term: "Minimum balance", meaning: "The least you have to keep in an account to avoid a fee or earn interest." },
          { term: "Cushion", meaning: "A little extra left in checking so you don't run out." },
        ],
        warmUp: {
          kind: "scenario",
          prompt: "You're opening your first checking account. The bank asks if you want overdraft coverage on your debit card, with a $30 fee each time. What do you say?",
          choices: [
            { text: "Yes", outcome: "Your card works even when you're short. It saves you once at a gas station, and then a $4 snack costs you $34." },
            { text: "No", outcome: "Your card gets declined at lunch one day, which is awkward. You pay no fee." },
            { text: "No, and set an alert for when you're under $25", outcome: "Your phone buzzes before you run out, so you skip a purchase. You still have to read the alerts." },
          ],
        },
        example: { title: "The fee that ate the interest", body: "Priya puts $200 in a savings account that pays 3% a year, or about $6. But the account charges $5 a month when the balance is under $300. That's $60 in fees for $6 of interest. She switches to an account with no monthly fee and keeps all of her interest." },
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
            id: "checking-savings-2",
            prompt: "Eli has $1,400 in checking. His bills and spending come to about $500 a month. What's a sensible move?",
            choices: [
              { text: "Move all $1,400 to savings today", why: "Then his next bill could cause an overdraft." },
              { text: "Leave everything where it is, because it's safest there", why: "Savings at an insured bank is just as safe, and it pays more interest." },
              { text: "Move about $700 to savings", why: "That leaves $700, enough for a month's costs and a $200 cushion." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "how-debit-card-transactions-work",
      title: "Paying With Your Own Money",
      content: {
        minutes: 5,
        objectives: ["Read your available balance", "Limit your loss if a card is stolen"],
        opening: {
          kind: "scenario",
          prompt: "Your card is gone after a concert. What do you do first?",
          choices: [
            { text: "Lock it in the app and call the bank", outcome: "Nobody can use it now. Reporting fast also keeps your possible loss small." },
            { text: "Search your room tonight, call tomorrow", outcome: "You still have time under the law, but a thief could spend all night." },
            { text: "Wait to see if any charges show up", outcome: "By then your money may be gone, and the longer you wait, the more of the loss can be yours." },
          ],
        },
        explanation: [
          "A debit card spends money from your own checking account. First the store asks your bank if you have enough. The purchase shows as pending, and a day or more later it's posted, which means the money has moved.",
          "So an app may show two numbers. The available balance already subtracts pending purchases, so trust that one. Gas stations and hotels may place a hold for more than you spend, and the extra comes back in a few days.",
          "Never share your PIN. A real bank won't ask for it. If your card is stolen, reporting it within two business days of finding out limits your loss to $50 under federal law. Wait longer and it can rise to $500 or more.",
        ],
        vocabulary: [
          { term: "Pending", meaning: "Approved, but the money hasn't moved to the store yet." },
          { term: "Hold", meaning: "Money your bank sets aside until the final amount is known." },
          { term: "PIN", meaning: "Personal identification number: a secret code for your card." },
          { term: "Card lock", meaning: "A setting in many banking apps that stops new purchases on your card." },
        ],
        warmUp: {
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
        example: { title: "Theo's $100 hold", body: "Theo has $140 in checking. He pays at the pump, and the station places a $100 hold. He only buys $30 of gas, but for now his available balance is $40. His $55 dinner is declined that night. Two days later the hold is replaced by the real $30, and he has $110." },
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
      slug: "what-is-an-atm",
      title: "The $7 Withdrawal",
      content: {
        minutes: 4,
        objectives: ["Know what an ATM can do", "Avoid paying to get your own money"],
        opening: {
          kind: "scenario",
          prompt: "An ATM screen says: \"This machine charges $4. Continue?\" You need $20. What now?",
          choices: [
            { text: "Press Continue", outcome: "You get the $20. The machine keeps $4, and your bank may add its own fee. That can be $7 to reach $20 of your own money." },
            { text: "Find your bank's ATM in the app", outcome: "It may be a walk, but it's usually free." },
            { text: "Buy gum at the store and ask for cash back", outcome: "You pay for the gum and get $20 with no ATM fee. Not every store offers it." },
          ],
        },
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
        example: { title: "Mateo's expensive $20", body: "Mateo needs $20 at a street fair. The ATM there charges $3.50, and his bank adds $2.50 for leaving its network. He pays $6 to get $20. The next week he buys a $2 drink at a grocery store and asks for $20 cash back, which costs him nothing extra." },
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
      title: "The Numbers on Your Account",
      content: {
        minutes: 4,
        objectives: ["Tell a routing number from an account number", "Know when it's safe to share them"],
        opening: {
          kind: "scenario",
          prompt: "Your new job asks for two long numbers from your bank. Where do you get them?",
          choices: [
            { text: "Your bank's app", outcome: "Both are there. Pick the routing number marked for direct deposit." },
            { text: "The front of your debit card", outcome: "That's the card number. It won't work on this form." },
            { text: "A friend who uses the same bank", outcome: "The routing number might match yours. The account number never will." },
          ],
        },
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
        example: { title: "Aisha's first payday", body: "Aisha starts at a bakery, and the direct deposit form asks for two numbers. She copies both from her bank's app and checks them twice. Her coworker mixed up two digits in his account number, and his pay arrived a week late." },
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
            prompt: "Lena and Marcus use the same bank. Which number could be the same on both their direct deposit forms?",
            choices: [
              { text: "The account number", why: "Each account has its own, so theirs are different." },
              { text: "The debit card number", why: "Every card has its own number, and the form doesn't ask for it." },
              { text: "The routing number", why: "It points to the bank, not the person. Some big banks have more than one." },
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
    {
      slug: "understanding-bank-statements",
      title: "Read It Like a Detective",
      content: {
        minutes: 5,
        objectives: ["Check the math on a statement", "Spot charges that need a closer look"],
        opening: {
          kind: "scenario",
          prompt: "Your statement shows $6.99 from \"ZPLT*MEDIA\". You don't know the name. What do you do?",
          choices: [
            { text: "Ignore it, since it's small", outcome: "Thieves often test a card with a small charge. It could also be a subscription you forgot, costing about $84 a year." },
            { text: "Search the name", outcome: "Many odd names turn out to be real stores or apps. Now you know which one this is." },
            { text: "Report it as fraud right away", outcome: "That's the right move if it isn't yours. Check first, so you don't dispute something you bought." },
          ],
        },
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
        example: { title: "Sofia finds $14", body: "Sofia starts the month with $210. She deposits $400 and spends $365, so she expects $245. Her statement says $231. The missing $14 is a photo app she tried once and never canceled. She cancels it and saves $168 a year." },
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
  ],
  simulation: { slug: "saving-banking-simulation-2", title: "The Missing $83" },
  checkpoint: [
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
      id: "u2c1-10",
      prompt: "What's one way a credit union is different from most banks?",
      choices: [
        { text: "Its members own it", why: "It's a not-for-profit, so extra earnings can go back to members." },
        { text: "It can't offer checking accounts or debit cards", why: "Most credit unions offer both." },
        { text: "Your deposits there can't be insured", why: "The NCUA insures deposits at federally insured credit unions." },
      ],
      answer: 0,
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
      id: "u2c2-9",
      prompt: "Which pair is right?",
      choices: [
        { text: "Routing number: your account. Account number: your bank.", why: "That's backwards." },
        { text: "Routing number: your card. Account number: your PIN.", why: "Neither is right. Your card number and PIN are separate." },
        { text: "Routing number: your bank. Account number: your account.", why: "Together they tell a payment exactly where to go." },
      ],
      answer: 2,
    },
  ],
};
