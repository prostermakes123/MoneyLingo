import type { Section } from "../schema";

export const section4: Section = {
  title: "Your savings plan",
  lessons: [
    {
      slug: "what-is-an-emergency-fund",
      title: "What Is an Emergency Fund?",
      content: {
        minutes: 4,
        objectives: ["Tell an emergency from an ordinary expense", "Choose a good place to keep emergency money"],
        explanation: [
          "An emergency fund is money you keep for surprises: a repair, a medical bill, or a week with no work hours. Without one, people often have to borrow, and then they pay interest on top of the problem.",
          "To decide if something counts, ask three questions. Is it unexpected? Is it necessary? Does it have to be paid soon? A broken phone you need for work may pass. A sale on shoes doesn't. Neither does a yearly bill, because you can see it coming and save for it separately.",
          "Keep the money safe and easy to reach, but not too easy to spend. A savings account works well. Stocks don't, because they could be down on the day you need the money. If you use some of the fund, that's what it's for. Refill it when you can.",
        ],
        vocabulary: [
          { term: "Emergency fund", meaning: "Savings kept only for surprises you have to pay for." },
          { term: "Liquid", meaning: "Easy to turn into cash quickly without losing value." },
        ],
        example: {
          title: "Tyrell's flat tire",
          body: "Tyrell drives to his job, and a tire bursts. A new one costs $140. He has $300 in an emergency fund, so he pays and gets to his shift. Now he has $160 left. He moves $35 a month back in, and four months later he's at $300 again.",
        },
        activity: {
          kind: "sort",
          prompt: "Would you use the emergency fund?",
          buckets: ["Yes, use it", "No, plan for it"],
          items: [
            { text: "Your glasses break and you can't see the board", bucket: 0, why: "It's a surprise, you need them, and it can't wait." },
            { text: "Concert tickets go on sale tomorrow", bucket: 1, why: "It's soon, but it isn't necessary. Use your fun money." },
            { text: "Your car insurance is due, like it is every six months", bucket: 1, why: "It's necessary, but you know it's coming. Set aside a little each month." },
            { text: "Your hours are cut and you can't cover your phone bill", bucket: 0, why: "Losing income is one of the main reasons to have a fund." },
          ],
        },
        questions: [
          {
            id: "emergency-fund-1",
            prompt: "Which of these is a true emergency expense?",
            choices: [
              { text: "Birthday gifts for your family in December", why: "Birthdays come every year, so you can plan for them." },
              { text: "A repair on the bike you ride to work", why: "It's unexpected, you need it, and it can't wait." },
              { text: "A new game that's 60% off until midnight", why: "A deadline makes it feel urgent, but it isn't necessary." },
            ],
            answer: 1,
          },
          {
            id: "emergency-fund-2",
            prompt: "Where's the best place to keep an emergency fund?",
            choices: [
              { text: "In a savings account", why: "It's safe, it earns some interest, and you can get to it quickly." },
              { text: "In stocks, so it grows faster", why: "Prices could be down on the day you need the money." },
              { text: "In your checking account, mixed with spending money", why: "It's easy to spend by accident there. Keep it apart." },
            ],
            answer: 0,
          },
          {
            id: "emergency-fund-3",
            prompt: "How does an emergency fund save you money?",
            choices: [
              { text: "It stops emergencies from happening", why: "It can't prevent them. It makes them easier to pay for." },
              { text: "It pays a higher rate than other savings", why: "The rate depends on the account, not on what the money is for." },
              { text: "You don't have to borrow and pay interest", why: "Paying from savings ends the problem that day." },
            ],
            answer: 2,
          },
          {
            id: "emergency-fund-4",
            prompt: "You spend $120 of your $400 fund on an urgent dental visit. What should you do next?",
            choices: [
              { text: "Refill it as your budget allows", why: "You used it the right way. Now get it ready for the next surprise." },
              { text: "Feel bad and never touch the fund again", why: "Paying for real emergencies is what the money is for." },
              { text: "Spend the other $280, since the fund is already broken", why: "$280 still protects you from a lot of surprises." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "how-much-should-you-save",
      title: "How Much Should You Save?",
      content: {
        minutes: 4,
        objectives: ["Set an emergency fund target in steps", "Turn a target into a monthly amount"],
        explanation: [
          "Start small. A first target of about $500 covers many common surprises. If that's too much for now, pick $100. Reaching a small goal is better than giving up on a big one.",
          "Once you pay your own bills, a common guideline is three to six months of essential expenses. Essentials are what you'd still have to pay without a paycheck: rent, food, utilities, transportation, insurance and minimum debt payments. If yours are $1,500 a month, that's $4,500 to $9,000. It can take years to get there, and that's normal.",
          "To make any target real, divide what's left to save by the number of months. If you need $500, have $140 and want to finish in 9 months, that's $360 ÷ 9 = $40 a month. If $40 doesn't fit your budget, take more months or lower the target.",
        ],
        vocabulary: [
          { term: "Essential expenses", meaning: "Costs you'd still have to pay if your income stopped." },
          { term: "Target", meaning: "The amount you're aiming to save." },
        ],
        example: {
          title: "Elena counts the essentials",
          body: "Elena spends $2,400 a month, but $600 of it is eating out, streaming and shopping. If she lost her job, she'd cut those first. Her essentials are $1,800, so three months is $5,400, not $7,200. She starts with $500, then aims for one month, then three.",
        },
        activity: {
          kind: "sort",
          prompt: "Who needs a bigger emergency fund?",
          buckets: ["Smaller could work", "Aim for bigger"],
          items: [
            { text: "A student who lives at home and pays only for a phone plan", bucket: 0, why: "With few bills, even $100 to $500 covers a lot." },
            { text: "A photographer whose pay changes every month", bucket: 1, why: "Uneven pay means slow months to get through." },
            { text: "A parent with two kids and the only paycheck at home", bucket: 1, why: "If that one paycheck stops, everyone is affected." },
            { text: "A nurse with steady pay who splits low rent with two roommates", bucket: 0, why: "Low bills and steady income mean less to cover. About three months may be plenty." },
          ],
        },
        questions: [
          {
            id: "how-much-save-1",
            prompt: "Your essentials cost $1,200 a month. How much is a three-month emergency fund?",
            choices: [
              { text: "$1,200", why: "That's one month." },
              { text: "$400", why: "That divides by 3. You need three months' worth, so multiply." },
              { text: "$3,600", why: "$1,200 × 3 = $3,600." },
            ],
            answer: 2,
          },
          {
            id: "how-much-save-2",
            prompt: "Which cost belongs in your essential expenses?",
            choices: [
              { text: "Eating out with friends every Friday", why: "It's fun, but you could pause it if your income stopped." },
              { text: "The minimum payment on a loan", why: "It's still due without a paycheck, and missing it can bring fees." },
              { text: "A music subscription", why: "You could cancel it for a while." },
            ],
            answer: 1,
          },
          {
            id: "how-much-save-3",
            prompt: "You want $500 and have $80. How much a month gets you there in 7 months?",
            choices: [
              { text: "$60", why: "$500 − $80 = $420, and $420 ÷ 7 = $60." },
              { text: "About $71", why: "That's $500 ÷ 7. You already have $80 of it." },
              { text: "$80", why: "That's what you have now. Divide what's left by the months." },
            ],
            answer: 0,
          },
          {
            id: "how-much-save-4",
            prompt: "Six months of expenses feels impossible right now. What's the best move?",
            choices: [
              { text: "Wait until you earn more, then save it all", why: "A surprise could come first, and then you'd have nothing." },
              { text: "Skip rent for a month to catch up", why: "Rent is an essential. Missing it creates a bigger problem." },
              { text: "Pick a small first target", why: "$100 or $500 already protects you from many surprises." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "automatic-savings",
      title: "Automatic Savings",
      content: {
        minutes: 4,
        objectives: ["Set up savings that happen without you", "Avoid an overdraft from an automatic transfer"],
        explanation: [
          "If you wait to save what's left at the end of the month, there's often nothing left. Paying yourself first flips the order: money goes to savings right after payday, and you spend from the rest.",
          "There are two common ways to make it automatic. You can schedule a transfer from checking to savings at your bank. Or, if you're paid by direct deposit, ask if your employer can split your pay, so part of it goes straight to savings.",
          "Pick the amount and the day carefully. If a transfer goes out when your balance is low, you could overdraw your account and be charged a fee. Schedule it for just after payday, start small, and turn on low-balance alerts. If your hours drop, lower it or pause it.",
        ],
        vocabulary: [
          { term: "Pay yourself first", meaning: "Save as soon as you're paid, before you spend." },
          { term: "Automatic transfer", meaning: "Money your bank moves on a schedule you set." },
          { term: "Split direct deposit", meaning: "Pay sent to two accounts, such as checking and savings." },
        ],
        example: {
          title: "Omar's $25",
          body: "Omar is paid every two weeks, which is 26 times a year. He tried to save what was left over and ended last year with $90. This year $25 moves to savings the day after each payday. He soon stops noticing it, and after a year he has put in $650.",
        },
        activity: {
          kind: "scenario",
          prompt: "You're paid $320 on the 1st and the 15th. A $180 bill comes out on the 14th. When should $40 move to savings?",
          choices: [
            { text: "On the 2nd, the day after payday", outcome: "The $40 is saved before you can spend it. You have $280 left, so you know you need to keep $180 of it for the bill." },
            { text: "On the 14th, the same day as the bill", outcome: "This is the riskiest day. Your balance is at its lowest, and $220 has to go out. If you have less than that, you could be charged an overdraft fee." },
            { text: "Whenever there's money left over", outcome: "You stay flexible, and there's less risk of an overdraft. But it depends on remembering, and some months there won't be anything left." },
          ],
        },
        questions: [
          {
            id: "auto-savings-1",
            prompt: "What does \"pay yourself first\" mean?",
            choices: [
              { text: "Buy something nice on payday", why: "That's spending first. The idea is to save first." },
              { text: "Save right after you're paid", why: "Then you spend from what's left, not the other way around." },
              { text: "Pay your bills late so you can save more", why: "Late bills bring fees. Save an amount that still leaves enough for them." },
            ],
            answer: 1,
          },
          {
            id: "auto-savings-2",
            prompt: "You move $30 to savings every two weeks, 26 times a year. How much do you put in?",
            choices: [
              { text: "$780", why: "$30 × 26 = $780." },
              { text: "$360", why: "That's 12 transfers. Every two weeks makes 26." },
              { text: "$1,560", why: "That's 52 transfers, one a week." },
            ],
            answer: 0,
          },
          {
            id: "auto-savings-3",
            prompt: "What's the main risk of an automatic transfer?",
            choices: [
              { text: "The bank keeps the money if you stop", why: "The money stays yours, and you can change or stop the transfer." },
              { text: "Your savings rate drops each time you transfer", why: "Transfers don't change your rate." },
              { text: "It could overdraw your checking account", why: "Time it for just after payday and turn on low-balance alerts." },
            ],
            answer: 2,
          },
          {
            id: "auto-savings-4",
            prompt: "Your work hours are cut in half for two months. What should you do about your automatic transfer?",
            choices: [
              { text: "Lower it or pause it, then raise it again later", why: "Your plan should fit your income. Set a reminder so you remember to restart it." },
              { text: "Leave it, because changing it breaks the habit", why: "If the money isn't there, you could pay overdraft fees." },
              { text: "Close your savings account", why: "You'd lose a place to save, and you'd have to start over." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "online-banks-vs-traditional-banks",
      title: "Online Banks vs. Traditional Banks",
      content: {
        minutes: 4,
        objectives: ["Compare online and traditional banks", "Check that your money would be insured"],
        explanation: [
          "Traditional banks and credit unions have branches where you can talk to someone, deposit cash or get a cashier's check. Online banks have few branches or none. You do everything in an app, on a website or by phone.",
          "Because they don't run many branches, online banks often pay higher savings rates and charge fewer fees. The trade-off is that depositing cash can be harder, and there's no counter to walk up to when something goes wrong. These are patterns, not rules, so compare real accounts.",
          "Being online doesn't make a bank less safe. What matters is insurance. Look the bank up with the FDIC's BankFind tool, or a credit union with the NCUA. Be careful with money apps: many aren't banks. The FDIC doesn't insure the app company itself, so find out which insured bank holds your money and what happens if the app shuts down.",
        ],
        vocabulary: [
          { term: "Online bank", meaning: "A bank you use mainly by app, website or phone, with few or no branches." },
          { term: "Branch", meaning: "A bank location you can visit in person." },
          { term: "BankFind", meaning: "The FDIC's free tool for checking if a bank is insured." },
        ],
        example: {
          title: "Rosa uses both",
          body: "Rosa gets cash tips, so she keeps checking at a bank near her job where she can deposit them. Her $1,000 in savings earned 0.5% there, about $5 a year. She finds an online bank that pays 4% with no fee, and checks that it's insured. The same $1,000 now earns about $40 a year.",
        },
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
            id: "online-banks-3",
            prompt: "A money app says, \"We're not a bank.\" What should you find out before you keep savings there?",
            choices: [
              { text: "How many people have downloaded it", why: "Being popular doesn't protect your money." },
              { text: "Which insured bank holds your money", why: "The app company itself isn't insured. Then check that bank in BankFind." },
              { text: "Nothing, since every app that holds money is insured", why: "The FDIC insures deposits at banks, not app companies." },
            ],
            answer: 1,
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
      slug: "build-your-savings-plan-challenge",
      title: "Build Your Savings Plan Challenge",
      content: {
        minutes: 8,
        objectives: ["Build a monthly plan that reaches two savings goals", "Use everything you learned in Unit 2"],
        explanation: [
          "This is the last stop in Unit 2. You'll build a savings plan for a student with a part-time job, then answer ten questions from across the unit.",
          "A savings plan answers four questions. How much do you need? When do you need it? Where will you keep it? How will the money get there?",
          "Take each target and divide it by the number of months. Cover the bills first, then both goals, and leave a cushion in checking so an automatic transfer can't overdraw the account.",
        ],
        vocabulary: [
          { term: "Savings plan", meaning: "A target, a date, an account and a regular amount." },
          { term: "Cushion", meaning: "Extra money left in checking so a payment doesn't overdraw it." },
        ],
        example: {
          title: "Meet Nadia",
          body: "Nadia is 17, lives at home and takes home $600 a month from a bakery. She has two goals for the next six months: a $600 emergency fund and $720 for a laptop. That's $100 a month for the first and $120 for the second. She pays for her own phone, bus rides and lunches.",
        },
        activity: {
          kind: "allocate",
          prompt: "Build Nadia's plan. Give all $600 a job.",
          income: 600,
          categories: [
            { name: "Phone", min: 40, why: "Her share of the family plan is $40." },
            { name: "Bus rides", min: 60, why: "Getting to school and work costs about $60." },
            { name: "Lunches", min: 80, why: "About $20 a week, or $80 for four weeks." },
            { name: "Emergency fund", min: 100, why: "$600 ÷ 6 months = $100." },
            { name: "Laptop", min: 120, why: "$720 ÷ 6 months = $120." },
            { name: "Checking cushion", min: 30, why: "At least $30 stays put, so a payment can't overdraw the account." },
            { name: "Fun", min: 0, why: "Nothing is required, but a plan with some fun is easier to keep." },
          ],
        },
        questions: [
          {
            id: "u2-challenge-1",
            prompt: "Nadia wants $720 for a laptop in six months. Then she learns she needs it in four. How much a month does that take?",
            choices: [
              { text: "$120", why: "That's the six-month plan. She has two fewer months now." },
              { text: "$180", why: "$720 ÷ 4 months = $180." },
              { text: "$240", why: "That would get her there in three months." },
            ],
            answer: 1,
          },
          {
            id: "u2-challenge-2",
            prompt: "Where should Nadia keep her emergency fund?",
            choices: [
              { text: "In checking, so she can tap to spend it", why: "It would be easy to spend by accident and earn little or nothing." },
              { text: "In stocks, so it can grow", why: "Prices could be down on the day she needs the money." },
              { text: "In an insured savings account", why: "It's protected, it earns interest, and she can still reach it." },
            ],
            answer: 2,
          },
          {
            id: "u2-challenge-3",
            prompt: "Bank A pays 4% APY and charges $2 a month. Bank B pays 3% APY with no fee. Nadia leaves $600 there for a year. Which is better?",
            choices: [
              { text: "Bank B, by about $18", why: "B pays $18. A pays about $24 and charges $24, so nothing is left." },
              { text: "Bank A, because its APY is higher", why: "Its $24 of fees cancel out about $24 of interest." },
              { text: "Neither, since banks don't pay interest on small balances", why: "Many do. Check if there's a minimum balance." },
            ],
            answer: 0,
          },
          {
            id: "u2-challenge-4",
            prompt: "Nadia's app shows a $210 current balance and a $60 pending purchase. How much is really available?",
            choices: [
              { text: "$210", why: "$60 of that is already promised." },
              { text: "$270", why: "A pending purchase takes money away." },
              { text: "$150", why: "$210 − $60 = $150." },
            ],
            answer: 2,
          },
          {
            id: "u2-challenge-5",
            prompt: "When should Nadia schedule her automatic transfer to savings?",
            choices: [
              { text: "The day before payday", why: "Her balance is lowest then, so an overdraft is more likely." },
              { text: "Just after payday", why: "The money is there, and it's saved before she can spend it." },
              { text: "On a different day each month", why: "She'd have to keep changing it, and some days her balance will be low." },
            ],
            answer: 1,
          },
          {
            id: "u2-challenge-6",
            prompt: "Nadia uses another bank's ATM twice a month. Each time, the ATM charges $3 and her bank charges $2. What does that cost in a year?",
            choices: [
              { text: "$120", why: "$5 each time × 2 × 12 months = $120." },
              { text: "$60", why: "That's one visit a month. She goes twice." },
              { text: "$72", why: "That counts only the ATM's $3. Her own bank charges $2 too." },
            ],
            answer: 0,
          },
          {
            id: "u2-challenge-7",
            prompt: "What does the bakery need to pay Nadia by direct deposit?",
            choices: [
              { text: "Her debit card number and PIN", why: "Never share your PIN. Direct deposit doesn't use your card." },
              { text: "Her online banking password", why: "Nobody else needs that, including an employer." },
              { text: "Her routing number and account number", why: "One finds her bank, and the other finds her account." },
            ],
            answer: 2,
          },
          {
            id: "u2-challenge-8",
            prompt: "Nadia leaves $1,000 alone at 4%, compounded once a year. How much does she have after two years?",
            choices: [
              { text: "$1,081.60", why: "$1,040 after year 1, then 4% of $1,040 adds $41.60." },
              { text: "$1,080", why: "That's simple interest. Her first $40 earns interest too." },
              { text: "$1,040", why: "That's after one year." },
            ],
            answer: 0,
          },
          {
            id: "u2-challenge-9",
            prompt: "In month three, Nadia spends $150 of her emergency fund to fix her glasses. What should she do now?",
            choices: [
              { text: "Give up on both goals", why: "The fund did its job. She only needs to adjust the plan." },
              { text: "Refill the fund, even if the laptop takes longer", why: "Another surprise could come. Laptop plans can move by a month or two." },
              { text: "Use a credit card for the next surprise", why: "That could mean paying interest. A refilled fund avoids it." },
            ],
            answer: 1,
          },
          {
            id: "u2-challenge-10",
            prompt: "Nadia finds an online bank with a great rate. What should she check first?",
            choices: [
              { text: "If her friends use it", why: "Friends can help, but they can't tell her that her money is protected." },
              { text: "If it has the nicest app", why: "A good app helps, but safety comes first." },
              { text: "If the rate is the highest she can find", why: "A high rate means little if the money isn't protected." },
              { text: "If it's in BankFind", why: "That shows it's really FDIC-insured. Then she can compare fees and rates." },
            ],
            answer: 3,
          },
        ],
      },
    },
  ],
};
