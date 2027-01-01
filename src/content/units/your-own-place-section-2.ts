import type { Section } from "../schema";

export const section2: Section = {
  title: "Wheels, big buys and the full picture",
  lessons: [
    {
      slug: "buying-a-car-the-full-cost",
      title: "What a Car Costs After You Buy It",
      content: {
        minutes: 5,
        objectives: ["Add up what a car really costs", "Follow safe steps for buying a used car"],
        opening: {
          kind: "scenario",
          prompt: "You can afford $250 a month for a car. You find one with a $240 payment. Do you buy it?",
          choices: [
            { text: "Yes, it fits", outcome: "It fits until you add insurance, gas and repairs. Those can double it." },
            { text: "No, I need to add everything up", outcome: "Right. The payment is only one of the bills." },
            { text: "Yes, if I drive less", outcome: "You'd save on gas. Insurance and registration cost the same either way." },
          ],
        },
        explanation: [
          "The price tag is only the start. You also pay sales tax or title fees, registration, insurance, gas, maintenance, repairs and parking. Together these can cost as much each month as the loan payment.",
          "Cars also lose value. A new one can lose around a fifth of its value in the first year. That's why a reliable car that's a few years old is often a better deal.",
          "For a used car, look up its value and reliability, get a vehicle history report, and pay a mechanic you choose to inspect it. It might cost $100 to $200, and it could save you thousands. Look for the Buyers Guide on a dealer's window. \"As is\" means that after you buy, repairs are your problem. Settle the price before you talk about monthly payments, and be ready to walk away.",
        ],
        vocabulary: [
          { term: "Depreciation", meaning: "The value something loses over time." },
          { term: "As is", meaning: "Sold with no promise to fix problems later." },
          { term: "Vehicle history report", meaning: "A record of a car's past, such as crashes and owners." },
        ],
        example: { title: "The $200 car payment", body: "Jaya thinks a car will cost her $200 a month. Then she adds it up: $200 for the loan, $160 for insurance, $110 for gas, $60 for maintenance and repairs, and $20 for registration and parking. It's $550 a month, so she looks for a cheaper car." },
        activity: {
          kind: "sort",
          prompt: "One time or ongoing?",
          buckets: ["Mostly one time", "Ongoing"],
          items: [
            { text: "Title fee", bucket: 0, why: "You pay it when the car becomes yours." },
            { text: "Insurance", bucket: 1, why: "You need it for as long as you drive." },
            { text: "An inspection before you buy", bucket: 0, why: "It's a small cost that can prevent a big one." },
            { text: "Oil changes and tires", bucket: 1, why: "Every car needs them." },
          ],
        },
        questions: [
          {
            id: "car-cost-1",
            prompt: "A car costs $180 for the loan, $150 for insurance, $100 for gas and $50 for repairs each month. What's the full monthly cost?",
            choices: [
              { text: "$180", why: "That's only the loan." },
              { text: "$330", why: "Add the gas and repairs." },
              { text: "$480", why: "$180 + $150 + $100 + $50 = $480." },
            ],
            answer: 2,
          },
          {
            id: "car-cost-2",
            prompt: "Why have your own mechanic inspect a used car?",
            choices: [
              { text: "The law says you must", why: "It's your choice, and a good one." },
              { text: "They won't hide problems", why: "The seller may not know about them, or may not tell you." },
              { text: "It makes the car new again", why: "It only tells you what shape it's in." },
            ],
            answer: 1,
          },
          {
            id: "car-cost-3",
            prompt: "A used car is sold \"as is.\" The engine fails a week later. Who pays?",
            choices: [
              { text: "Usually you do", why: "That's what \"as is\" means, though some states limit it." },
              { text: "The dealer, always", why: "They made no promise to fix it." },
              { text: "The last owner", why: "They sold it already." },
            ],
            answer: 0,
          },
          {
            id: "car-cost-4",
            prompt: "A new car costs $30,000 and loses 20% in the first year. What's it worth then?",
            choices: [
              { text: "$29,980", why: "20% isn't $20." },
              { text: "$6,000", why: "That's how much it lost." },
              { text: "$24,000", why: "$30,000 × 0.20 = $6,000, and $30,000 − $6,000 = $24,000." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "auto-loans-explained",
      title: "Car Loan or Lease?",
      content: {
        minutes: 5,
        objectives: ["Compare a car loan with a lease", "Avoid owing more than the car is worth"],
        opening: {
          kind: "scenario",
          prompt: "The dealer smiles: \"Forget the price. What monthly payment do you want?\" What do you say?",
          choices: [
            { text: "\"$250.\"", outcome: "You'll get $250. The loan may just run for seven years to make it happen." },
            { text: "\"Let's agree on the price first.\"", outcome: "Now you can compare. The length and rate come after." },
            { text: "\"I already have a loan offer.\"", outcome: "That gives you something to compare with, and the dealer may try to beat it." },
          ],
        },
        explanation: [
          "With an auto loan, you pay for a car over several years and then own it. The car is collateral, so the lender can take it back if you stop paying. That's called repossession. A longer loan makes the payment smaller but costs more in total.",
          "A lease is more like a long rental. Payments are often lower, but you give the car back at the end. You'll usually have a mileage limit, fees for extra wear, and a penalty for ending early. You build no ownership, though you skip the worry of selling it.",
          "Agree on the price first, then the rate and length. Get a loan offer from a bank or credit union before you shop. Cars lose value fast, so if you borrow nearly the full price over many years, you can owe more than the car is worth. That's being upside down. A down payment and a shorter loan help.",
        ],
        vocabulary: [
          { term: "Down payment", meaning: "Money you pay up front, so you borrow less." },
          { term: "Upside down", meaning: "Owing more than the thing is worth." },
          { term: "Lease", meaning: "A contract to use something, such as a car or a home, for a set time." },
          { term: "Repossession", meaning: "When a lender takes back something because the loan wasn't paid." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Loan or lease?",
          buckets: ["Loan", "Lease"],
          items: [
            { text: "You own the car after the last payment", bucket: 0, why: "Then you can keep driving it with no payment." },
            { text: "You pay 20 cents for each mile over 12,000 a year", bucket: 1, why: "Leases usually limit your miles." },
            { text: "You hand back the keys after three years", bucket: 1, why: "You paid to use it, not to own it." },
            { text: "You can sell the car whenever you want", bucket: 0, why: "It's yours to sell, as long as you pay off the loan." },
          ],
        },
        example: { title: "The smaller payment that costs more", body: "Dee borrows $18,000 at 7%. Over four years she'd pay about $431 a month and $2,690 in interest. The dealer offers six years at about $307 a month. It sounds better, but the interest would be about $4,100. She buys a cheaper car and takes the four-year loan." },
        activity: {
          kind: "scenario",
          prompt: "You need a $12,000 car loan at 8%. How long will you take?",
          choices: [
            { text: "3 years at about $376 a month", outcome: "You pay about $1,540 in interest and own the car soonest. You need room in your budget for the bigger payment." },
            { text: "5 years at about $243 a month", outcome: "You pay about $2,600 in interest. It's easier each month, but you might owe more than the car is worth for a while." },
            { text: "Save more first and borrow $8,000", outcome: "You wait longer for the car, but you pay less interest whatever the length. Check that you can still get to work or school until then." },
          ],
        },
        questions: [
          {
            id: "auto-loans-1",
            prompt: "Why can a lower monthly payment be a bad sign?",
            choices: [
              { text: "It may mean a longer loan that costs more", why: "Always check the total you'll pay." },
              { text: "Lenders aren't allowed to offer low payments", why: "They are, and many do." },
              { text: "It always means a better rate", why: "It can come from a longer loan at the same rate." },
            ],
            answer: 0,
          },
          {
            id: "auto-loans-3",
            prompt: "You owe $9,000 on a car worth $7,000. What are you?",
            choices: [
              { text: "Ahead by $2,000", why: "It's the other way around." },
              { text: "Paid off", why: "You still owe $9,000." },
              { text: "Upside down by $2,000", why: "Selling the car wouldn't cover the loan." },
            ],
            answer: 2,
          },
          {
            id: "auto-loans-4",
            prompt: "You have a loan offer from your credit union before you visit the dealer. How does that help?",
            choices: [
              { text: "You have to buy a car that day", why: "The offer doesn't force you to buy." },
              { text: "The dealer has to give you a free upgrade", why: "There's no such rule." },
              { text: "You can compare it with the dealer's rate", why: "You can pick whichever one costs less." },
            ],
            answer: 2,
          },
          {
            id: "auto-lease-1",
            prompt: "Bri drives 20,000 miles a year. A lease allows 12,000 and charges 20 cents for each extra mile. What would a year cost her in extra miles?",
            choices: [
              { text: "$160", why: "It's 8,000 extra miles, at 20 cents each." },
              { text: "$1,600", why: "8,000 × $0.20." },
              { text: "Nothing, if she drives carefully", why: "It's about miles, not driving style." },
            ],
            answer: 1,
          },
          {
            id: "auto-lease-2",
            prompt: "After three years, Ana finishes a lease and Leo finishes a loan. Who has a car?",
            choices: [
              { text: "Both", why: "A lease ends with giving it back, unless you pay to buy it." },
              { text: "Ana", why: "She paid to use hers." },
              { text: "Leo", why: "He owns his, and it's still worth something." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "how-much-can-you-really-afford",
      title: "How Much Can You Really Afford?",
      content: {
        minutes: 4,
        objectives: ["Use share-of-income guides", "Check a big purchase against your own budget"],
        opening: {
          kind: "scenario",
          prompt: "A lender says you qualify for a $1,900 mortgage payment. You bring home $3,800 a month. What does that tell you?",
          choices: [
            { text: "I can afford $1,900", outcome: "It tells you what they'll risk. Half your take-home pay would go to one bill." },
            { text: "It's a limit, not a suggestion", outcome: "Right. The lender doesn't know about your groceries, your trips or your sister's wedding." },
            { text: "I should ask for more", outcome: "A bigger loan means more interest, and less room when something breaks." },
          ],
        },
        explanation: [
          "Lenders look at your debt-to-income ratio: your monthly debt payments divided by your gross monthly pay. For a home loan, that includes the new house payment. Many like to see it at 36% or less, though some allow more.",
          "Guides like that and \"30% for housing\" use gross pay. You live on net pay. So test the real number. Take your monthly take-home pay, subtract food, utilities, gas, insurance and savings, and see what's left for the payment.",
          "Then try it on. If the new cost would be $300 more a month than you pay now, move $300 into savings every month for three months. If you barely notice, you can probably afford it. If you keep pulling it back out, you've learned that for free.",
        ],
        vocabulary: [
          { term: "Debt-to-income ratio", meaning: "Monthly debt payments divided by gross monthly pay." },
          { term: "Qualify", meaning: "To meet a lender's rules for a loan." },
          { term: "Net pay", meaning: "What you take home after deductions." },
        ],
        example: { title: "Two answers for one couple", body: "Tam and Ro earn $6,000 a month before taxes and take home $4,700. At 36%, a lender allows $2,160 for the house and their other debts. They have a $300 car loan, so $1,860 for the house. But child care costs them $1,100, and the lender didn't ask. Their own budget says $1,400. They shop at $1,400." },
        activity: {
          kind: "dial",
          prompt: "Find what fits on $4,000 a month",
          sliders: [
            { name: "Rent", unit: "dollars", max: 1600, step: 20, start: 0 },
            { name: "Car payment", unit: "dollars", max: 500, step: 20, start: 0 },
          ],
          lines: [
            { name: "Rent, as a share of gross pay", unit: "percent", per: [0.025, 0] },
            { name: "Rent and car, as a share of gross pay", unit: "percent", per: [0.025, 0.025] },
            { name: "Food, gas and other needs", unit: "dollars", base: 1300, per: [0, 0] },
            { name: "Left from $3,200 take-home", unit: "dollars", base: 1900, per: [-1, -1] },
          ],
          rounds: [
            {
              text: "You earn $4,000 before taxes. Set the rent to exactly 30% of that, with no car yet.",
              goals: [
                {
                  on: "Rent, as a share of gross pay",
                  min: { at: 29.99, no: "Rent is under 30%." },
                  max: { at: 30.01, no: "Rent is over 30%." },
                },
                { on: "Car payment", max: { at: 0, no: "Leave the car at $0 for now." } },
              ],
              why: "30% of $4,000 is $1,200.",
            },
            {
              text: "Keep that $1,200 rent. Add the biggest car payment that keeps rent and car at 36% or less.",
              goals: [
                {
                  on: "Rent",
                  min: { at: 1200, no: "Set rent back to $1,200." },
                  max: { at: 1200, no: "Set rent back to $1,200." },
                },
                {
                  on: "Rent and car, as a share of gross pay",
                  max: { at: 36.01, no: "That's over 36%. Try a smaller car payment." },
                },
                { on: "Car payment", min: { at: 240, no: "You're under 36%, so there's room for a bit more." } },
              ],
              why: "36% of $4,000 is $1,440. After $1,200 of rent, that leaves $240.",
            },
            {
              text: "Now use your own budget. Keep the $240 car, and pick the highest rent that leaves $500 to save.",
              goals: [
                {
                  on: "Car payment",
                  min: { at: 240, no: "Set the car back to $240." },
                  max: { at: 240, no: "Set the car back to $240." },
                },
                { on: "Left from $3,200 take-home", min: { at: 500, no: "Less than $500 is left. Lower the rent." } },
                { on: "Rent", min: { at: 1160, no: "More than $500 is left, so you could pay a little more." } },
              ],
              why: "You can afford $1,160, not $1,200. The guide got you close, and your own numbers finished the job.",
            },
          ],
          ending: "A guide or a lender gives you a starting point. Your take-home pay and your real costs give you the answer.",
        },
        questions: [
          {
            id: "afford-1",
            prompt: "You earn $5,000 a month before taxes and pay $1,500 a month toward debts, including your home. What's your debt-to-income ratio?",
            choices: [
              { text: "15%", why: "$1,500 is more than 15% of $5,000." },
              { text: "30%", why: "$1,500 ÷ $5,000." },
              { text: "70%", why: "That's the part not going to debt." },
            ],
            answer: 1,
          },
          {
            id: "afford-2",
            prompt: "Why isn't \"I qualified for it\" the same as \"I can afford it\"?",
            choices: [
              { text: "The lender doesn't see all of your costs", why: "Child care, food and your goals may not be counted." },
              { text: "Lenders always get it wrong", why: "They check carefully, but for their own risk." },
              { text: "Qualifying only lasts a day", why: "Time isn't the problem." },
            ],
            answer: 0,
          },
          {
            id: "afford-3",
            prompt: "You pay $900 in rent and want a place for $1,150. What's a free way to test it?",
            choices: [
              { text: "Sign a lease and see", why: "That's an expensive test." },
              { text: "Ask friends if it sounds okay", why: "They don't pay your bills." },
              { text: "Save $250 a month for three months", why: "You find out how it feels, and keep the $750." },
            ],
            answer: 2,
          },
          {
            id: "afford-4",
            prompt: "Take-home pay is $2,600. Needs besides housing are $1,200, and you want to save $300. What's the most you can pay for housing?",
            choices: [
              { text: "$1,100", why: "$2,600 − $1,200 − $300." },
              { text: "$1,400", why: "That leaves nothing to save." },
              { text: "$2,300", why: "You'd have no money for food." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "assets-vs-liabilities",
      title: "What You Own Minus What You Owe",
      content: {
        minutes: 5,
        objectives: ["Work out net worth", "Tell what raises it and what doesn't"],
        opening: {
          kind: "scenario",
          prompt: "Mr. Hall earns $110,000 and drives a new truck. Ms. Ortiz earns $48,000 and drives an old Honda. Who has more money?",
          choices: [
            { text: "Mr. Hall", outcome: "He makes more. But he owes $58,000, more than everything he owns." },
            { text: "Ms. Ortiz", outcome: "She has $31,000 saved and no debt. She's about $50,000 ahead of him." },
            { text: "You can't tell from that", outcome: "Right! Pay and cars don't show you what people owe." },
          ],
        },
        explanation: [
          "An asset is something you own that has value: savings, investments, a home, a car. A liability is something you owe: a card balance, a student loan, a mortgage. Assets minus liabilities is your net worth. If you have $8,000 of assets and owe $2,500, it's $5,500.",
          "It isn't the same as income. Income is water flowing into a tub, and net worth is how much is in it. It can be below zero, which is common for young adults with student loans. What matters is the direction.",
          "Some assets may grow, like savings and investments. Others usually lose value, like cars and phones, so use what something would sell for today, not what you paid. Paying down debt raises your net worth just as saving does. It measures money, not your worth as a person.",
        ],
        vocabulary: [
          { term: "Asset", meaning: "Something you own that has value." },
          { term: "Liability", meaning: "Something you owe, such as a loan or a card balance." },
          { term: "Net worth", meaning: "What you own minus what you owe." },
          { term: "Balance sheet", meaning: "A list of assets and liabilities at one point in time." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "What happens to your net worth?",
          buckets: ["Goes up", "Goes down", "Stays the same"],
          items: [
            { text: "You save $200 from your paycheck", bucket: 0, why: "You own more and owe the same." },
            { text: "You charge a $90 dinner and don't pay it off", bucket: 1, why: "You owe more, and the dinner is gone." },
            { text: "You use $500 of savings to pay off $500 of debt", bucket: 2, why: "You own $500 less and owe $500 less. But you'll save on interest." },
            { text: "Your car loses $1,000 of its value", bucket: 1, why: "What you own is worth less." },
          ],
        },
        example: { title: "Malik makes a list", body: "Malik, 20, writes down what he has: $1,400 in savings, a car he could sell for $4,000 and a $300 laptop. That's $5,700. He owes $2,800 on the car and $400 on a card, which is $3,200. His net worth is $2,500. He sees that paying off the card would be the fastest thing to fix." },
        activity: {
          kind: "sort",
          prompt: "Asset or liability?",
          buckets: ["Asset", "Liability"],
          items: [
            { text: "$700 in a savings account", bucket: 0, why: "You own it." },
            { text: "A $1,900 credit card balance", bucket: 1, why: "You owe it." },
            { text: "A bike you could sell for $150", bucket: 0, why: "It has value today, even if you paid more." },
            { text: "What you still owe on a phone plan", bucket: 1, why: "The phone is an asset, and the debt is a liability." },
          ],
        },
        questions: [
          {
            id: "net-worth-1",
            prompt: "You own $9,000 and owe $3,500. What's your net worth?",
            choices: [
              { text: "$12,500", why: "Subtract what you owe." },
              { text: "$5,500", why: "$9,000 − $3,500 = $5,500." },
              { text: "−$5,500", why: "You own more than you owe, so it's above zero." },
            ],
            answer: 1,
          },
          {
            id: "net-worth-3",
            prompt: "Who has the higher net worth?",
            choices: [
              { text: "Someone who earns $90,000 and owes more than they own", why: "Their net worth is below zero." },
              { text: "Someone who earns $60,000 and has $0 saved and no debt", why: "Theirs is about zero." },
              { text: "Someone who earns $35,000 and has $10,000 saved and no debt", why: "Theirs is at least $10,000." },
            ],
            answer: 2,
          },
          {
            id: "assets-1",
            prompt: "A home is worth $240,000, and its mortgage is $190,000. How much does it add to net worth?",
            choices: [
              { text: "$240,000", why: "Subtract the mortgage." },
              { text: "$430,000", why: "Debt is subtracted, not added." },
              { text: "$50,000", why: "$240,000 − $190,000 = $50,000." },
            ],
            answer: 2,
          },
          {
            id: "assets-3",
            prompt: "You paid $1,100 for a laptop two years ago. It would sell for $350 today. What goes on your list?",
            choices: [
              { text: "$1,100", why: "That's what it cost, not what it's worth." },
              { text: "$350", why: "Use what you could sell it for now." },
              { text: "$750", why: "That's how much value it lost." },
            ],
            answer: 1,
          },
          {
            id: "assets-4",
            prompt: "You take out a $5,000 loan to buy a car worth $5,000. What happens to your net worth that day?",
            choices: [
              { text: "It goes up by $5,000", why: "You owe $5,000 as well." },
              { text: "It goes down by $5,000", why: "You have a car worth $5,000." },
              { text: "It doesn't change", why: "The asset and the liability are equal. It will fall as the car loses value." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "consumer-rights-and-smart-shopping",
      title: "When a Purchase Goes Wrong",
      content: {
        minutes: 4,
        objectives: ["Know what you can and can't return", "Handle a problem with a purchase"],
        opening: {
          kind: "scenario",
          prompt: "The jacket you ordered arrives with a broken zipper. The store's chat says, \"All sales final.\" What do you do?",
          choices: [
            { text: "Accept it", outcome: "You're out the money. \"Final sale\" usually covers changing your mind, not a broken item." },
            { text: "Send photos and ask for a refund in writing", outcome: "It often works, and you have a record if it doesn't." },
            { text: "Dispute it with your card right away", outcome: "It can work, but the card company will ask if you tried the store first." },
          ],
        },
        explanation: [
          "Many people think every store must take returns. In most places there's no such federal rule. A store sets its own policy, though it can't sell you something defective and lie about it. Check the policy and keep the receipt.",
          "There are some special protections. Under a federal rule, you have three business days to cancel many sales of $25 or more made at your home, such as with a door-to-door seller. It doesn't cover things you buy at a store or online. Warranties are promises to fix or replace a product, and the seller has to honor what's written.",
          "If something goes wrong, go step by step. Contact the seller, explain calmly and say what you want. Put it in writing. If you paid by credit card, you can dispute a charge for something that never came. If that fails, complain to your state's attorney general or consumer protection office.",
        ],
        vocabulary: [
          { term: "Warranty", meaning: "A written promise to fix or replace a product for a set time." },
          { term: "Dispute a charge", meaning: "To ask your card company to look into a payment." },
          { term: "Free trial", meaning: "A free start that often turns into a paid plan unless you cancel." },
        ],
        example: { title: "The headphones that never came", body: "Cam orders $70 headphones with a credit card. After four weeks there's no package, and the store ignores two emails. Cam sends the card company the order, the emails and a short note. The $70 charge is removed while they look into it. With cash or a gift card, it would have been much harder." },
        activity: {
          kind: "scenario",
          prompt: "You bought $45 shoes online, and the wrong size came. The store says all sales are final. What do you do?",
          choices: [
            { text: "Reread the policy and send photos of the order and the box", outcome: "\"Final sale\" usually covers changing your mind, not the store's mistake. With proof, many stores will fix it." },
            { text: "Dispute the charge with your card company right away", outcome: "It might work, but they'll ask if you tried the store first. Give the store a chance to fix it." },
            { text: "Sell them to a friend for $30", outcome: "You lose $15 but save time. You also gave up on something the store probably owed you." },
          ],
        },
        questions: [
          {
            id: "consumer-1",
            prompt: "You buy a jacket at a store and change your mind. When can you return it?",
            choices: [
              { text: "Always, within three days", why: "The three-day federal rule doesn't cover store purchases." },
              { text: "When the store's policy allows it", why: "Check before you buy, especially on sale items." },
              { text: "Never", why: "Many stores do allow it." },
            ],
            answer: 1,
          },
          {
            id: "consumer-2",
            prompt: "A seller at your door talks you into a $300 vacuum. The next day you regret it. What can you probably do?",
            choices: [
              { text: "Cancel within three business days", why: "A federal rule covers many sales of $25 or more made at your home." },
              { text: "Nothing, because you signed", why: "The rule was made for this." },
              { text: "Keep it and stop paying", why: "Cancel properly, in writing." },
            ],
            answer: 0,
          },
          {
            id: "consumer-3",
            prompt: "You sign up for a free trial that needs your card number. What should you do?",
            choices: [
              { text: "Nothing, because it's free", why: "It may turn into a paid plan." },
              { text: "Use a friend's card number instead", why: "That makes it their problem." },
              { text: "Set a reminder to cancel", why: "Check how to cancel before you sign up." },
            ],
            answer: 2,
          },
          {
            id: "consumer-4",
            prompt: "Your order never arrives, and the seller won't answer. Which way of paying gives you the most help?",
            choices: [
              { text: "Cash", why: "There's nobody to ask for it back." },
              { text: "A gift card", why: "That's like cash." },
              { text: "A credit card", why: "You can dispute charges for things you never got." },
            ],
            answer: 2,
          },
        ],
      },
    },
  ],
  simulation: { slug: "your-own-place-simulation-2", title: "Move-In Day" },
  checkpoint: [
    {
      id: "u6c2-6",
      prompt: "You own $15,000 and owe $11,000. What's your net worth?",
      choices: [
        { text: "$26,000", why: "Subtract what you owe." },
        { text: "$4,000", why: "$15,000 − $11,000 = $4,000." },
        { text: "−$4,000", why: "You own more than you owe." },
      ],
      answer: 1,
    },
    {
      id: "u6c2-7",
      prompt: "Which of these is a liability?",
      choices: [
        { text: "A student loan", why: "It's money you owe." },
        { text: "A savings bond", why: "It's an asset." },
        { text: "A paid-off car", why: "You own it, so it's an asset." },
      ],
      answer: 0,
    },
    {
      id: "u6c2-8",
      prompt: "Why can a high earner have a low net worth?",
      choices: [
        { text: "High earners aren't allowed to save", why: "They can save like anyone else." },
        { text: "Net worth only counts income", why: "It doesn't count income at all." },
        { text: "They may spend or owe as much as they make", why: "Income only helps if you keep some of it." },
      ],
      answer: 2,
    },
    {
      id: "u6c3-4",
      prompt: "Which cost do car buyers often forget?",
      choices: [
        { text: "The price on the windshield", why: "That's hard to miss." },
        { text: "Insurance, gas and repairs", why: "Together they can match the loan payment." },
        { text: "The color", why: "That isn't a separate cost." },
      ],
      answer: 1,
    },
    {
      id: "u6c3-5",
      prompt: "What does \"as is\" mean when you buy a used car?",
      choices: [
        { text: "It has been fully repaired", why: "It makes no promise about its condition." },
        { text: "You can return it for a month", why: "You usually can't." },
        { text: "You pay for repairs after you buy it", why: "Get it inspected first." },
      ],
      answer: 2,
    },
    {
      id: "u6c3-6",
      prompt: "You bought a shirt at a store and don't like it. What decides if you can return it?",
      choices: [
        { text: "The store's policy", why: "There's usually no federal right to return something just because you changed your mind." },
        { text: "A federal three-day rule", why: "That covers certain sales away from a store." },
        { text: "The brand of the shirt", why: "The store sets the rules." },
      ],
      answer: 0,
    },
    {
      id: "yp2-1",
      prompt: "You owe $13,000 on a car worth $10,500. What does that mean?",
      choices: [
        { text: "You're upside down by $2,500", why: "Selling it wouldn't pay off the loan." },
        { text: "You have $2,500 of equity", why: "It's the other way around." },
        { text: "The loan is paid", why: "You still owe $13,000." },
      ],
      answer: 0,
    },
    {
      id: "yp2-2",
      prompt: "Gross pay is $4,500 a month. At 36%, how much can go to housing and debt payments?",
      choices: [
        { text: "$1,260", why: "That's 28%." },
        { text: "$2,880", why: "That's what's left over." },
        { text: "$1,620", why: "$4,500 × 0.36." },
      ],
      answer: 2,
    },
  ],
};
