import type { Section } from "../schema";

export const section3: Section = {
  title: "When debt gets heavy",
  lessons: [
    {
      slug: "how-credit-card-debt-builds",
      title: "The Smallest Payment Costs the Most",
      content: {
        minutes: 5,
        objectives: ["Explain why minimum payments cost so much", "Pick a way to pay off debt"],
        opening: {
          kind: "scenario",
          prompt: "You owe $1,000 at 24% APR. What will you pay each month?",
          choices: [
            { text: "The $25 minimum", outcome: "It takes nearly seven years and costs about $1,030 in interest. You'd pay for everything twice." },
            { text: "$50", outcome: "It's gone in 26 months, with about $290 in interest." },
            { text: "$100", outcome: "It's gone in a year, with about $127 in interest." },
          ],
        },
        explanation: [
          "The minimum payment keeps you on time and avoids a late fee. But most of it can go to interest, so the debt hardly moves. Your statement has to show how long it would take to pay off with minimums, and what that would cost.",
          "Card debt rarely starts with one big purchase. It grows when you spend a bit more than you pay each month, and interest is charged on the interest. To stop it, stop adding to the balance and pay as much over the minimum as you can. All of the extra lowers what you owe.",
          "With several debts, pay the minimum on all and put the extra toward one. The avalanche method goes after the highest rate first and costs least. The snowball method goes after the smallest balance and gives quick wins. If you can't make the minimum, call the card company before it's due. Some have hardship plans.",
        ],
        vocabulary: [
          { term: "Minimum payment", meaning: "The least you must pay on a debt each month." },
          { term: "Avalanche method", meaning: "Paying extra on the debt with the highest rate first." },
          { term: "Snowball method", meaning: "Paying extra on the smallest debt first." },
          { term: "Hardship plan", meaning: "Easier terms a lender may offer if you're struggling." },
        ],
        warmUp: {
          kind: "scenario",
          prompt: "You owe $600 at 24% APR. What will you pay each month?",
          choices: [
            { text: "$30 a month", outcome: "You're done in 26 months and pay about $174 in interest. It's easier each month, but you're paying for over two years." },
            { text: "$60 a month", outcome: "You're done in 12 months and pay about $76 in interest. That saves nearly $100 compared with paying $30." },
            { text: "Wait and pay nothing this month", outcome: "You'd probably get a late fee, and interest keeps building. After 30 days, the late payment can show on your credit report." },
          ],
        },
        example: { title: "Tasha's extra $50", body: "Tasha charges $200 a month and pays $150. After a year of that she has added $600 of debt, plus about $70 in interest at 24% APR. No single month felt like a problem. She stops using the card and starts paying $100 a month, and it's gone in about eight months." },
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
            id: "minimum-payments-4",
            prompt: "You lose your job and can't make the minimum. What should you do?",
            choices: [
              { text: "Ignore the bills until you find work", why: "Fees and late marks add up fast." },
              { text: "Get a cash advance from the same card", why: "That adds a fee and more debt." },
              { text: "Call the card company before it's due", why: "They may lower the payment for a while." },
            ],
            answer: 2,
          },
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
        ],
      },
    },
    {
      slug: "good-debt-vs-bad-debt",
      title: "Loans With Something on the Line",
      content: {
        minutes: 5,
        objectives: ["Tell secured loans from unsecured ones", "Judge if a loan is worth it"],
        opening: {
          kind: "scenario",
          prompt: "Your friend needs $800. A lender will give it to him fast if he hands over the title to his car. What do you tell him?",
          choices: [
            { text: "Do it, it's quick", outcome: "If he can't repay, he could lose the car, and maybe the job it gets him to." },
            { text: "Ask what happens if you miss a payment", outcome: "That's the question. The answer here is that the lender can take the car." },
            { text: "Try a credit union first", outcome: "A small personal loan there may cost far less, with nothing to lose but your credit." },
          ],
        },
        explanation: [
          "Some loans are backed by something you own, called collateral. A car loan is backed by the car, and a mortgage by the home. If you stop paying, the lender can take it. These are secured loans. Credit cards and most student loans are unsecured: there's nothing to take right away, so the rate is often higher.",
          "Rates can be fixed, so your payment stays the same, or variable, so it can rise. A longer loan has smaller payments and costs more in total. A cosigner can help you get approved, but they owe the money if you don't pay.",
          "Is it worth it? A low rate on something that helps you earn more or holds its value is easier to defend than a high rate on something soon used up. But labels like \"good debt\" are only a start. Ask what it costs in total, what it gives you, and if you could still pay if something went wrong.",
        ],
        vocabulary: [
          { term: "Collateral", meaning: "Something the lender can take if you don't repay." },
          { term: "Secured loan", meaning: "A loan backed by something the lender can take if you don't pay." },
          { term: "Unsecured loan", meaning: "A loan with no collateral behind it." },
          { term: "Cosigner", meaning: "Someone who agrees to pay if you don't." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Secured or unsecured?",
          buckets: ["Secured", "Unsecured"],
          items: [
            { text: "A mortgage", bucket: 0, why: "The home backs it." },
            { text: "A regular credit card", bucket: 1, why: "The bank can't come and take your groceries." },
            { text: "A car loan", bucket: 0, why: "The lender can repossess the car." },
            { text: "A federal student loan", bucket: 1, why: "Nobody can take back a degree. You still have to repay it." },
          ],
        },
        example: { title: "Two $3,000 loans", body: "Ben borrows $3,000 at 7% for a certificate that raises his pay by $4,000 a year. Carl puts a $3,000 vacation on a card at 25% and pays it off over three years. Ben's loan costs a few hundred dollars and pays for itself. Carl's costs about $1,300 in interest, and the trip was over in a week." },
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
            id: "collateral-1",
            prompt: "You stop paying on a car loan. What can the lender do that a credit card company can't do right away?",
            choices: [
              { text: "Take the car", why: "It's the collateral for the loan." },
              { text: "Lower your credit score", why: "Both can report missed payments." },
              { text: "Charge a late fee", why: "Both can do that." },
            ],
            answer: 0,
          },
          {
            id: "collateral-2",
            prompt: "Two $5,000 loans: one is backed by a savings account, and one isn't backed by anything. Which usually has the lower rate?",
            choices: [
              { text: "The one with nothing behind it", why: "It's riskier for the lender, so it often costs more." },
              { text: "The one backed by savings", why: "The lender has something to fall back on." },
              { text: "They're always the same", why: "Risk changes the price." },
            ],
            answer: 1,
          },
          {
            id: "u3-challenge-7",
            prompt: "Camila's friend asks her to cosign a $5,000 loan. What would that mean?",
            choices: [
              { text: "She's only promising that her friend is a nice person", why: "It's a legal promise about money." },
              { text: "She'd owe the money if her friend didn't pay", why: "And missed payments could hurt her credit." },
              { text: "She'd get half of the money", why: "Cosigners don't receive any of it." },
            ],
            answer: 1,
          },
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
            id: "good-bad-debt-3",
            prompt: "When can a student loan turn into a bad deal?",
            choices: [
              { text: "When the school is close to home", why: "Living at home can lower the cost." },
              { text: "When you borrow a lot and don't finish", why: "You'd owe the money without the degree that was meant to help you repay it." },
              { text: "When it has a fixed rate", why: "A fixed rate makes payments easier to predict." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "fast-cash-high-price",
      title: "Fast Cash, High Price",
      content: {
        minutes: 4,
        objectives: ["Work out what a payday loan really costs", "Find a cheaper way to cover a gap"],
        opening: {
          kind: "scenario",
          prompt: "Rent is due Friday, and you're $300 short. A store sign says \"Cash in 10 minutes.\" What do you try?",
          choices: [
            { text: "The store", outcome: "You get $300 today and owe about $345 in two weeks. If you can't pay it all, you can pay the $45 fee to get two more weeks, and then you owe $345 all over again." },
            { text: "Call the landlord", outcome: "Many will take part now and the rest on payday, if you ask before it's late." },
            { text: "Ask at a credit union", outcome: "Some offer small loans meant to replace payday loans, at far lower rates." },
          ],
        },
        explanation: [
          "A payday loan is a small loan due on your next payday. A common price is $15 for every $100 you borrow for two weeks. That sounds like 15%, but it's for two weeks, not a year. As an APR, it's almost 400%.",
          "The trap is the due date. The whole amount is due at once. If you can't pay it, many lenders let you pay the fee and wait two more weeks, still owing everything. Title loans add a second danger: you can lose your car. Rent-to-own stores and some \"pay in 4\" plans can cost more than they look, too.",
          "Try cheaper things first: a payment plan with whoever you owe, a small loan from a credit union, an advance from your employer, help from a local charity, or selling something. Pawnshops are costly as well, but if you don't repay, you lose the item and that's the end of it.",
        ],
        vocabulary: [
          { term: "Payday loan", meaning: "A small, short loan with a very high cost, due on your next payday." },
          { term: "Title loan", meaning: "A loan that lets the lender take your car if you don't pay." },
          { term: "Rollover", meaning: "Paying a fee to put off a loan, while still owing all of it." },
          { term: "Rent-to-own", meaning: "Renting something with payments until you own it, often for far more than the price." },
        ],
        example: { title: "Five fees later", body: "Kev borrows $300 and owes $345 in two weeks. He can't pay it all, so he pays the $45 fee and rolls it over. He does that four times, then pays it off. In ten weeks he has paid $225 in fees to borrow $300. The $300 never got any smaller until the last day." },
        activity: {
          kind: "spot",
          prompt: "Read this loan before you sign",
          title: "QuickCash loan agreement",
          lines: [
            { text: "Amount you receive", value: "$400", about: "This is what you walk out with." },
            { text: "Fee", value: "$60", about: "$15 for every $100. It looks small next to $400." },
            { text: "Due", value: "$460 in 14 days", about: "All of it at once, out of one paycheck." },
            { text: "APR", value: "391%", about: "The law makes the lender show this. It turns the two-week fee into a yearly rate you can compare." },
            { text: "If you can't pay", value: "Pay $60 to renew for 14 days", about: "You'd pay $60 and still owe $460." },
            { text: "Payment method", value: "We may withdraw from your bank account", about: "If the money isn't there, your bank may charge you too." },
          ],
          finds: [
            { ask: "Which line lets you compare this with a credit card?", line: 3 },
            { ask: "Which line can keep you paying without lowering your debt?", line: 4 },
            { ask: "Which line could cause an overdraft?", line: 5 },
          ],
          ending: "A card at 25% APR isn't cheap, but this loan costs more than fifteen times as much. When you see a fee, look for the APR.",
        },
        questions: [
          {
            id: "fast-cash-1",
            prompt: "You borrow $200 at $15 per $100 for two weeks. What do you owe?",
            choices: [
              { text: "$215", why: "It's $15 for each $100, and you borrowed two of them." },
              { text: "$200", why: "The fee gets added." },
              { text: "$230", why: "$200 + $30 in fees." },
            ],
            answer: 2,
          },
          {
            id: "fast-cash-2",
            prompt: "You renew that loan three times, then pay it off. How much did you pay in fees?",
            choices: [
              { text: "$90", why: "Count the first two weeks as well." },
              { text: "$120", why: "$30 × 4 periods." },
              { text: "$30", why: "Each renewal costs another $30." },
            ],
            answer: 1,
          },
          {
            id: "fast-cash-3",
            prompt: "A rent-to-own store offers a $400 TV for $20 a week for 52 weeks. What does it really cost?",
            choices: [
              { text: "$1,040", why: "$20 × 52. That's more than twice the price." },
              { text: "$400", why: "That's the price if you just buy it." },
              { text: "$520", why: "That would be $10 a week." },
            ],
            answer: 0,
          },
          {
            id: "fast-cash-4",
            prompt: "You'll be $120 short on the electric bill. What should you try first?",
            choices: [
              { text: "A title loan", why: "You'd put your car at risk over $120." },
              { text: "Ask the company for a payment plan", why: "Many have one, and it may be free." },
              { text: "Skip the bill quietly", why: "Late fees or a shutoff could follow." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "your-rights-when-you-borrow",
      title: "Your Rights When You Borrow",
      content: {
        minutes: 4,
        objectives: ["Name rights that protect borrowers", "Handle a debt collector"],
        opening: {
          kind: "scenario",
          prompt: "A caller says you owe $640 and will be arrested today unless you pay. You don't recognize the debt. What do you do?",
          choices: [
            { text: "Pay to make it stop", outcome: "You may have paid a scammer, or a debt that isn't yours." },
            { text: "Say \"Send it to me in writing,\" and hang up", outcome: "A real collector has to send you details. You can't be arrested for owing on a card or loan." },
            { text: "Argue", outcome: "It wastes your time, and you might share something private. Get it in writing." },
          ],
        },
        explanation: [
          "Federal laws protect you when you borrow. Lenders must tell you the APR and total cost before you sign. They can't turn you down because of race, color, religion, national origin, sex, marital status or age, if you're old enough to sign. If they say no, you can ask why.",
          "If your card bill has an error, or you're charged for something that never came, you generally have 60 days from the statement to dispute it in writing. The card company has to look into it, and you don't have to pay that part while it does.",
          "If a debt goes to a collector, they can't threaten you, lie, or call before 8 a.m. or after 9 p.m. unless you agree. They must send details of the debt. Dispute it in writing within 30 days, and they have to stop until they show it's yours. Report abuse to the CFPB. If you're ever sued over a debt, don't ignore it. Answer by the deadline.",
        ],
        vocabulary: [
          { term: "Debt collector", meaning: "A company that tries to get you to pay an old debt." },
          { term: "Validation notice", meaning: "The details a collector must send you about a debt." },
          { term: "Billing error", meaning: "A wrong charge on a credit card statement." },
          { term: "Discrimination", meaning: "Treating someone worse because of things like race, sex or religion." },
        ],
        example: { title: "Wrong Maria", body: "Maria gets calls about a $900 hospital bill. She asks for it in writing. The notice shows a birth date that isn't hers. She mails a dispute letter the same week and keeps a copy. The collector was after a different Maria, and the calls stop." },
        activity: {
          kind: "sort",
          prompt: "Legal or not?",
          buckets: ["Allowed", "Not allowed"],
          items: [
            { text: "A collector calls at 6 a.m.", bucket: 1, why: "Not before 8 a.m., unless you agreed." },
            { text: "A lender turns you down because your income is too low", bucket: 0, why: "Income is about your ability to repay. They must tell you the reason if you ask." },
            { text: "A lender offers a worse rate because of your religion", bucket: 1, why: "That's discrimination, and it's illegal." },
            { text: "A collector says you'll go to jail for a card debt", bucket: 1, why: "It's a lie, and collectors can't use threats like that." },
            { text: "A collector sues you over a real debt", bucket: 0, why: "They can. Always respond, because ignoring it can mean you lose." },
          ],
        },
        questions: [
          {
            id: "rights-1",
            prompt: "Your card was charged $80 for shoes that never arrived. What should you do?",
            choices: [
              { text: "Dispute it with the card company within 60 days", why: "It has to look into it." },
              { text: "Pay it and forget it", why: "You'd lose $80 you don't owe." },
              { text: "Cancel the card and move", why: "You'd still have the charge." },
            ],
            answer: 0,
          },
          {
            id: "rights-2",
            prompt: "A collector contacts you about a debt you don't know. What's the best first step?",
            choices: [
              { text: "Give your bank details to check", why: "Never share those with someone you can't verify." },
              { text: "Pay a little to show good faith", why: "In some states that can restart the clock on an old debt." },
              { text: "Ask for the details in writing", why: "You have 30 days after that to dispute it." },
            ],
            answer: 2,
          },
          {
            id: "rights-3",
            prompt: "A bank denies your loan. What can you ask for?",
            choices: [
              { text: "A second loan at a lower rate", why: "They don't have to offer one." },
              { text: "The reason", why: "The law says they must tell you." },
              { text: "The banker's own credit score", why: "That's private." },
            ],
            answer: 1,
          },
          {
            id: "rights-4",
            prompt: "You get court papers about a debt. You think it's a mistake. What now?",
            choices: [
              { text: "Throw them away", why: "You could lose automatically, and money could be taken from your pay." },
              { text: "Respond by the deadline and get legal help", why: "Local legal aid may be free." },
              { text: "Wait for a phone call", why: "The court won't remind you." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "when-debt-gets-too-big",
      title: "When Debt Gets Too Big",
      content: {
        minutes: 4,
        objectives: ["List the steps from a tight month to serious help", "Explain what bankruptcy does and doesn't do"],
        opening: {
          kind: "scenario",
          prompt: "You owe $9,000 on four cards, and the payments are more than you can cover. What's your first move?",
          choices: [
            { text: "Write down every debt", outcome: "It's scary for ten minutes. After that you have a plan to work with." },
            { text: "Get a new card to pay the old ones", outcome: "You add a fifth debt. A lower-rate loan can help, but only if you stop adding charges." },
            { text: "Call the company from the TV ad", outcome: "Be careful. Some charge big fees and tell you to stop paying, which hurts your credit." },
          ],
        },
        explanation: [
          "Start early, and start with a list: who you owe, how much, the rate and the minimum. Cover housing, food and getting to work first. Then call your lenders and ask for a hardship plan. Many say yes to people who call before they miss a payment.",
          "A nonprofit credit counselor can review your budget for little or no cost. They may set up a debt management plan: you make one payment, and lenders may lower your rates. Debt settlement companies are different. They often charge a lot and ask you to stop paying, and you may owe tax on debt that's forgiven.",
          "Bankruptcy is a legal process for debts you truly can't pay. In Chapter 7, a court may cancel many debts, and some of what you own may be sold. In Chapter 13, you follow a payment plan for three to five years. It gives a fresh start, but it stays on your credit report for up to 7 or 10 years. Child support, most taxes and usually student loans don't go away.",
        ],
        vocabulary: [
          { term: "Credit counselor", meaning: "A person, often at a nonprofit, who helps you make a plan for debt." },
          { term: "Debt management plan", meaning: "One monthly payment, set up by a counselor, that goes to all your lenders." },
          { term: "Debt settlement", meaning: "Paying a lender less than you owe to close a debt." },
          { term: "Bankruptcy", meaning: "A court process for people who can't repay their debts." },
        ],
        example: { title: "Nate asks for help", body: "Nate owes $11,000 on five cards at about 26%. He sees a nonprofit counselor, who sets up a plan at 8%. He pays $270 a month and closes the cards. It takes about four years. A friend with $60,000 of medical debt and no job talks to a lawyer about Chapter 7. Same problem, different size, different answer." },
        activity: {
          kind: "order",
          prompt: "Climb the ladder of help, from the first step to the last",
          first: "What do you do first?",
          next: "It wasn't enough. What next?",
          items: [
            { text: "Write down every debt and cut spending", when: "This week", why: "It's free, and every other step needs the list.", hint: "You'll need your full list before this helps." },
            { text: "Call lenders and ask for a hardship plan", when: "Before you miss a payment", why: "They have more options before you're late.", hint: "Know your numbers before you go here." },
            { text: "See a nonprofit credit counselor", when: "When you can't fix it alone", why: "They can work out one payment for all your cards.", hint: "Try a free phone call to your lenders before this." },
            { text: "Ask a lawyer about bankruptcy", when: "When you can't repay", why: "It's a real option with lasting effects, so it comes last.", hint: "This is the biggest step. Try the others first." },
          ],
          ending: "Most people never need the last step. The earlier you start, the more choices you have.",
        },
        questions: [
          {
            id: "big-debt-1",
            prompt: "You'll miss next month's card payment. When should you call the company?",
            choices: [
              { text: "Now, before you're late", why: "They have more ways to help before you miss one." },
              { text: "After three months", why: "By then you have fees and damage to your credit." },
              { text: "Never, they'll be angry", why: "They'd rather get a plan than nothing." },
            ],
            answer: 0,
          },
          {
            id: "big-debt-2",
            prompt: "A company promises to cut your debt in half for a big fee up front. What should you think?",
            choices: [
              { text: "It's the fastest way out", why: "It often makes things worse." },
              { text: "It must be legal, so it's fine", why: "Many of these companies aren't allowed to charge before they settle a debt." },
              { text: "It's a warning sign", why: "Look for a nonprofit credit counselor instead." },
            ],
            answer: 2,
          },
          {
            id: "big-debt-3",
            prompt: "Which debt usually stays, even after bankruptcy?",
            choices: [
              { text: "Credit card debt", why: "That's often canceled." },
              { text: "Child support", why: "It has to be paid." },
              { text: "Medical bills", why: "Those can often be canceled." },
            ],
            answer: 1,
          },
          {
            id: "big-debt-4",
            prompt: "What's a real cost of bankruptcy?",
            choices: [
              { text: "You go to jail", why: "It's a legal way to deal with debt, not a crime." },
              { text: "It stays on your credit report for years", why: "Up to 7 or 10, depending on the type." },
              { text: "You can never borrow again", why: "Many people rebuild their credit over time." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "the-borrowing-decision-challenge",
      title: "Challenge: Borrow, Wait or Walk Away",
      content: {
        minutes: 8,
        objectives: ["Plan a budget that pays down debt", "Use everything you learned in this unit"],
        explanation: [
          "This is the last stop in this unit. You'll help someone fit debt payments into a tight budget, then answer ten questions from across the unit.",
          "Before you borrow, ask four questions. Do I need it now? What will it cost in total? Can I make the payment in a bad month? What happens if I can't?",
          "Once you have debt, cover the essentials and every minimum payment first. Then put what you can toward the debt with the highest rate, and keep a little in savings so the next surprise doesn't go on a card.",
        ],
        vocabulary: [
          { term: "Total cost", meaning: "Everything you'll pay: the amount borrowed, plus interest and fees." },
          { term: "Debt payoff plan", meaning: "A set amount each month and an order for paying debts." },
        ],
        example: { title: "Meet Camila", body: "Camila is 22 and takes home $2,300 a month. She owes $1,000 on a credit card at 24% APR and has a car loan at 7%. She's been paying the $35 minimum on the card. At that rate it would take 43 months. At $100 a month, it takes 12." },
        activity: {
          kind: "allocate",
          prompt: "Build Camila's budget. Give all $2,300 a job.",
          income: 2300,
          categories: [
            { name: "Rent and utilities", min: 1050, why: "Her share of rent and utilities is $1,050." },
            { name: "Groceries", min: 300, why: "About $75 a week, or $300 for four weeks." },
            { name: "Car loan payment", min: 240, why: "The loan payment is $240 every month." },
            { name: "Car insurance and gas", min: 260, why: "Driving to work costs about $260." },
            { name: "Phone", min: 40, why: "Her plan is $40." },
            { name: "Credit card payment", min: 100, why: "At least $100, so the card is paid off in about a year." },
            { name: "Emergency savings", min: 50, why: "At least $50, so the next surprise doesn't go on the card." },
            { name: "Fun and everything else", min: 0, why: "Nothing is required, but a plan with some fun is easier to keep." },
          ],
        },
        questions: [
          {
            id: "u3-challenge-1",
            prompt: "Camila has $80 extra this month. Where does it save her the most?",
            choices: [
              { text: "On the car loan at 7%", why: "That helps, but the card costs more than three times as much per dollar." },
              { text: "On the credit card at 24%", why: "The highest rate costs the most, so paying it down saves the most." },
              { text: "In checking, earning nothing", why: "It would do more good against the card." },
            ],
            answer: 1,
          },
          {
            id: "u3-challenge-2",
            prompt: "Camila's card has a $2,000 limit, and she owes $1,000. What's her utilization?",
            choices: [
              { text: "50%", why: "$1,000 ÷ $2,000 = 0.50. Paying it below 30% should help her score." },
              { text: "20%", why: "Divide the balance by the limit." },
              { text: "200%", why: "That divides the limit by the balance." },
            ],
            answer: 0,
          },
          {
            id: "u3-challenge-3",
            prompt: "About how much interest does Camila's card add this month?",
            choices: [
              { text: "$240", why: "That's a full year at 24%." },
              { text: "$2.40", why: "Check the decimal. 1% of $1,000 is $10." },
              { text: "$20", why: "24% ÷ 12 = 2%, and $1,000 × 0.02 = $20." },
            ],
            answer: 2,
          },
          {
            id: "u3-challenge-4",
            prompt: "A store offers Camila 15% off a $100 jacket if she opens a store card with a 30% APR. What should she think about?",
            choices: [
              { text: "15% is a lot, so it's always worth it", why: "She'd save $15, and could lose it to interest in a few months." },
              { text: "If she'd carry a balance and pay interest", why: "She already owes $1,000. A new application can also lower her score a little." },
              { text: "Store cards don't charge interest", why: "They often have very high rates." },
            ],
            answer: 1,
          },
          {
            id: "u3-challenge-5",
            prompt: "Which offer costs the least for a $6,000 used car, with no other fees?",
            choices: [
              { text: "12% APR for 5 years", why: "That's the highest rate and the longest time." },
              { text: "8% APR for 5 years", why: "The rate is lower, but two more years add interest." },
              { text: "8% APR for 3 years", why: "It has the lowest rate and the shortest time." },
            ],
            answer: 2,
          },
          {
            id: "bs-challenge-1",
            prompt: "Camila is $150 short this week. A payday lender charges $15 per $100 for two weeks. What would she owe?",
            choices: [
              { text: "$165", why: "It's $15 for each $100, and she needs one and a half of those." },
              { text: "$172.50", why: "$150 + $22.50. A payment plan or a credit union would likely cost less." },
              { text: "$150", why: "There's a fee." },
            ],
            answer: 1,
          },
          {
            id: "u3-challenge-8",
            prompt: "Camila wants to finish her degree with a $4,000 loan. Which question matters most?",
            choices: [
              { text: "If her classmates are borrowing", why: "Their situation isn't hers." },
              { text: "If the loan comes with a gift", why: "Free gifts can distract from the terms." },
              { text: "If the degree is likely to raise her pay enough to repay it", why: "That's the test for debt that's worth it." },
            ],
            answer: 2,
          },
          {
            id: "u3-challenge-9",
            prompt: "Next month, Camila can pay either the $35 minimum or the full balance after a tax refund. Why pay in full?",
            choices: [
              { text: "She stops paying interest and frees up $100 a month", why: "She can move that money to savings, as long as she keeps an emergency fund." },
              { text: "Her credit limit will double", why: "Paying off a card doesn't promise that." },
              { text: "The bank will refund the interest she's paid", why: "Past interest doesn't come back." },
            ],
            answer: 0,
          },
          {
            id: "bs-challenge-2",
            prompt: "A collector calls Camila about a debt she doesn't recognize. What should she ask for?",
            choices: [
              { text: "A discount", why: "First find out if it's even hers." },
              { text: "Their home address", why: "She needs details of the debt, not the person." },
              { text: "The details in writing", why: "Then she can dispute it within 30 days." },
            ],
            answer: 2,
          },
          {
            id: "u3-challenge-10",
            prompt: "Camila's hours are cut, and she can't cover everything. What's her best move?",
            choices: [
              { text: "Cover essentials and call her lenders early", why: "Many can lower or delay a payment if you ask before it's late." },
              { text: "Take a payday loan each month", why: "The fees would make the next month harder." },
              { text: "Stop opening her mail", why: "Problems grow when you can't see them." },
              { text: "Skip the rent and pay extra on the card", why: "Housing comes first." },
            ],
            answer: 0,
          },
        ],
      },
    },
  ],
  simulation: { slug: "credit-debt-simulation-4", title: "Debt Monsters" },
};
