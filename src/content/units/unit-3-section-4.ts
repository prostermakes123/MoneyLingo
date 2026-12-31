import type { Section } from "../schema";

export const section4: Section = {
  title: "Big loans and staying safe",
  simulation: "Debt Monsters",
  lessons: [
    {
      slug: "student-loans-explained",
      title: "Student Loans Explained",
      content: {
        minutes: 5,
        objectives: ["Tell federal loans from private loans", "Explain subsidized and unsubsidized loans"],
        explanation: [
          "A student loan is borrowed money for education, and it has to be repaid even if you don't finish or can't find a job in your field. Look for money you don't repay first, such as grants and scholarships. Then compare loans.",
          "Federal loans come from the government. They have fixed rates, don't usually need a cosigner, and offer payments based on income. You apply with the FAFSA form. Private loans come from banks and other companies. Rates depend on credit, most students need a cosigner, and there's usually less help if you can't pay.",
          "Federal undergraduate loans come in two types. With a subsidized loan, the government covers the interest while you're in school at least half-time. You need to show financial need to get one. With an unsubsidized loan, interest starts building right away. Rules for repayment change, so check StudentAid.gov.",
        ],
        vocabulary: [
          { term: "FAFSA", meaning: "The free form you fill out to apply for federal student aid." },
          { term: "Subsidized loan", meaning: "A federal loan that doesn't build interest while you're in school." },
          { term: "Unsubsidized loan", meaning: "A federal loan that builds interest from the start." },
        ],
        example: {
          title: "What $20,000 really costs",
          body: "Aaliyah borrows $20,000 at 6% and repays it over 10 years. Her payment is about $222 a month, and she pays about $26,600 in all. If she stretched it to 20 years, the payment would be about $143, but the total would be about $34,400.",
        },
        activity: {
          kind: "sort",
          prompt: "Federal or private?",
          buckets: ["Federal loan", "Private loan"],
          items: [
            { text: "You apply with the FAFSA", bucket: 0, why: "That's the form for federal aid." },
            { text: "A bank checks your parent's credit and sets the rate", bucket: 1, why: "Private lenders base the rate on credit." },
            { text: "Payments can be based on your income", bucket: 0, why: "Federal loans offer an income-based plan. Private lenders usually don't." },
            { text: "You need a cosigner because you have no credit history", bucket: 1, why: "Most students need one for a private loan." },
          ],
        },
        questions: [
          {
            id: "student-loans-1",
            prompt: "Which money for college do you usually not have to pay back?",
            choices: [
              { text: "An unsubsidized loan", why: "It has to be repaid, with interest." },
              { text: "A grant", why: "Look for grants and scholarships before loans." },
              { text: "A private loan", why: "It has to be repaid, often with fewer protections." },
            ],
            answer: 1,
          },
          {
            id: "student-loans-2",
            prompt: "What's good about a subsidized loan?",
            choices: [
              { text: "It doesn't build interest while you're in school", why: "The government covers it while you're enrolled at least half-time." },
              { text: "You never have to pay it back", why: "It's still a loan." },
              { text: "You can borrow as much as you want", why: "Federal loans have yearly limits." },
            ],
            answer: 0,
          },
          {
            id: "student-loans-3",
            prompt: "You leave college after one year with $6,000 in loans. What happens?",
            choices: [
              { text: "The loan is canceled because you didn't finish", why: "You owe it either way." },
              { text: "Your school takes over the payments", why: "The loan is in your name." },
              { text: "You still have to repay it", why: "Payments usually start about six months after you leave." },
            ],
            answer: 2,
          },
          {
            id: "student-loans-4",
            prompt: "You need to borrow for college. Which should you usually look at first?",
            choices: [
              { text: "Private loans, because banks answer faster", why: "Speed doesn't make up for fewer protections." },
              { text: "Federal loans", why: "They have fixed rates and more help if you can't pay." },
              { text: "A credit card", why: "Card rates are usually far higher." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "auto-loans-explained",
      title: "Auto Loans Explained",
      content: {
        minutes: 5,
        objectives: ["Compare auto loans by total cost, not only by payment", "Explain what being upside down means"],
        explanation: [
          "An auto loan helps you buy a car and pay for it over several years. The car is collateral, which means the lender can take it back if you stop paying. That's called repossession.",
          "Sellers often ask, \"What payment do you want?\" A longer loan makes the payment smaller but costs more in total. Decide on the price of the car first, then the rate and the length. It helps to get a loan offer from a bank or credit union before you shop.",
          "Most cars lose value quickly. If you borrow nearly the full price over many years, you can owe more than the car is worth. That's called being upside down, and it's a problem if the car is wrecked or you need to sell. A down payment and a shorter loan help.",
        ],
        vocabulary: [
          { term: "Collateral", meaning: "Something the lender can take if you don't repay." },
          { term: "Down payment", meaning: "Money you pay up front, so you borrow less." },
          { term: "Upside down", meaning: "Owing more than the thing is worth." },
        ],
        example: {
          title: "The smaller payment that costs more",
          body: "Dee borrows $18,000 at 7%. Over four years she'd pay about $431 a month and $2,690 in interest. The dealer offers six years at about $307 a month. It sounds better, but the interest would be about $4,100. She buys a cheaper car and takes the four-year loan.",
        },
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
            id: "auto-loans-2",
            prompt: "What can happen if you stop making car payments?",
            choices: [
              { text: "The loan pauses until you're ready", why: "Interest and late fees keep adding up." },
              { text: "The lender can take the car", why: "The car is the collateral. You may still owe money after it's sold." },
              { text: "You keep the car and the debt goes away", why: "The debt stays." },
            ],
            answer: 1,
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
        ],
      },
    },
    {
      slug: "mortgages-explained",
      title: "Mortgages Explained",
      content: {
        minutes: 5,
        objectives: ["Explain how a mortgage works", "Name costs that come with owning a home"],
        explanation: [
          "A mortgage is a loan to buy a home, usually paid back over 15 or 30 years. The home is the collateral. If the owner stops paying, the lender can take it through foreclosure.",
          "Because the loan is so large and so long, small differences matter. A 15-year loan has a bigger payment but far less interest. A fixed-rate mortgage keeps the same rate the whole time. With an adjustable-rate mortgage, the rate can change after the first years, and the payment can go up.",
          "The payment isn't the only cost. Owners also pay property tax, homeowners insurance, repairs and sometimes association fees. There are closing costs up front too, often 2% to 5% of the loan. As owners pay down the loan, or if the home gains value, they build equity.",
        ],
        vocabulary: [
          { term: "Mortgage", meaning: "A loan used to buy a home, with the home as collateral." },
          { term: "Equity", meaning: "What the home is worth minus what you owe on it." },
          { term: "Closing costs", meaning: "Fees paid when you finish buying a home." },
        ],
        example: {
          title: "15 years or 30?",
          body: "The Parks borrow $250,000 at 6.5%. Over 30 years the payment is about $1,580 a month, and they'd pay about $319,000 in interest, which is more than the loan itself. Over 15 years it's about $2,178 a month with $142,000 in interest. They pick 30 years to keep room in their budget, and plan to pay extra when they can.",
        },
        activity: {
          kind: "sort",
          prompt: "One time or again and again?",
          buckets: ["One-time cost", "Ongoing cost"],
          items: [
            { text: "Down payment", bucket: 0, why: "You pay it once, when you buy." },
            { text: "Property tax", bucket: 1, why: "It's due every year, and it can go up." },
            { text: "Closing costs", bucket: 0, why: "These are fees for finishing the purchase." },
            { text: "Homeowners insurance", bucket: 1, why: "Lenders require it for as long as you have the loan." },
          ],
        },
        questions: [
          {
            id: "mortgages-1",
            prompt: "What's the collateral for a mortgage?",
            choices: [
              { text: "Your car", why: "A mortgage is backed by the home itself." },
              { text: "The home", why: "The lender can take it if payments stop." },
              { text: "Your future paychecks", why: "Income helps you qualify, but it isn't the collateral." },
            ],
            answer: 1,
          },
          {
            id: "mortgages-2",
            prompt: "A home is worth $260,000, and the owner owes $200,000. How much equity is that?",
            choices: [
              { text: "$60,000", why: "$260,000 − $200,000 = $60,000." },
              { text: "$460,000", why: "Subtract what's owed. Don't add it." },
              { text: "$200,000", why: "That's the debt." },
            ],
            answer: 0,
          },
          {
            id: "mortgages-3",
            prompt: "Which is true of a 15-year mortgage compared with a 30-year one at the same rate?",
            choices: [
              { text: "Lower payments and more interest", why: "It's the reverse." },
              { text: "The same payment for half as long", why: "Paying it off in half the time takes bigger payments." },
              { text: "Higher payments and less interest", why: "You pay it back faster, so interest has less time to build." },
            ],
            answer: 2,
          },
          {
            id: "mortgages-4",
            prompt: "Rent is $1,500, and a mortgage payment would be $1,500. Why might owning still cost more each month?",
            choices: [
              { text: "Mortgages charge a fee for each room", why: "There's no such fee." },
              { text: "Owners also pay taxes, insurance and repairs", why: "Those can add hundreds of dollars a month." },
              { text: "It can't, since the payments are equal", why: "The payment is only part of the cost." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "identity-theft-and-credit-fraud",
      title: "Identity Theft and Credit Fraud",
      content: {
        minutes: 4,
        objectives: ["Spot ways thieves get your information", "Know the first steps if it happens to you"],
        explanation: [
          "Identity theft is when someone uses your information, such as your Social Security number, to open accounts, borrow or get benefits in your name. Teens are targets too, because their credit usually isn't checked for years.",
          "Thieves use fake emails and texts, data leaks, stolen mail and even people you know. Protect yourself with strong, different passwords, two-step sign-in and care about who gets your Social Security number. Ask why it's needed and if there's another option.",
          "A credit freeze blocks new lenders from seeing your report, so it's hard for a thief to open accounts. It's free at each of the three bureaus, and you can lift it when you need to borrow. If something happens, call the company involved, freeze your credit, and go to IdentityTheft.gov for a step-by-step plan.",
        ],
        vocabulary: [
          { term: "Identity theft", meaning: "Using someone else's personal information to commit fraud." },
          { term: "Credit freeze", meaning: "A free block that stops new lenders from seeing your credit report." },
          { term: "Phishing", meaning: "Fake messages that trick you into giving information." },
        ],
        example: {
          title: "Jordan's $1,400 phone bill",
          body: "Jordan is 18 and applies for a first card. The bank says no, because of an unpaid $1,400 phone account opened when Jordan was 15. Jordan reports it at IdentityTheft.gov, freezes credit at all three bureaus, and sends the report to the phone company. The account is removed, but it takes weeks.",
        },
        activity: {
          kind: "sort",
          prompt: "Protects you or puts you at risk?",
          buckets: ["Protects you", "Puts you at risk"],
          items: [
            { text: "Freezing your credit at all three bureaus", bucket: 0, why: "New lenders can't see your report, so it's hard to open accounts in your name." },
            { text: "Carrying your Social Security card in your wallet", bucket: 1, why: "If the wallet's gone, so is your number. Keep it at home." },
            { text: "Using one password for everything", bucket: 1, why: "One leak would open every account." },
            { text: "Turning on two-step sign-in", bucket: 0, why: "A thief would need more than your password." },
          ],
        },
        questions: [
          {
            id: "identity-theft-1",
            prompt: "What does a credit freeze do?",
            choices: [
              { text: "It stops your credit cards from working", why: "You can keep using accounts you already have." },
              { text: "It keeps new lenders from seeing your report", why: "That makes it hard to open accounts in your name." },
              { text: "It lowers your score until you lift it", why: "A freeze doesn't affect your score." },
            ],
            answer: 1,
          },
          {
            id: "identity-theft-2",
            prompt: "You get a text: \"Your package is held. Confirm your Social Security number.\" What is it?",
            choices: [
              { text: "A phishing attempt", why: "No delivery company needs that number. Don't tap the link." },
              { text: "A normal delivery update", why: "Delivery updates don't ask for your Social Security number." },
              { text: "A free prize", why: "It's bait." },
            ],
            answer: 0,
          },
          {
            id: "identity-theft-3",
            prompt: "You discover a loan in your name that isn't yours. Where can you get a recovery plan?",
            choices: [
              { text: "A company that charges $500 to fix it", why: "The official help is free." },
              { text: "Your social media followers", why: "Don't share the details publicly." },
              { text: "IdentityTheft.gov", why: "It's the federal government's free site, with steps for your situation." },
            ],
            answer: 2,
          },
          {
            id: "identity-theft-4",
            prompt: "Why might a thief choose a teenager's identity?",
            choices: [
              { text: "Teens have bigger bank accounts", why: "Most don't." },
              { text: "Nobody may notice for years", why: "Few teens check for a credit report until they apply for something." },
              { text: "Teens can't report crimes", why: "They can, and a parent or guardian can help." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "the-borrowing-decision-challenge",
      title: "The Borrowing Decision Challenge",
      content: {
        minutes: 8,
        objectives: ["Plan a budget that pays down debt", "Use everything you learned in Unit 3"],
        explanation: [
          "This is the last stop in Unit 3. You'll help someone fit debt payments into a tight budget, then answer ten questions from across the unit.",
          "Before you borrow, ask four questions. Do I need it now? What will it cost in total? Can I make the payment in a bad month? What happens if I can't?",
          "Once you have debt, cover the essentials and every minimum payment first. Then put what you can toward the debt with the highest rate, and keep a little in savings so the next surprise doesn't go on a card.",
        ],
        vocabulary: [
          { term: "Total cost", meaning: "Everything you'll pay: the amount borrowed, plus interest and fees." },
          { term: "Debt payoff plan", meaning: "A set amount each month and an order for paying debts." },
        ],
        example: {
          title: "Meet Camila",
          body: "Camila is 22 and takes home $2,300 a month. She owes $1,000 on a credit card at 24% APR and has a car loan at 7%. She's been paying the $35 minimum on the card. At that rate it would take 43 months. At $100 a month, it takes 12.",
        },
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
            id: "u3-challenge-6",
            prompt: "Camila checks her credit report and sees a card she never opened. What comes first?",
            choices: [
              { text: "Report it as fraud and freeze her credit", why: "Then she can dispute it and follow the plan at IdentityTheft.gov." },
              { text: "Pay it off, to protect her score", why: "She doesn't owe it." },
              { text: "Open a new card to balance it out", why: "That doesn't fix the fraud." },
            ],
            answer: 0,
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
            id: "u3-challenge-10",
            prompt: "Camila's hours are cut, and she can't cover everything. What's her best move?",
            choices: [
              { text: "Skip the rent and pay extra on the card", why: "Housing comes first." },
              { text: "Take a payday loan each month", why: "The fees would make the next month harder." },
              { text: "Stop opening her mail", why: "Problems grow when you can't see them." },
              { text: "Cover essentials and call her lenders early", why: "Many can lower or delay a payment if you ask before it's late." },
            ],
            answer: 3,
          },
        ],
      },
    },
  ],
};
