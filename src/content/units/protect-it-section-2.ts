import type { Section } from "../schema";

export const section2: Section = {
  title: "Help, scams and hard days",
  lessons: [
    {
      slug: "if-you-couldnt-work",
      title: "If You Couldn't Work",
      content: {
        minutes: 4,
        objectives: ["Match a missed-work problem to what pays", "Read the key parts of a disability policy"],
        opening: {
          kind: "scenario",
          prompt: "You hurt your back at the gym and can't work for four months. What pays your rent?",
          choices: [
            { text: "My sick days", outcome: "They might cover a week or two. Then what?" },
            { text: "Workers' compensation", outcome: "Only if you were hurt because of your job. The gym doesn't count." },
            { text: "Disability insurance", outcome: "If you have it, it replaces part of your pay. Many people never check." },
          ],
        },
        explanation: [
          "For most people, the biggest thing they own is their ability to earn. An illness or injury that keeps you home for months is more common than most people think. Yet many insure their phone and not their paycheck.",
          "Different things cover different causes. If your job caused it, workers' compensation usually pays for care and part of your wages. If it happened anywhere else, short-term disability insurance may replace part of your pay for a few months, and long-term coverage can go on for years. Many plans pay around 60%.",
          "Coverage through a job is often cheap or free, so look for it when you're hired. Check three things: the share of pay it replaces, how long you wait before it starts, and how long it lasts. Social Security pays disability benefits too, but only for serious conditions expected to last at least a year, and approval can take months. That's why an emergency fund still matters.",
        ],
        vocabulary: [
          { term: "Disability insurance", meaning: "Insurance that replaces part of your pay when you can't work." },
          { term: "Workers' compensation", meaning: "Insurance your employer pays for that covers people hurt because of their job." },
          { term: "Waiting period", meaning: "The time between getting hurt and the first payment." },
        ],
        example: { title: "Ari's four months", body: "Ari takes home $2,600 a month and breaks a leg while hiking. Ari's job has short-term disability that pays 60% after two weeks, about $1,560 a month. Essentials cost $1,900. Savings cover the first two weeks and then $340 a month. Without coverage, Ari would have needed about $7,600." },
        activity: {
          kind: "spot",
          prompt: "Find what matters in this policy",
          title: "Short-term disability plan, from your job",
          lines: [
            { text: "Your cost", value: "$9 per paycheck", about: "It's cheap because your employer pays part of it." },
            { text: "What it pays", value: "60% of your base pay", about: "You'd need to cover the other 40%, or spend less." },
            { text: "Waiting period", value: "14 days", about: "For two weeks you'd live on sick days or savings." },
            { text: "Lasts up to", value: "26 weeks", about: "After that you'd need long-term coverage." },
            { text: "Not covered", value: "Injuries from your job", about: "Workers' compensation handles those." },
            { text: "How to sign up", value: "Within 30 days of being hired", about: "Miss it, and you may have to wait for a yearly window." },
          ],
          finds: [
            { ask: "Which line tells you how big your emergency fund must be to reach the first payment?", line: 2 },
            { ask: "You earn $1,000 a week. Which line tells you you'd get $600?", line: 1 },
            { ask: "You'll be out for a year. Which line is the problem?", line: 3 },
          ],
          ending: "For $9 a paycheck, this plan covers most of six months. You still need two weeks of savings to reach it.",
        },
        questions: [
          {
            id: "disability-1",
            prompt: "You burn your hand on the fryer at work. What should pay for your care?",
            choices: [
              { text: "Workers' compensation", why: "Your job caused it. Tell your boss right away." },
              { text: "Your car insurance", why: "No car was involved." },
              { text: "Your landlord", why: "It has nothing to do with your home." },
            ],
            answer: 0,
          },
          {
            id: "disability-2",
            prompt: "A plan pays 60% of a $700 weekly paycheck. How much is that?",
            choices: [
              { text: "$280", why: "That's the 40% you don't get." },
              { text: "$600", why: "It's 60 percent, not $600." },
              { text: "$420", why: "$700 × 0.60." },
            ],
            answer: 2,
          },
          {
            id: "disability-3",
            prompt: "Your plan has a 90-day waiting period. What do you need?",
            choices: [
              { text: "Nothing, it pays right away", why: "It starts after 90 days." },
              { text: "About three months of essentials saved", why: "That bridges the gap." },
              { text: "A second phone", why: "It won't pay the rent." },
            ],
            answer: 1,
          },
          {
            id: "disability-4",
            prompt: "Why not count only on Social Security if you're hurt?",
            choices: [
              { text: "It's only for people over 65", why: "It has a disability program for workers too." },
              { text: "It's for long, serious conditions and can take months", why: "A broken leg usually won't qualify." },
              { text: "It pays 100% of your wages", why: "It pays only part." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "help-from-public-programs",
      title: "Help From Public Programs",
      content: {
        minutes: 4,
        objectives: ["Match a need to a public program", "Tell earned benefits from need-based help"],
        opening: {
          kind: "scenario",
          prompt: "Your friend's mom lost her job, and they're short on food. Your friend says, \"We're not the kind of people who ask for help.\" What do you say?",
          choices: [
            { text: "\"I get it.\"", outcome: "It's kind to listen. They may still go without help they've paid into for years." },
            { text: "\"These programs are for exactly this.\"", outcome: "True. Nearly everyone knows someone who's used one, and workers' taxes pay for them." },
            { text: "\"Try calling 211.\"", outcome: "It's a free call in most places. Someone can tell them which programs fit." },
          ],
        },
        explanation: [
          "Some programs are ones you pay into while you work. Social Security pays people who retire, who become disabled, and families of workers who die. Medicare covers health care mostly for people 65 and older. Unemployment insurance pays part of your wages for a while if you lose your job through no fault of your own.",
          "Others are based on need. SNAP helps buy groceries. Medicaid and CHIP cover health care for people and children in families with lower incomes. There's also help with housing, heating bills, school meals and child care. Rules and amounts differ by state, and they change.",
          "To find help, call 211 or look at USA.gov/benefits. Applying is free, so walk away from anyone who charges you for it. Apply soon after something happens, because many programs don't pay for the weeks before you asked.",
        ],
        vocabulary: [
          { term: "Social Security", meaning: "A federal program that pays retired and disabled workers and families of workers who die." },
          { term: "Medicare", meaning: "Federal health coverage, mostly for people 65 and older." },
          { term: "Medicaid", meaning: "A government health program for people with low incomes." },
          { term: "Unemployment insurance", meaning: "Part of your wages, paid for a time after you lose a job through no fault of your own." },
        ],
        example: { title: "Three calls in one week", body: "Dana is laid off on a Friday. On Monday she applies for unemployment insurance, which will pay about half of what she earned. On Tuesday she applies for SNAP. On Wednesday she checks if her kids can get CHIP now that her work coverage is ending. The first payment comes three weeks later, and her savings only have to cover three weeks." },
        activity: {
          kind: "sort",
          prompt: "Which program fits?",
          buckets: ["Unemployment insurance", "SNAP or Medicaid", "Social Security or Medicare"],
          items: [
            { text: "A factory closes, and 200 workers lose their jobs", bucket: 0, why: "They lost work through no fault of their own." },
            { text: "A family with a low income needs help buying groceries", bucket: 1, why: "SNAP is for food." },
            { text: "A 67-year-old stops working after 40 years", bucket: 2, why: "She paid in through her paychecks." },
            { text: "A parent with low pay and no health plan needs a doctor", bucket: 1, why: "Medicaid may cover them, depending on the state." },
            { text: "Two children lose their father, who worked for 15 years", bucket: 2, why: "Social Security pays survivors too." },
          ],
        },
        questions: [
          {
            id: "programs-1",
            prompt: "Which program do workers pay for through the payroll taxes on their paychecks?",
            choices: [
              { text: "SNAP", why: "It's paid for by general taxes." },
              { text: "Social Security", why: "It's part of the 7.65% on your stub." },
              { text: "CHIP", why: "It isn't paid for with payroll tax." },
            ],
            answer: 1,
          },
          {
            id: "programs-2",
            prompt: "You quit your job because you were bored. Can you usually get unemployment insurance?",
            choices: [
              { text: "Usually not", why: "It's mostly for people who lost work through no fault of their own." },
              { text: "Yes, for a year", why: "Quitting without a good reason usually rules you out." },
              { text: "Yes, but only half", why: "The reason you left matters first." },
            ],
            answer: 0,
          },
          {
            id: "programs-3",
            prompt: "A website will apply for food benefits for you for $40. What should you do?",
            choices: [
              { text: "Pay it, to save time", why: "You'd pay for something that's free." },
              { text: "Ask for a discount", why: "Any price is too much." },
              { text: "Apply for free through your state", why: "Or call 211 for help." },
            ],
            answer: 2,
          },
          {
            id: "programs-4",
            prompt: "What's the main difference between Medicare and Medicaid?",
            choices: [
              { text: "Medicare is mostly by age, and Medicaid by income", why: "Some people have both." },
              { text: "Medicare is only for doctors", why: "It's for patients." },
              { text: "They're two names for one program", why: "They're separate." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "recognizing-financial-scams",
      title: "Anatomy of a Scam",
      content: {
        minutes: 5,
        objectives: ["Spot the signs most scams share", "Know what to do if you're targeted"],
        opening: {
          kind: "scenario",
          prompt: "A text from \"your boss\": \"I'm in a meeting. Buy four $100 gift cards and send me the codes. I'll pay you back.\" What do you do?",
          choices: [
            { text: "Buy them, he's the boss", outcome: "The money is gone the moment you send the codes. Your boss didn't send this." },
            { text: "Call him on the number I already have", outcome: "Ten seconds, and the scam is over." },
            { text: "Text back, \"Is this real?\"", outcome: "The scammer will say yes. Use a different way to check." },
          ],
        },
        explanation: [
          "Scams change, but the pattern doesn't. Someone contacts you out of the blue. They pretend to be a person or company you trust. There's a problem or a prize. You have to act right now, often in secret. And you have to pay in a certain way.",
          "How they want to be paid is the biggest clue. Anyone who says you must pay with gift cards, cryptocurrency, a wire transfer or a payment app is almost surely a scammer. No government agency or real company demands gift cards.",
          "Teens are often targeted with fake jobs, online shopping, game trades and fake checks. With a fake check, you deposit it and send part of the money on. Days later the check bounces, and you owe the bank all of it. If you're targeted, stop, don't reply, and check using a number you look up yourself. Tell someone you trust and report it at ReportFraud.ftc.gov. Being scammed isn't your fault.",
        ],
        vocabulary: [
          { term: "Imposter scam", meaning: "Someone pretending to be a person or company you trust." },
          { term: "Fake check scam", meaning: "You deposit a bad check, send money on, and end up owing it." },
          { term: "Urgency", meaning: "Pressure to act before you can think." },
        ],
        example: { title: "The easy online job", body: "Tess gets a message: $400 a week to \"process payments\" from home, with no interview. They send her a $1,900 check and tell her to keep $400 and send $1,500 to a supplier. Her bank shows the money the next day, but her uncle warns her that checks can bounce later. She doesn't send anything. Five days later, the check bounces." },
        activity: {
          kind: "sort",
          prompt: "Warning sign or normal?",
          buckets: ["Warning sign", "Normal"],
          items: [
            { text: "\"Pay your fine with gift cards within one hour.\"", bucket: 0, why: "No real agency takes gift cards." },
            { text: "Your bank's app asks you to confirm a purchase you just made", bucket: 1, why: "You started it, and it's in the official app." },
            { text: "\"Don't tell your parents about this offer.\"", bucket: 0, why: "Scammers want you alone with the decision." },
            { text: "A store emails a receipt after you buy something there", bucket: 1, why: "It matches something you did." },
          ],
        },
        questions: [
          {
            id: "scams-1",
            prompt: "A caller says your Social Security number is \"suspended\" and you must pay in cryptocurrency. What is it?",
            choices: [
              { text: "A real call from the government", why: "Numbers don't get suspended, and agencies don't demand crypto." },
              { text: "An imposter scam", why: "Hang up. Don't call the number they give you." },
              { text: "A bank error", why: "It has nothing to do with your bank." },
            ],
            answer: 1,
          },
          {
            id: "scams-2",
            prompt: "You're sent a $2,000 check and told to send $1,600 of it to someone else. What will probably happen?",
            choices: [
              { text: "You'll keep $400", why: "The whole check is likely fake." },
              { text: "The sender will be charged", why: "They're usually impossible to find." },
              { text: "You'll owe the bank", why: "Money showing in your account doesn't mean the check was good." },
            ],
            answer: 2,
          },
          {
            id: "scams-3",
            prompt: "Your \"cousin\" messages from a new account, asking for $200 fast. What should you do first?",
            choices: [
              { text: "Call your cousin on the number you already have", why: "Check using a contact you trust, not the one in the message." },
              { text: "Send $50, just in case", why: "That's still money lost to a scammer." },
              { text: "Ask the account to prove who it is", why: "They may have details from social media." },
            ],
            answer: 0,
          },
          {
            id: "scams-4",
            prompt: "You sent money to a scammer. What's the best next step?",
            choices: [
              { text: "Keep it secret, because it feels embarrassing", why: "It happens to many people, and speed matters." },
              { text: "Send more to get it back", why: "\"Recovery\" offers are often a second scam." },
              { text: "Contact your bank right away", why: "They may be able to stop it. Then report it at ReportFraud.ftc.gov." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "identity-theft-and-credit-fraud",
      title: "Someone Is Using Your Name",
      content: {
        minutes: 6,
        objectives: ["Lock down your information", "Act fast if someone steals your identity"],
        opening: {
          kind: "scenario",
          prompt: "You're turned down for your first card. The bank says you have a $1,400 unpaid phone account. You've never had one. What now?",
          choices: [
            { text: "Pay it so it goes away", outcome: "You'd be paying a thief's bill, and it could look like you agree it's yours." },
            { text: "Go to IdentityTheft.gov", outcome: "It gives you a report and a step-by-step plan for free." },
            { text: "Try another bank", outcome: "They'll see the same account. It has to be fixed first." },
          ],
        },
        explanation: [
          "Identity theft is when someone uses your information to open accounts, borrow or get benefits in your name. Teens are targets, because nobody usually checks their credit for years. Thieves use fake texts and emails, data leaks, stolen mail and even people you know.",
          "Build layers. Use a long, different password for each important account, and let a password manager remember them. Turn on two-step sign-in, especially for email, because it can reset your other passwords. Never give anyone a one-time code, even if they say they're your bank.",
          "A credit freeze blocks new lenders from seeing your report, so it's hard to open accounts in your name. It's free at each of the three bureaus, and you can lift it anytime. If something happens, call the company involved, freeze your credit, and go to IdentityTheft.gov for a plan.",
        ],
        vocabulary: [
          { term: "Identity theft", meaning: "Using someone else's personal information to commit fraud." },
          { term: "Credit freeze", meaning: "A free block that stops new lenders from seeing your credit report." },
          { term: "Phishing", meaning: "Fake messages that trick you into giving information." },
          { term: "One-time code", meaning: "A short code sent to you to prove it's you." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Safe to share or keep private?",
          buckets: ["Usually fine to share", "Keep private"],
          items: [
            { text: "A one-time code from your bank", bucket: 1, why: "Nobody honest will ask you to read it to them." },
            { text: "Your payment app username, with a friend who owes you $10", bucket: 0, why: "They need it to pay you. Your password and PIN stay private." },
            { text: "A photo of your new debit card", bucket: 1, why: "The numbers are all a thief needs." },
            { text: "Your Social Security number, on a form at a sports shop", bucket: 1, why: "Ask why they need it. They probably don't." },
          ],
        },
        example: { title: "Jordan's $1,400 phone bill", body: "Jordan is 18 and applies for a first card. The bank says no, because of an unpaid $1,400 phone account opened when Jordan was 15. Jordan reports it at IdentityTheft.gov, freezes credit at all three bureaus, and sends the report to the phone company. The account is removed, but it takes weeks." },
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
          {
            id: "protect-info-1",
            prompt: "Why should your email have the strongest protection?",
            choices: [
              { text: "Email is where you get coupons", why: "That isn't the risk." },
              { text: "It can reset your other passwords", why: "Someone inside your email can get into almost everything else." },
              { text: "Email accounts hold your cash", why: "They don't, but they can lead to the accounts that do." },
            ],
            answer: 1,
          },
          {
            id: "protect-info-2",
            prompt: "Someone who says they're from your bank asks for the code you just got. What should you do?",
            choices: [
              { text: "Read it out slowly, so that they get it right", why: "They'd be able to get into your account." },
              { text: "Give them only half", why: "Any part can help them. Hang up." },
              { text: "Hang up and call your bank yourself", why: "Banks don't ask you to read them those codes." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "who-decides-if-you-cant",
      title: "Who Decides If You Can't?",
      content: {
        minutes: 4,
        objectives: ["Know which papers to sign at 18", "Name who gets your accounts"],
        opening: {
          kind: "scenario",
          prompt: "You're 19, away at school, and in the hospital, unconscious. Your mom calls. The nurse says she can't share anything. Why?",
          choices: [
            { text: "The nurse is being rude", outcome: "The nurse is following privacy law. At 18, your health information is yours." },
            { text: "I'm an adult now", outcome: "Right. Parents don't automatically get a say after you turn 18." },
            { text: "Nobody signed a form", outcome: "That's the fix. One signed page could have let her in." },
          ],
        },
        explanation: [
          "When you turn 18, your parents lose the automatic right to your medical, school and bank information. Three papers can fix that. A health care proxy names someone to make medical choices if you can't. A HIPAA release lets doctors talk to the people you name. A power of attorney lets someone handle your money.",
          "Then think about what you own. Many accounts let you name a beneficiary, the person who gets the money if you die. It usually beats what a will says, so keep it up to date. It takes two minutes in most banking apps.",
          "A will says who gets everything else, and who'd raise your children. Without one, state law decides. Rules for signing differ by state, and many states post free forms. Pick people you trust completely, because a power of attorney can be misused.",
        ],
        vocabulary: [
          { term: "Beneficiary", meaning: "The person you name to get an account or insurance money when you die." },
          { term: "Will", meaning: "A legal paper that says who gets your things after you die." },
          { term: "Power of attorney", meaning: "A legal paper that lets someone act for you with money or legal matters." },
          { term: "Health care proxy", meaning: "A legal paper that names who makes medical choices if you can't." },
        ],
        example: { title: "The ex on the account", body: "Luis named his girlfriend as beneficiary on a $6,000 savings account when he was 20. They broke up. At 26 he wrote a will leaving everything to his sister. When he died, the bank paid the $6,000 to his ex, because her name was still on the account. The will didn't change it." },
        activity: {
          kind: "sort",
          prompt: "Which one do you need?",
          buckets: ["Health care proxy", "Power of attorney", "Beneficiary or will"],
          items: [
            { text: "You're in a coma, and a doctor asks if they should operate", bucket: 0, why: "Your proxy knows what you'd want and can answer." },
            { text: "You're overseas for six months, and someone must sign for your car sale", bucket: 1, why: "It lets a person you trust sign for you." },
            { text: "You want your brother to get your savings account if you die", bucket: 2, why: "Name him as the beneficiary at the bank." },
            { text: "You have a baby, and want to choose who'd raise her", bucket: 2, why: "Parents name a guardian in a will." },
            { text: "You can't speak after a crash, and your rent is due", bucket: 1, why: "Someone with power of attorney can pay it from your account, if yours still works when you can't decide. Ask for a \"durable\" one." },
          ],
        },
        questions: [
          {
            id: "decide-1",
            prompt: "Noor turns 18. Who can see her medical records without her permission?",
            choices: [
              { text: "Both parents", why: "Not automatically, once she's an adult." },
              { text: "Her school", why: "It has no right to them." },
              { text: "Usually only the people who treat her or handle her bills", why: "She can sign a form to add someone." },
            ],
            answer: 2,
          },
          {
            id: "decide-2",
            prompt: "Your will says your sister gets everything. Your bank account names your cousin. Who usually gets the account?",
            choices: [
              { text: "Your sister", why: "The name on the account usually wins." },
              { text: "Your cousin", why: "So check your beneficiaries when life changes." },
              { text: "The bank", why: "It pays the person you named." },
            ],
            answer: 1,
          },
          {
            id: "decide-3",
            prompt: "What's the risk in giving someone power of attorney?",
            choices: [
              { text: "They could misuse your money", why: "Choose someone you trust completely." },
              { text: "You lose your right to vote", why: "It has nothing to do with voting." },
              { text: "You must pay them a salary", why: "You don't have to." },
            ],
            answer: 0,
          },
          {
            id: "decide-4",
            prompt: "Who decides what happens to your things if you have no will?",
            choices: [
              { text: "Your closest friend", why: "Friends usually get nothing without a will." },
              { text: "State law", why: "It sets an order, usually starting with family." },
              { text: "Whoever gets there first", why: "That's not how it works." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u6c3-7",
      prompt: "Which way of paying is a sure sign of a scam when someone demands it?",
      choices: [
        { text: "A credit card", why: "It gives you the right to dispute a charge." },
        { text: "Gift cards", why: "No real company or agency demands them." },
        { text: "A check to your landlord", why: "That's a common way to pay rent." },
      ],
      answer: 1,
    },
    {
      id: "u6c3-8",
      prompt: "A message says your account will be closed in 10 minutes unless you tap a link. What's the safest move?",
      choices: [
        { text: "Tap it quickly", why: "Hurrying you is the trick." },
        { text: "Reply and ask if it's real", why: "A scammer will say yes." },
        { text: "Open the company's app or site yourself", why: "If there's a real problem, you'll see it there." },
      ],
      answer: 2,
    },
    {
      id: "u6c3-10",
      prompt: "You deposit a check, and the money shows up the next day. What does that prove?",
      choices: [
        { text: "The check is good", why: "Banks can make money available before a check fully clears." },
        { text: "Nothing yet", why: "Never send on money from a check you weren't expecting." },
        { text: "The sender is honest", why: "It says nothing about them." },
      ],
      answer: 1,
    },
    {
      id: "pi2-1",
      prompt: "You're home for three months after surgery that had nothing to do with work. What could replace part of your pay?",
      choices: [
        { text: "Workers' compensation", why: "That's for injuries your job caused." },
        { text: "Short-term disability insurance", why: "That's what it's for." },
        { text: "Renters insurance", why: "It covers your things and your liability." },
      ],
      answer: 1,
    },
    {
      id: "pi2-2",
      prompt: "You were laid off yesterday. When should you apply for unemployment insurance?",
      choices: [
        { text: "This week", why: "Many states don't pay for weeks before you applied." },
        { text: "When your savings run out", why: "You'd lose weeks of payments." },
        { text: "After you find a new job", why: "It would be too late." },
      ],
      answer: 0,
    },
    {
      id: "pi2-3",
      prompt: "A thief has your Social Security number. What makes it hardest to open a card in your name?",
      choices: [
        { text: "A new phone number", why: "Lenders don't need the old one." },
        { text: "Closing your savings account", why: "That doesn't block new credit." },
        { text: "A credit freeze at all three bureaus", why: "Lenders can't see your report, so they usually say no." },
      ],
      answer: 2,
    },
    {
      id: "pi2-4",
      prompt: "Someone \"from your bank\" asks you to read a code out loud. What is it for?",
      choices: [
        { text: "Checking your phone number", why: "That's the story they tell." },
        { text: "Getting into your account", why: "The code is the last lock. Never share it." },
        { text: "Sending you a refund", why: "A refund never needs your code." },
      ],
      answer: 1,
    },
    {
      id: "pi2-5",
      prompt: "You want your aunt to be able to make medical choices for you if you can't. What do you sign?",
      choices: [
        { text: "A health care proxy", why: "Some states use another name for it." },
        { text: "A lease", why: "That's for renting." },
        { text: "A W-4", why: "That's for tax withholding." },
      ],
      answer: 0,
    },
  ],
};
