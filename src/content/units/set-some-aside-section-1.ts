import type { Section } from "../schema";

export const section1: Section = {
  title: "Start the habit",
  lessons: [
    {
      slug: "how-much-should-you-save",
      title: "A Cushion for Bad Days",
      content: {
        minutes: 5,
        objectives: ["Decide what an emergency fund is for", "Set a first target you can reach"],
        opening: {
          kind: "scenario",
          prompt: "Your bike gets a flat on the way to work. The repair is $45, and payday is a week away. What do you do?",
          choices: [
            { text: "Pay from savings", outcome: "The problem is over today. You put the $45 back bit by bit." },
            { text: "Borrow from a friend", outcome: "It works once or twice. You start next payday $45 behind." },
            { text: "Walk until payday", outcome: "It's free, but it takes an hour each way, and you might lose shifts." },
          ],
        },
        explanation: [
          "An emergency fund is money for surprises you must pay soon: a repair, a medical bill or a week with no shifts. Without one, a small problem can turn into a loan with interest. A sale on shoes doesn't count. Neither does a yearly bill, because you can see it coming.",
          "Start small. About $500 covers many common surprises, and $100 is a fine first step. Once you pay your own bills, a common guideline is three to six months of essentials: rent, food, utilities, transportation, insurance and minimum debt payments.",
          "Divide to make it real. If you need $360 more in 9 months, that's $40 a month. Keep it in a savings account, where it's safe and easy to reach. When you use some, that's what it's for. Then refill it.",
        ],
        vocabulary: [
          { term: "Emergency fund", meaning: "Savings kept for surprises, like a repair or lost work hours." },
          { term: "Essential expenses", meaning: "Costs you'd still have to pay if your income stopped." },
          { term: "Liquid", meaning: "Easy to turn into cash quickly without losing value." },
        ],
        warmUp: {
          kind: "scenario",
          prompt: "You get $80 for your birthday. Your phone screen is starting to crack, and new shoes are on sale for $75. What do you do?",
          choices: [
            { text: "Buy the shoes", outcome: "You love them. Two weeks later the screen gives out, the repair is $90, and you have $5." },
            { text: "Save all $80", outcome: "When the screen gives out, you only need $10 more. The shoes are back to full price by then." },
            { text: "Save $50 and spend $30", outcome: "You enjoy some of it now. When the screen gives out, you're $40 short instead of $85 short." },
          ],
        },
        example: { title: "Elena counts the essentials", body: "Elena spends $2,400 a month, but $600 of it is eating out, streaming and shopping. If she lost her job, she'd cut those first. Her essentials are $1,800, so three months is $5,400, not $7,200. She starts with $500, then aims for one month, then three." },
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
      title: "Save Before You See It",
      content: {
        minutes: 4,
        objectives: ["Set up savings that happen without you", "Avoid an overdraft from an automatic transfer"],
        opening: {
          kind: "scenario",
          prompt: "You want to save $25 from each paycheck. How will you do it?",
          choices: [
            { text: "Save what's left at the end", outcome: "Most people find there's nothing left." },
            { text: "Move it by hand every payday", outcome: "This works as long as you never forget and never talk yourself out of it." },
            { text: "Set up a transfer for the day after payday", outcome: "You decide once. After a few weeks you may stop noticing it." },
          ],
        },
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
        example: { title: "Omar's $25", body: "Omar is paid every two weeks, which is 26 times a year. He tried to save what was left over and ended last year with $90. This year $25 moves to savings the day after each payday. He soon stops noticing it, and after a year he has put in $650." },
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
            prompt: "Payday is Friday, and you want your savings to come first. What do you set up?",
            choices: [
              { text: "A reminder to buy something nice on Friday", why: "That's spending first. The idea is to save first." },
              { text: "A transfer to savings every Friday", why: "Then you spend from what's left, not the other way around." },
              { text: "Later bill payments, so you can save more", why: "Late bills bring fees. Save an amount that still leaves enough for them." },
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
      slug: "simple-interest-explained",
      title: "Rent for Your Money",
      content: {
        minutes: 5,
        objectives: ["Say who pays interest and why", "Work out simple interest"],
        opening: {
          kind: "scenario",
          prompt: "Your aunt lends you $600 and asks for 5% a year. Your bank pays you 3% on savings. Who's paying rent on money here?",
          choices: [
            { text: "Me, to my aunt", outcome: "Right. You're using her money, so you pay her about $30 a year." },
            { text: "The bank, to me", outcome: "Also right. The bank uses your savings, so it pays you." },
            { text: "Nobody", outcome: "Both are. Interest is the price of using someone else's money, whichever way it goes." },
          ],
        },
        explanation: [
          "Interest is the price of using someone else's money. When you save, the bank uses your money to make loans, so it pays you. When you borrow, you pay. The rate is a percent for one year.",
          "Simple interest is worked out on the principal, the amount you started with. Multiply principal × rate × time, with the rate as a decimal and the time in years. For $500 at 4% for 3 years: $500 × 0.04 × 3 = $60.",
          "Watch the time. Six months is 0.5 of a year. And the formula gives only the interest, so add the principal back to get the total: $560. Most savings accounts have a variable rate, which the bank can change. The rates in these lessons are made up to keep the math clear.",
        ],
        vocabulary: [
          { term: "Interest", meaning: "The price of using someone else's money. You earn it when you save and pay it when you borrow." },
          { term: "Principal", meaning: "The amount you first save or borrow, before any interest." },
          { term: "Simple interest", meaning: "Interest worked out on the principal only." },
          { term: "Variable rate", meaning: "An interest rate that can change over time." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Do you earn interest or pay it?",
          buckets: ["You earn it", "You pay it"],
          items: [
            { text: "You keep $300 in a savings account", bucket: 0, why: "The bank is using your money, so it pays you." },
            { text: "You take out a loan to buy a used car", bucket: 1, why: "You're using the lender's money." },
            { text: "You put $500 in a certificate of deposit at a credit union", bucket: 0, why: "You're the one supplying the money, so you earn." },
            { text: "You pay only part of a credit card bill", bucket: 1, why: "The part you didn't pay is money you still owe, and it's charged interest." },
          ],
        },
        example: { title: "Diego's laptop loan", body: "Diego borrows $600 from his aunt for a laptop. They agree on 5% simple interest, all paid back at the end of 2 years. The interest is $600 × 0.05 × 2 = $60, so he'll owe $660. If he waited a third year, he'd owe another $30, the same as each year before." },
        activity: {
          kind: "sort",
          prompt: "How much simple interest is it?",
          buckets: ["$10", "$20", "$40"],
          items: [
            { text: "$200 at 5% for 2 years", bucket: 1, why: "$200 × 0.05 × 2 = $20." },
            { text: "$1,000 at 2% for 6 months", bucket: 0, why: "Six months is 0.5 years: $1,000 × 0.02 × 0.5 = $10." },
            { text: "$400 at 10% for 1 year", bucket: 2, why: "$400 × 0.10 × 1 = $40." },
            { text: "$100 at 4% for 5 years", bucket: 1, why: "$100 × 0.04 × 5 = $20." },
          ],
        },
        questions: [
          {
            id: "interest-2",
            prompt: "You save $600 at 2% a year. How much interest do you earn in one year?",
            choices: [
              { text: "$12", why: "$600 × 0.02 = $12." },
              { text: "$120", why: "That's 20%. As a decimal, 2% is 0.02, not 0.2." },
              { text: "$1,200", why: "That multiplies by 2. Divide the percent by 100 first." },
            ],
            answer: 0,
          },
          {
            id: "interest-4",
            prompt: "Your savings account has a variable rate of 4%. What does that tell you?",
            choices: [
              { text: "You'll earn 4% for as long as you keep the account", why: "Only a fixed rate stays put, and usually just for a set time." },
              { text: "The rate can go up or down later", why: "Check it now and then, and compare if it drops." },
              { text: "Your balance could drop because of the rate", why: "A lower rate means you earn less. It doesn't take away money you've saved." },
            ],
            answer: 1,
          },
          {
            id: "simple-interest-1",
            prompt: "An account pays simple interest and earned $12 in year one. You add nothing. Why does it earn $12 again in year two?",
            choices: [
              { text: "It only counts your first deposit", why: "Simple interest is worked out on the principal, so it's the same every year." },
              { text: "It counts your deposit plus the first $12", why: "Then year two would pay more than $12. That's compound interest, which comes next." },
              { text: "It counts only the first $12", why: "It always goes back to the amount you started with." },
            ],
            answer: 0,
          },
          {
            id: "simple-interest-2",
            prompt: "You save $300 at 4% simple interest for 2 years. How much interest do you earn?",
            choices: [
              { text: "$12", why: "That's one year. Multiply by 2 years." },
              { text: "$324", why: "That's the total. The question asks for the interest." },
              { text: "$24", why: "$300 × 0.04 × 2 = $24." },
            ],
            answer: 2,
          },
          {
            id: "simple-interest-4",
            prompt: "Which number do you use for a time of 3 months?",
            choices: [
              { text: "3", why: "That would mean 3 years." },
              { text: "0.3", why: "A year has 12 months, not 10." },
              { text: "0.25", why: "3 ÷ 12 = 0.25 of a year." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "how-time-affects-your-savings",
      title: "Growth on Top of Growth",
      content: {
        minutes: 6,
        objectives: ["Explain compound interest", "Estimate how long money takes to double"],
        opening: {
          kind: "scenario",
          prompt: "Would you rather have $1,000 today, or a penny that doubles every day for 30 days?",
          choices: [
            { text: "$1,000 today", outcome: "It feels safe. The penny passes it on day 18." },
            { text: "The penny", outcome: "After 10 days it's only $5.12. By day 30 it's more than $5 million. No bank doubles money daily, but the pattern is real: slow, then fast." },
            { text: "Is this a trick?", outcome: "Only a little. It shows how growth on top of growth fools our guesses." },
          ],
        },
        explanation: [
          "With compound interest, the interest you earn is added to your balance, and next time you earn interest on that too. Save $1,000 at 5%, added once a year. After year 1 you have $1,050. In year 2 you earn $52.50, not $50.",
          "It starts slowly and speeds up, so early years matter most. The rule of 72 gives a quick estimate: divide 72 by the yearly rate to get about how many years money takes to double. At 4%, that's 18 years.",
          "Compounding works against you on debt, because unpaid interest gets added to what you owe. And for a goal only a year away, how much you put in matters far more than the rate.",
        ],
        vocabulary: [
          { term: "Compound interest", meaning: "Interest worked out on the principal plus the interest already added." },
          { term: "Rule of 72", meaning: "72 divided by the yearly rate is about how many years money takes to double." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Is it simple or compound?",
          buckets: ["Simple", "Compound"],
          items: [
            { text: "Earns exactly $20 every year on $400", bucket: 0, why: "The same amount each year means only the principal earns." },
            { text: "Earns $20 the first year and $21 the next, with no new deposits", bucket: 1, why: "The first $20 joined the balance and earned $1 of its own." },
            { text: "A savings account adds interest to your balance each month", bucket: 1, why: "Each month starts from a slightly bigger balance." },
            { text: "A family loan charges 5% of the original amount each year", bucket: 0, why: "It always goes back to the original amount." },
          ],
        },
        example: { title: "Maya and Jonah", body: "Maya saves $50 a month from age 16 to 26, then stops and leaves it alone. Jonah does exactly the same from 26 to 36. Each puts in $6,000. If both earn a steady 4%, compounded monthly, Maya has about $16,400 at age 46 and Jonah has about $11,000. The only difference is that Maya's money had 10 more years." },
        activity: {
          kind: "scenario",
          prompt: "You're 16 and can save $20 a month. When do you start?",
          choices: [
            { text: "Start now with $20 a month", outcome: "At a steady 4%, you'd have about $1,330 when you turn 21. You put in $1,200 of that, and it's there if something comes up." },
            { text: "Wait until 18, then save $20 a month", outcome: "At a steady 4%, you'd have about $760 when you turn 21. You put in $720. Most of the gap is the $480 you didn't save in those two years." },
            { text: "Wait until 18, then save $35 a month to catch up", outcome: "At a steady 4%, you'd have about $1,340 when you turn 21. You can catch up, but you put in $1,260 instead of $1,200, and each month is harder to afford." },
          ],
        },
        questions: [
          {
            id: "compound-interest-2",
            prompt: "You save $100 at 10%, compounded once a year. How much do you have after 2 years?",
            choices: [
              { text: "$120", why: "That's simple interest: $10 each year." },
              { text: "$110", why: "That's after 1 year." },
              { text: "$121", why: "$110 after year 1, then 10% of $110 adds $11." },
            ],
            answer: 2,
          },
          {
            id: "compound-interest-3",
            prompt: "Two accounts pay the same rate and have no fees. One compounds monthly and one compounds yearly. Which earns more over a year?",
            choices: [
              { text: "The monthly one, by a little", why: "Interest joins the balance sooner. The difference is usually small." },
              { text: "The yearly one, because it pays in one big amount", why: "Until it's added, that interest isn't earning anything." },
              { text: "They earn exactly the same amount", why: "They would with simple interest. Compounding more often adds a bit." },
            ],
            answer: 0,
          },
          {
            id: "compound-interest-4",
            prompt: "How can compounding hurt you?",
            choices: [
              { text: "It can shrink your savings balance", why: "Interest adds to savings. Fees and withdrawals are what shrink them." },
              { text: "It makes unpaid debt grow faster", why: "Interest is charged on the interest you didn't pay." },
              { text: "It can't, because it only applies to money you save", why: "Many credit cards compound the balance you owe." },
            ],
            answer: 1,
          },
          {
            id: "savings-time-1",
            prompt: "About how long does money take to double at 3% a year?",
            choices: [
              { text: "3 years", why: "That's the rate. Divide 72 by it." },
              { text: "24 years", why: "72 ÷ 3 = 24." },
              { text: "72 years", why: "72 is the number you divide, not the answer." },
            ],
            answer: 1,
          },
          {
            id: "savings-time-4",
            prompt: "You need $600 for a trip in one year. What will help you most?",
            choices: [
              { text: "Finding an account that pays 1% more", why: "On $600 that adds $6 at most in a year. It's nice, but it won't pay for the trip." },
              { text: "Saving $50 every month", why: "$50 × 12 = $600. Over a short time, deposits do nearly all the work." },
              { text: "Waiting for compounding to speed up", why: "That takes many years. You only have one." },
            ],
            answer: 1,
          },
        ],
        simulator: "compound-interest",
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
      id: "u2c3-2",
      prompt: "You save $700 at 3% a year. How much interest do you earn in one year?",
      choices: [
        { text: "$2.10", why: "That uses 0.3%. As a decimal, 3% is 0.03." },
        { text: "$210", why: "That's 30%. As a decimal, 3% is 0.03." },
        { text: "$21", why: "$700 × 0.03 = $21." },
      ],
      answer: 2,
    },
    {
      id: "u2c3-3",
      prompt: "You borrow $500 at 8% simple interest for 6 months. How much interest do you owe?",
      choices: [
        { text: "$20", why: "$500 × 0.08 × 0.5 = $20." },
        { text: "$40", why: "That's a full year. Six months is 0.5 years." },
        { text: "$240", why: "That uses 6 for the time. The formula needs years." },
      ],
      answer: 0,
    },
    {
      id: "u2c3-4",
      prompt: "An account earns $30 in year 1 and $30.90 in year 2, with no deposits and the same rate. What's happening?",
      choices: [
        { text: "It's paying simple interest", why: "Simple interest would pay $30 both years." },
        { text: "Interest is compounding", why: "The first $30 earned 90 cents of its own." },
        { text: "The bank added a bonus for staying", why: "The extra is exactly 3% of the first $30, so it's interest on interest." },
      ],
      answer: 1,
    },
    {
      id: "u2c3-5",
      prompt: "You save $200 at 10%, compounded once a year. How much do you have after 2 years?",
      choices: [
        { text: "$242", why: "$220 after year 1, then 10% of $220 adds $22." },
        { text: "$240", why: "That's simple interest: $20 each year." },
        { text: "$220", why: "That's after 1 year." },
      ],
      answer: 0,
    },
    {
      id: "u2c3-6",
      prompt: "Use the rule of 72. About how long does money take to double at 6%?",
      choices: [
        { text: "6 years", why: "That's the rate. Divide 72 by it." },
        { text: "About 17 years", why: "That's 100 ÷ 6, which is how long simple interest would take." },
        { text: "12 years", why: "72 ÷ 6 = 12." },
      ],
      answer: 2,
    },
    {
      id: "u2c3-7",
      prompt: "Two friends each save $1,000 at 4% and leave it until age 40. One starts at 15 and the other at 25. Who ends up with more?",
      choices: [
        { text: "The one who started at 25, because they earned more by then", why: "Both put in the same $1,000, whatever their pay was." },
        { text: "The one who started at 15", why: "Their money had 10 more years to compound." },
        { text: "They end up with the same, because the rate is the same", why: "The rate is the same, but the time isn't." },
      ],
      answer: 1,
    },
  ],
};
