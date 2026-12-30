import type { Section } from "../schema";

export const section1: Section = {
  title: "Paying for college",
  lessons: [
    {
      slug: "planning-for-life-after-high-school",
      title: "Planning for Life After High School",
      content: {
        minutes: 4,
        objectives: ["Name several paths after graduation", "Compare paths by cost, time and pay"],
        explanation: [
          "There's no single right path after high school. You could go to a four-year college, a community college, or a trade or technical school. You could join an apprenticeship, start a job, serve in the military, or take a planned year to work and save.",
          "For each one, ask the same questions. What does it cost, including pay you give up while studying? How long does it take? What do people usually earn afterward, and how many jobs are there near you? The Bureau of Labor Statistics has free information on pay and job growth for hundreds of careers.",
          "Paths can also be combined. Many students start at a community college and transfer. Some work first and have an employer help pay for school later. You can change your mind, so choose a next step rather than your whole life.",
        ],
        vocabulary: [
          { term: "Apprenticeship", meaning: "A paid job where you train for a skilled trade." },
          { term: "Community college", meaning: "A lower-cost local college that offers two-year degrees and certificates." },
          { term: "Trade school", meaning: "A school that trains you for a specific job, such as welding or dental assisting." },
        ],
        example: {
          title: "Two friends, two starts",
          body: "Isa starts at a community college for $4,500 a year, lives at home and plans to transfer. Cole begins a four-year electrician apprenticeship that pays $19 an hour while he learns. Isa will finish with a bachelor's degree, and Cole with a license and four years of pay. Each picked the path that fit their goals.",
        },
        activity: {
          kind: "sort",
          prompt: "Paid to train, or pay to train?",
          buckets: ["Usually paid to train", "Usually pay to train"],
          items: [
            { text: "An electrician apprenticeship", bucket: 0, why: "Apprentices earn a wage while they learn." },
            { text: "A four-year college", bucket: 1, why: "You pay tuition, though aid can cover part or all of it." },
            { text: "Joining the military", bucket: 0, why: "You earn pay, and there are education benefits. It's also a serious commitment of several years." },
            { text: "A nine-month welding program at a trade school", bucket: 1, why: "Most charge tuition. Aid may be available." },
          ],
        },
        questions: [
          {
            id: "after-hs-1",
            prompt: "What's one advantage of an apprenticeship?",
            choices: [
              { text: "You earn money while you learn", why: "You start building skills and savings at the same time." },
              { text: "It takes no work", why: "Apprentices work and take classes." },
              { text: "It leads to any job you want", why: "It trains you for one trade." },
            ],
            answer: 0,
          },
          {
            id: "after-hs-2",
            prompt: "Which cost of college is easy to forget?",
            choices: [
              { text: "Tuition", why: "It's on the front page of the bill." },
              { text: "The application", why: "It's a small cost by comparison." },
              { text: "The pay you give up while studying", why: "That's an opportunity cost, and it can be large." },
            ],
            answer: 2,
          },
          {
            id: "after-hs-3",
            prompt: "Where can you find reliable pay and job growth information?",
            choices: [
              { text: "A video by someone selling a course", why: "They have a reason to make it sound good." },
              { text: "The Bureau of Labor Statistics", why: "It's a free government source that covers hundreds of careers." },
              { text: "A guess from a friend", why: "Look up real numbers." },
            ],
            answer: 1,
          },
          {
            id: "after-hs-4",
            prompt: "Someone isn't sure what to study. What's a sensible low-cost start?",
            choices: [
              { text: "Borrowing the most they can for a far-away school", why: "That's costly if they change their mind." },
              { text: "Doing nothing until they're certain", why: "Trying things is how many people find out." },
              { text: "Taking classes at a community college", why: "They can explore, and credits may transfer. Check before enrolling." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "understanding-college-costs",
      title: "Understanding College Costs",
      content: {
        minutes: 4,
        objectives: ["List the parts of the cost of attendance", "Work out net price"],
        explanation: [
          "The price of college is more than tuition. The cost of attendance also includes fees, housing, food, books, transportation and personal costs. At many public colleges, housing and food cost more than tuition does.",
          "The full price is called the sticker price. What matters is the net price: the full cost minus grants and scholarships, which you don't pay back. A college with a higher sticker price can end up costing you less, if it offers more aid.",
          "Every college that gives federal aid has a net price calculator on its website. Living at home, starting at a community college, or going to a public college in your own state can cut the cost a lot. Multiply by the number of years too, and finish on time if you can.",
        ],
        vocabulary: [
          { term: "Cost of attendance", meaning: "The full yearly cost, including housing, food and books." },
          { term: "Sticker price", meaning: "The full price before any aid." },
          { term: "Net price", meaning: "What's left after grants and scholarships." },
        ],
        example: {
          title: "The surprise winner",
          body: "College A costs $26,000 a year and offers Tariq $5,000 in grants. College B costs $48,000 and offers $31,000. A's net price is $21,000, and B's is $17,000. The \"expensive\" college would cost him $4,000 a year less. He wouldn't have known if he hadn't applied to both.",
        },
        activity: {
          kind: "sort",
          prompt: "What does it do to your net price?",
          buckets: ["Lowers it", "Raises it", "Doesn't change it"],
          items: [
            { text: "A $3,000 scholarship", bucket: 0, why: "You don't pay it back, so it comes off the price." },
            { text: "A new $600 student fee", bucket: 1, why: "Fees are part of the cost." },
            { text: "Taking out a $5,000 loan", bucket: 2, why: "A loan changes when you pay, not how much. With interest, you pay more." },
            { text: "Living at home instead of in a dorm", bucket: 0, why: "Housing is one of the biggest costs." },
          ],
        },
        simulator: "college-cost",
        questions: [
          {
            id: "college-costs-1",
            prompt: "A college costs $30,000 a year. You're offered $8,000 in grants and a $5,000 loan. What's the net price?",
            choices: [
              { text: "$17,000", why: "The loan has to be repaid, so it doesn't lower the price." },
              { text: "$22,000", why: "$30,000 − $8,000 = $22,000." },
              { text: "$35,000", why: "Subtract grants, and leave the loan out." },
            ],
            answer: 1,
          },
          {
            id: "college-costs-2",
            prompt: "Which of these is part of the cost of attendance?",
            choices: [
              { text: "Housing and food", why: "They can cost more than tuition." },
              { text: "Your phone upgrade", why: "Schools estimate basic personal costs, not extras like this." },
              { text: "Your future salary", why: "That comes after college." },
            ],
            answer: 0,
          },
          {
            id: "college-costs-3",
            prompt: "Why not rule out a college because of its sticker price?",
            choices: [
              { text: "Sticker prices are always fake", why: "Some students do pay the full price." },
              { text: "The most expensive schools are the best", why: "Price doesn't tell you quality." },
              { text: "Aid may bring it below a cheaper school", why: "Use the net price calculator before you decide." },
            ],
            answer: 2,
          },
          {
            id: "college-costs-4",
            prompt: "College costs $15,000 a year, and it takes five years instead of four. How much more is that?",
            choices: [
              { text: "Nothing, if you already have a loan", why: "You'd need another year of money." },
              { text: "About $15,000, plus lost pay", why: "Finishing on time is one of the best ways to save." },
              { text: "$3,000", why: "It's a whole extra year." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "scholarships-and-grants",
      title: "Scholarships and Grants",
      content: {
        minutes: 4,
        objectives: ["Tell scholarships and grants apart from loans", "Plan a smart, safe scholarship search"],
        explanation: [
          "Scholarships and grants are sometimes called gift aid, because you don't pay them back. Scholarships are often based on things like grades, talent, community work or background. Grants are usually based on financial need. The largest federal one is the Pell Grant, worth up to $7,395 for the 2026–27 school year.",
          "Start close to home. Ask your counselor, your employer, local groups and the colleges themselves. Local awards may be small, but fewer people apply. Keep a list of deadlines, and reuse your essays by adjusting them each time.",
          "You should never pay to apply or to \"claim\" a scholarship. Watch for anyone who guarantees you'll win or wants your bank details. Read the rules on real ones too. Some must be renewed each year with a certain grade average, and a few grants turn into loans if you don't meet the terms.",
        ],
        vocabulary: [
          { term: "Gift aid", meaning: "Money for school that you don't pay back." },
          { term: "Pell Grant", meaning: "A federal grant for students with financial need." },
          { term: "Merit aid", meaning: "Money based on grades, talent or achievement." },
        ],
        example: {
          title: "Twelve hours, $2,500",
          body: "Valeria skips the giant national contests and applies to eight local scholarships. Reusing two essays, she spends about 12 hours in all. She wins two, for $1,000 and $1,500. That's more than $200 for each hour of work, tax-free, because she uses it for tuition.",
        },
        activity: {
          kind: "sort",
          prompt: "Real opportunity or warning sign?",
          buckets: ["Looks real", "Warning sign"],
          items: [
            { text: "A town club offers $500 to local seniors who write an essay", bucket: 0, why: "It asks for work, not money." },
            { text: "\"You've won! Pay a $75 processing fee to claim it.\"", bucket: 1, why: "Real scholarships don't charge you." },
            { text: "\"Guaranteed scholarship or your money back\"", bucket: 1, why: "Nobody can guarantee you'll win." },
            { text: "A college lists awards for high grades on its own website", bucket: 0, why: "Colleges are one of the biggest sources of scholarships." },
          ],
        },
        questions: [
          {
            id: "scholarships-1",
            prompt: "What makes a grant different from a loan?",
            choices: [
              { text: "A grant is always larger", why: "Sizes vary." },
              { text: "A grant has a lower interest rate", why: "It has no interest at all." },
              { text: "You don't pay a grant back", why: "That's true as long as you meet its rules." },
            ],
            answer: 2,
          },
          {
            id: "scholarships-2",
            prompt: "You're told to pay $50 to apply for a scholarship. What should you do?",
            choices: [
              { text: "Skip it", why: "Real scholarships don't charge you to apply." },
              { text: "Pay, since it could win you $5,000", why: "Fees like this are a common trick." },
              { text: "Ask if you can pay with a gift card", why: "A request for gift cards is an even bigger warning sign." },
            ],
            answer: 0,
          },
          {
            id: "scholarships-3",
            prompt: "Why can small local scholarships be worth your time?",
            choices: [
              { text: "They're the only ones colleges accept", why: "Colleges accept many kinds." },
              { text: "Fewer people apply, so your chances are better", why: "Several small ones add up." },
              { text: "They never have rules", why: "Read the rules every time." },
            ],
            answer: 1,
          },
          {
            id: "scholarships-4",
            prompt: "Your $4,000 yearly scholarship requires a 3.0 average, and yours is 2.7. What could happen?",
            choices: [
              { text: "The amount doubles to help you", why: "It doesn't work that way." },
              { text: "You have to repay every scholarship you've ever had", why: "Usually you'd lose the future money." },
              { text: "You could lose it for next year", why: "Ask early if there's a way to appeal or a chance to raise your grades." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "student-financial-aid-basics",
      title: "Student Financial Aid Basics",
      content: {
        minutes: 5,
        objectives: ["Explain what the FAFSA does", "Read an aid offer"],
        explanation: [
          "The FAFSA is the free form that opens the door to federal grants, work-study and loans. Many states and colleges use it too. It asks about you and your family's income. You fill it out at StudentAid.gov for each year you're in school, and some aid runs out, so apply early.",
          "Colleges use it to work out your aid and send you an offer. An offer may mix three kinds of money: gift aid you keep, work-study you earn at a part-time job, and loans you repay. Letters don't always make the difference clear, so sort them yourself.",
          "Many families skip the FAFSA because they think they earn too much. That can be a costly mistake, since some aid and all federal student loans need it. If your family's situation changes, such as a lost job, ask the college to review your offer. And you don't have to accept every loan you're offered.",
        ],
        vocabulary: [
          { term: "FAFSA", meaning: "The Free Application for Federal Student Aid." },
          { term: "Work-study", meaning: "A part-time job, often on campus, that's part of an aid offer." },
          { term: "Aid offer", meaning: "A letter showing the grants, jobs and loans a college is offering." },
        ],
        example: {
          title: "Sorting out the offer",
          body: "Dylan's letter says, \"Your aid package: $19,500!\" He sorts it. There's $9,000 in grants, $2,500 of work-study that he'd have to earn, and $8,000 in loans. Only $9,000 is really free. The college costs $25,000, so his net price is $16,000, not $5,500.",
        },
        activity: {
          kind: "sort",
          prompt: "What kind of aid is it?",
          buckets: ["Gift aid", "Work-study", "Loan"],
          items: [
            { text: "A Pell Grant", bucket: 0, why: "You don't pay it back." },
            { text: "A campus library job for up to $2,000 a year", bucket: 1, why: "You earn it by working." },
            { text: "$3,500 in a federal subsidized loan", bucket: 2, why: "It has to be repaid." },
            { text: "A college scholarship for good grades", bucket: 0, why: "It's free money, as long as you meet its rules." },
          ],
        },
        questions: [
          {
            id: "fin-aid-1",
            prompt: "How much does it cost to file the FAFSA?",
            choices: [
              { text: "Nothing", why: "Use the official site, StudentAid.gov. Never pay someone for the form." },
              { text: "$25", why: "A site that charges isn't the official one." },
              { text: "1% of your aid", why: "It's free." },
            ],
            answer: 0,
          },
          {
            id: "fin-aid-2",
            prompt: "An offer includes $6,000 in grants, $2,000 in work-study and $5,500 in loans. How much is gift aid?",
            choices: [
              { text: "$13,500", why: "That counts money you must earn or repay." },
              { text: "$6,000", why: "Only the grants are free." },
              { text: "$8,000", why: "Work-study has to be earned." },
            ],
            answer: 1,
          },
          {
            id: "fin-aid-3",
            prompt: "Your family thinks it earns too much for aid. Why file the FAFSA anyway?",
            choices: [
              { text: "It raises your grades", why: "It has nothing to do with grades." },
              { text: "You could be fined if you don't", why: "There's no fine." },
              { text: "Some aid and all federal student loans need it", why: "Many schools use it for their own awards too." },
            ],
            answer: 2,
          },
          {
            id: "fin-aid-4",
            prompt: "A parent loses a job after you've sent the FAFSA. What should you do?",
            choices: [
              { text: "Nothing, since the form can't be changed", why: "Colleges can take new information into account." },
              { text: "Ask the aid office to review your offer", why: "They can adjust aid when a family's situation changes." },
              { text: "Drop out right away", why: "Talk to the aid office first." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "understanding-student-loan-costs",
      title: "Understanding Student Loan Costs",
      content: {
        minutes: 5,
        objectives: ["Estimate what a student loan will really cost", "Judge if a loan fits a likely salary"],
        explanation: [
          "Unit 3 explained the types of student loans. Now look at the cost. If you borrow $27,000 at 6.5% and repay it over 10 years, you'd pay about $307 a month and $36,800 in all. That's $9,800 in interest.",
          "With unsubsidized loans, interest builds while you're in school. A $5,000 loan at 6.5% adds about $325 a year. If you don't pay it as you go, it can be added to what you owe, and then you pay interest on it. Paying even $25 a month in school helps.",
          "A common guide is to keep your total borrowing below what you expect to earn in your first year of work. Borrow only what you need, use federal loans before private ones, and look up typical pay for the job first. If payments are ever too much, contact your loan servicer before you miss one.",
        ],
        vocabulary: [
          { term: "Loan servicer", meaning: "The company that handles your loan bills and questions." },
          { term: "Capitalized interest", meaning: "Unpaid interest that's added to the amount you owe." },
          { term: "Default", meaning: "Failing to repay a loan for a long time, which brings serious consequences." },
        ],
        example: {
          title: "Same degree, two debts",
          body: "Nia and Paige both become teachers and start at $46,000. Nia lived at home for two years and owes $20,000. At 6% over 10 years, she pays about $222 a month. Paige owes $60,000, or about $666 a month. After taxes, that's more than a fifth of Paige's pay.",
        },
        activity: {
          kind: "scenario",
          prompt: "You need $6,000 more for next year. What do you do?",
          choices: [
            { text: "Take a federal loan for the full $6,000", outcome: "At 6.5% over ten years, it's about $68 a month after college, and about $8,200 in all. You keep your study time." },
            { text: "Work 10 hours a week and borrow $2,000", outcome: "You'd earn about $4,000 in the school year and owe far less later. You'd need to protect your study time." },
            { text: "Switch to a college that costs $6,000 less", outcome: "You'd borrow nothing extra. Check that your credits transfer and that it has your program." },
          ],
        },
        simulator: "college-cost",
        questions: [
          {
            id: "loan-costs-1",
            prompt: "You borrow $20,000 and repay $26,600. How much interest did you pay?",
            choices: [
              { text: "$20,000", why: "That's what you borrowed." },
              { text: "$6,600", why: "$26,600 − $20,000 = $6,600." },
              { text: "$46,600", why: "Subtract. Don't add." },
            ],
            answer: 1,
          },
          {
            id: "loan-costs-2",
            prompt: "You expect to start at about $40,000 a year. Which total debt fits the common guide?",
            choices: [
              { text: "$25,000", why: "It's below a year of expected pay." },
              { text: "$70,000", why: "That's far more than a year of pay." },
              { text: "$95,000", why: "Payments would be very hard to manage." },
            ],
            answer: 0,
          },
          {
            id: "loan-costs-3",
            prompt: "Why pay interest on an unsubsidized loan while you're still in school?",
            choices: [
              { text: "It's required for all loans", why: "It's usually optional." },
              { text: "It erases the loan", why: "It only covers the interest." },
              { text: "It keeps your balance from growing", why: "Then you don't pay interest on interest later." },
            ],
            answer: 2,
          },
          {
            id: "loan-costs-4",
            prompt: "You've lost your job and your loan payment is due. What should you do first?",
            choices: [
              { text: "Stop opening emails about it", why: "Ignoring it can lead to default." },
              { text: "Contact your loan servicer", why: "Federal loans have options, such as payments based on income." },
              { text: "Pay it with a credit card cash advance", why: "That swaps one debt for a more expensive one." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u6c1-1",
      prompt: "Which path usually pays you while you train?",
      choices: [
        { text: "A four-year college", why: "You usually pay tuition." },
        { text: "An apprenticeship", why: "You earn a wage while you learn a trade." },
        { text: "A trade school program", why: "Most charge tuition." },
      ],
      answer: 1,
    },
    {
      id: "u6c1-2",
      prompt: "A college costs $24,000, and you get $9,000 in grants. What's the net price?",
      choices: [
        { text: "$15,000", why: "$24,000 − $9,000 = $15,000." },
        { text: "$33,000", why: "Subtract the grants." },
        { text: "$24,000", why: "That's the sticker price." },
      ],
      answer: 0,
    },
    {
      id: "u6c1-3",
      prompt: "Which of these should not be counted as lowering the price of college?",
      choices: [
        { text: "A scholarship", why: "You don't pay it back." },
        { text: "A Pell Grant", why: "It's gift aid." },
        { text: "A loan", why: "You'll repay it with interest." },
      ],
      answer: 2,
    },
    {
      id: "u6c1-4",
      prompt: "What does the FAFSA help you apply for?",
      choices: [
        { text: "Only sports scholarships", why: "Those come from schools and teams." },
        { text: "Federal grants, work-study and loans", why: "Many states and colleges use it too." },
        { text: "A credit card", why: "It has nothing to do with cards." },
      ],
      answer: 1,
    },
    {
      id: "u6c1-5",
      prompt: "\"Pay $99 today to unlock your guaranteed scholarship.\" What is it?",
      choices: [
        { text: "A normal fee", why: "Real scholarships don't charge." },
        { text: "A federal grant", why: "Those are free to apply for." },
        { text: "A scam", why: "Nobody can guarantee you'll win, and you shouldn't pay to claim one." },
      ],
      answer: 2,
    },
    {
      id: "u6c1-6",
      prompt: "An aid offer lists $5,000 in grants, $3,000 in work-study and $7,000 in loans. How much will you have to repay?",
      choices: [
        { text: "$7,000", why: "Only the loans, plus interest." },
        { text: "$15,000", why: "Grants and work-study aren't repaid." },
        { text: "$10,000", why: "You earn work-study by working, so it isn't repaid." },
      ],
      answer: 0,
    },
    {
      id: "u6c1-7",
      prompt: "You repay $307 a month for 120 months. About how much is that in total?",
      choices: [
        { text: "$3,070", why: "That's ten payments." },
        { text: "$36,840", why: "$307 × 120 = $36,840." },
        { text: "$27,000", why: "That's what was borrowed, without interest." },
      ],
      answer: 1,
    },
    {
      id: "u6c1-8",
      prompt: "Which guide helps you decide how much to borrow for college?",
      choices: [
        { text: "Borrow the most you're offered", why: "You can accept less." },
        { text: "Borrow what your friends do", why: "Their plans aren't yours." },
        { text: "Stay under your expected first-year pay", why: "Then payments are more likely to fit." },
      ],
      answer: 2,
    },
    {
      id: "u6c1-9",
      prompt: "What's the opportunity cost of studying full time for two years?",
      choices: [
        { text: "The price of books", why: "That's a direct cost." },
        { text: "The pay you could have earned", why: "It's what you give up to study." },
        { text: "Nothing, if tuition is free", why: "You'd still be giving up the pay." },
      ],
      answer: 1,
    },
    {
      id: "u6c1-10",
      prompt: "Your aid offer isn't enough, and your family's income just dropped. What's the best next step?",
      choices: [
        { text: "Ask the aid office for a review", why: "Explain what changed, and send proof." },
        { text: "Take a private loan the same day", why: "Check for free money and federal loans first." },
        { text: "Change your answers to hide money", why: "Lying on the FAFSA is a crime." },
      ],
      answer: 0,
    },
  ],
};
