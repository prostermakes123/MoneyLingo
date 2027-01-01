import type { Section } from "../schema";

export const section1: Section = {
  title: "Pick a path and pay for it",
  lessons: [
    {
      slug: "choosing-between-college-and-career-paths",
      title: "College, Trade School, Work or Service",
      content: {
        minutes: 5,
        objectives: ["Name the main paths after high school", "Compare them with the same questions"],
        opening: {
          kind: "scenario",
          prompt: "Graduation is in June. An uncle offers you a job at $19 an hour. You've also been accepted to college. What do you do?",
          choices: [
            { text: "Take the job", outcome: "You earn now and learn a trade. You can still go to school later, and some employers help pay." },
            { text: "Go to college", outcome: "You may earn more later. For now you pay, and you give up those wages." },
            { text: "Work first, start college next year", outcome: "You save money and time to think. Ask the college if it will hold your place." },
          ],
        },
        explanation: [
          "There's no single right path. You could go to a four-year college, a community college or a trade school. You could start an apprenticeship, take a job, join the military, or combine a few. Many students begin at a community college and transfer.",
          "Ask the same questions about each. What does it cost, including pay you give up while you study? How long does it take? What do people usually earn, at the start and ten years later? How many jobs are near you? The Bureau of Labor Statistics has free numbers for hundreds of careers.",
          "On average, people with more education earn more. But an average hides a wide range, and some skilled trades pay more than some degrees. Then add what numbers miss: what you enjoy, what you're good at and where you want to live. You're choosing a next step, not your whole life.",
        ],
        vocabulary: [
          { term: "Apprenticeship", meaning: "A paid job where you train for a skilled trade." },
          { term: "Community college", meaning: "A lower-cost local college that offers two-year degrees and certificates." },
          { term: "Trade school", meaning: "A school that trains you for a specific job, such as welding or dental assisting." },
          { term: "Median pay", meaning: "The middle amount: half of workers earn more, and half earn less." },
        ],
        warmUp: {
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
        example: { title: "Nursing or HVAC?", body: "Eli compares two made-up offers. A nursing degree would cost him $36,000 over four years and lead to about $70,000 a year. An HVAC program costs $8,000, takes one year and leads to about $48,000. By age 22 he'd be ahead with HVAC. By his thirties, nursing would likely pull ahead. He shadows someone in each job for a day before deciding." },
        activity: {
          kind: "sort",
          prompt: "Does it belong in the numbers or in personal fit?",
          buckets: ["Numbers", "Personal fit"],
          items: [
            { text: "Typical starting pay", bucket: 0, why: "You can look it up and compare it." },
            { text: "Whether you like working outdoors", bucket: 1, why: "It matters, but it isn't a dollar amount." },
            { text: "How much you'd have to borrow", bucket: 0, why: "Loan payments come out of your future pay." },
            { text: "If the work matches your strengths", bucket: 1, why: "You're more likely to stick with work that suits you." },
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
            id: "career-path-3",
            prompt: "\"College graduates earn more on average.\" What does that mean for one person?",
            choices: [
              { text: "It's likely, but not certain", why: "It depends on the field, the job and the person." },
              { text: "Every graduate earns more than everyone else", why: "Many skilled workers out-earn some graduates." },
              { text: "College is the only good choice", why: "Trades and other paths can pay well." },
            ],
            answer: 0,
          },
          {
            id: "career-path-4",
            prompt: "What's a cheap way to test a career before you pay for training?",
            choices: [
              { text: "Borrow money and hope", why: "You could spend a lot to learn that you dislike it." },
              { text: "Shadow someone who does the job", why: "One day can tell you a lot, and it's free." },
              { text: "Pick the one with the best TV show", why: "Real workdays are different." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "understanding-college-costs",
      title: "The Price After Aid",
      content: {
        minutes: 4,
        objectives: ["List the parts of the cost of attendance", "Work out net price"],
        opening: {
          kind: "scenario",
          prompt: "College A costs $26,000 a year. College B costs $48,000. You can only visit one this weekend. Which?",
          choices: [
            { text: "A, because it's cheaper", outcome: "Maybe. You don't know yet what either one would charge you after aid." },
            { text: "B, because it must be better", outcome: "A high price doesn't prove quality. It does sometimes come with more aid." },
            { text: "Check both price calculators first", outcome: "Ten minutes online could show that the \"expensive\" one costs you less." },
          ],
        },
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
        example: { title: "The surprise winner", body: "College A costs $26,000 a year and offers Tariq $5,000 in grants. College B costs $48,000 and offers $31,000. A's net price is $21,000, and B's is $17,000. The \"expensive\" college would cost him $4,000 a year less. He wouldn't have known if he hadn't applied to both." },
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
        simulator: "college-cost",
      },
    },
    {
      slug: "scholarships-and-grants",
      title: "Money You Don't Pay Back",
      content: {
        minutes: 4,
        objectives: ["Tell scholarships and grants apart from loans", "Plan a smart, safe scholarship search"],
        opening: {
          kind: "scenario",
          prompt: "You have one free Saturday for scholarships. Where does it go?",
          choices: [
            { text: "One national contest for $20,000", outcome: "It's a big prize, and thousands of people are trying for it." },
            { text: "Four local ones, $500 each", outcome: "They're small, but only a few dozen people may apply. Good odds add up." },
            { text: "A site that finds them for $79", outcome: "Keep your $79. Searching is free, and you should never pay to apply." },
          ],
        },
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
        example: { title: "Twelve hours, $2,500", body: "Valeria skips the giant national contests and applies to eight local scholarships. Reusing two essays, she spends about 12 hours in all. She wins two, for $1,000 and $1,500. That's more than $200 for each hour of work, tax-free, because she uses it for tuition." },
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
      title: "Fill Out the FAFSA",
      content: {
        minutes: 5,
        objectives: ["Explain what the FAFSA does", "Read an aid offer"],
        opening: {
          kind: "scenario",
          prompt: "Your mom says, \"We make too much for financial aid. Skip the form.\" What do you do?",
          choices: [
            { text: "Skip it", outcome: "You may miss a scholarship that needs it, and all federal student loans." },
            { text: "Fill it out anyway", outcome: "It's free, and it's the only way to find out for sure." },
            { text: "Ask the college", outcome: "Good idea. Most will tell you to file, because their own aid may use it." },
          ],
        },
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
        example: { title: "Sorting out the offer", body: "Dylan's letter says, \"Your aid package: $19,500!\" He sorts it. There's $9,000 in grants, $2,500 of work-study that he'd have to earn, and $8,000 in loans. Only $9,000 is really free. The college costs $25,000, so his net price is $16,000, not $5,500." },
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
      title: "Student Loans Before You Sign",
      content: {
        minutes: 6,
        objectives: ["Tell federal loans from private ones", "Work out what a loan costs before you sign"],
        opening: {
          kind: "scenario",
          prompt: "Your aid letter says you can borrow $5,500. You figure you need $3,000. What do you accept?",
          choices: [
            { text: "All $5,500", outcome: "The extra $2,500 feels like income, but you'll pay it back with interest." },
            { text: "$3,000", outcome: "You can say yes to part of a loan. Less borrowed means smaller payments for years." },
            { text: "None", outcome: "If work or savings can cover it, great. If not, a federal loan is usually better than a card." },
          ],
        },
        explanation: [
          "A student loan has to be repaid, even if you don't finish or can't find a job in your field. Look at grants, scholarships and savings first. Then look at federal loans, which have fixed rates, usually need no cosigner, and offer payments based on income. Private loans depend on credit and usually offer less help.",
          "With a subsidized loan, the government covers the interest while you're in school at least half-time. With an unsubsidized loan, it starts right away. A $5,000 loan at 6.5% adds about $325 a year, and unpaid interest can be added to what you owe.",
          "Borrow $27,000 at 6.5% over 10 years, and you'd pay about $307 a month and $36,800 in all. A common guide is to keep your total borrowing below your expected first-year pay. Loan limits and repayment plans changed in July 2026, so check StudentAid.gov. If a payment is ever too much, contact your loan servicer before you miss it.",
        ],
        vocabulary: [
          { term: "Subsidized loan", meaning: "A federal loan that doesn't build interest while you're in school." },
          { term: "Unsubsidized loan", meaning: "A federal loan that builds interest from the start." },
          { term: "Loan servicer", meaning: "The company that handles your loan bills and questions." },
          { term: "Default", meaning: "Failing to pay what's owed." },
        ],
        warmUp: {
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
        example: { title: "Same degree, two debts", body: "Nia and Paige both become teachers and start at $46,000. Nia lived at home for two years and owes $20,000. At 6% over 10 years, she pays about $222 a month. Paige owes $60,000, or about $666 a month. After taxes, that's more than a fifth of Paige's pay." },
        activity: {
          kind: "scenario",
          prompt: "You need $6,000 more for next year. What do you do?",
          choices: [
            { text: "Take a federal loan for the full $6,000", outcome: "At 6.5% over ten years, it's about $68 a month after college, and about $8,200 in all. You keep your study time." },
            { text: "Work 10 hours a week and borrow $2,000", outcome: "You'd earn about $4,000 in the school year and owe far less later. You'd need to protect your study time." },
            { text: "Switch to a college that costs $6,000 less", outcome: "You'd borrow nothing extra. Check that your credits transfer and that it has your program." },
          ],
        },
        questions: [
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
        ],
        simulator: "college-cost",
      },
    },
    {
      slug: "will-it-pay-off",
      title: "Will It Pay Off?",
      content: {
        minutes: 4,
        objectives: ["Work out how long training takes to pay for itself", "Check a school's claims"],
        opening: {
          kind: "scenario",
          prompt: "An ad says: \"Our graduates earn up to $95,000!\" The program costs $14,000. What do you want to know first?",
          choices: [
            { text: "How soon it starts", outcome: "It matters less than whether it works." },
            { text: "What a typical graduate earns", outcome: "Exactly. \"Up to\" describes the luckiest one." },
            { text: "If they take payment plans", outcome: "A plan spreads the cost. It doesn't make the program worth it." },
          ],
        },
        explanation: [
          "Paying for training is an investment in yourself. A quick test: divide what it costs by how much more you'd earn each year. If a program costs $12,000 and raises your pay by $6,000 a year, it pays for itself in about two years, before taxes.",
          "Count the full cost. That includes fees, tools, interest on loans and pay you give up while you train. Then use typical pay near you, not the best story in the ad. \"Up to\" and \"as much as\" tell you about one person.",
          "Check the school as well. What share of students finish? How many find work in the field? Is it accredited, and can your credits transfer? The federal College Scorecard shows costs, graduation rates and typical pay for free. If a school won't give you straight answers, or rushes you to sign, walk away.",
        ],
        vocabulary: [
          { term: "Return on investment", meaning: "What you gain compared with what you put in." },
          { term: "Payback period", meaning: "How long it takes for something to earn back what it cost." },
          { term: "Accredited", meaning: "Checked and approved by a recognized group for meeting quality standards." },
          { term: "Completion rate", meaning: "The share of students who finish a program." },
        ],
        example: { title: "Marco counts everything", body: "A one-year program costs $9,000. Marco would have to quit a job that pays $15,000 a year. So the real cost is $24,000. Graduates near him typically earn $8,000 a year more than he makes now. $24,000 ÷ $8,000 = 3 years. An evening version takes two years but lets him keep working, so its real cost is just $9,000." },
        activity: {
          kind: "spot",
          prompt: "Read this school's ad like a detective",
          title: "BrightPath Tech Institute",
          lines: [
            { text: "Program", value: "10 months, evenings", about: "You might be able to keep your day job. That lowers the real cost." },
            { text: "Price", value: "$13,500, plus tools and fees", about: "Ask for the total in writing. \"Plus\" can be a lot." },
            { text: "What graduates earn", value: "Up to $92,000", about: "\"Up to\" is the top earner. Ask for the typical pay." },
            { text: "Students who finish", value: "41%", about: "More than half leave without finishing, and many still owe money." },
            { text: "Credits", value: "May not transfer", about: "If you switch schools, you could have to start over." },
            { text: "Offer", value: "$500 off if you enroll tonight", about: "It's there to stop you from checking the other lines." },
          ],
          finds: [
            { ask: "Which line sounds great but tells you nothing about a typical graduate?", line: 2 },
            { ask: "Which line shows that most students don't get what they paid for?", line: 3 },
            { ask: "Which line is there to rush you?", line: 5 },
          ],
          ending: "The most important number was 41%. Look up the finishing rate and typical pay for any school before you sign.",
        },
        questions: [
          {
            id: "pay-off-1",
            prompt: "Training costs $10,000 in all and raises your pay by $2,500 a year. How long until it pays for itself, before taxes?",
            choices: [
              { text: "2.5 years", why: "Divide the cost by the raise." },
              { text: "10 years", why: "You'd earn it back sooner." },
              { text: "4 years", why: "$10,000 ÷ $2,500 = 4." },
            ],
            answer: 2,
          },
          {
            id: "pay-off-2",
            prompt: "A program costs $5,000, and you'd give up $10,000 of pay to attend. What's the full cost?",
            choices: [
              { text: "$15,000", why: "Lost pay is a real cost." },
              { text: "$5,000", why: "That leaves out the pay you'd give up." },
              { text: "$10,000", why: "You'd still pay the $5,000." },
            ],
            answer: 0,
          },
          {
            id: "pay-off-3",
            prompt: "Which number should you trust most when you compare programs?",
            choices: [
              { text: "The highest salary in the ad", why: "That could be one person." },
              { text: "Typical pay for recent graduates", why: "It's closest to what you could expect." },
              { text: "The number of students enrolled", why: "A big school isn't always a good one." },
            ],
            answer: 1,
          },
          {
            id: "pay-off-4",
            prompt: "A school won't say how many students finish. What should you do?",
            choices: [
              { text: "Assume it's high", why: "If it were, they'd tell you." },
              { text: "Look it up on College Scorecard, and be careful", why: "The number may be there even if they won't say it." },
              { text: "Enroll before the price goes up", why: "That's what they want." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  simulation: { slug: "after-graduation-simulation-1", title: "Two Lives" },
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
    {
      id: "u6c2-1",
      prompt: "A $6,000 certificate raises your pay by $3,000 a year. How long until it pays for itself, before taxes?",
      choices: [
        { text: "6 months", why: "You'd have earned back about $1,500." },
        { text: "2 years", why: "$6,000 ÷ $3,000 = 2." },
        { text: "18 years", why: "Divide the cost by the raise." },
      ],
      answer: 1,
    },
  ],
};
