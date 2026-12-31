import type { Section } from "../schema";

export const section3: Section = {
  title: "Staying on your feet",
  simulation: { slug: "money-basics-simulation-2", title: "Payday" },
  lessons: [
    {
      slug: "when-the-job-market-moves",
      title: "When the Job Market Moves",
      content: {
        minutes: 4,
        objectives: ["Explain how the economy can change your hours or job", "Name steps that help before and after a layoff"],
        opening: {
          kind: "scenario",
          prompt: "The mall where you work has been quiet for weeks. Your manager says hours may be cut next month. What do you do now?",
          choices: [
            { text: "Save more from this month's checks", outcome: "If hours drop, you have a cushion. If they don't, you still have the savings." },
            { text: "Start looking at other jobs", outcome: "It's easier to look while you're still getting paid. You don't have to take one." },
            { text: "Wait and see", outcome: "It may turn out fine. If it doesn't, you'll be looking for work at the same time as your coworkers." },
          ],
        },
        explanation: [
          "Your pay depends on more than how hard you work. In a recession, people and businesses spend less, so employers cut hours, stop hiring or lay people off. When the economy grows, they compete for workers again.",
          "Technology changes jobs too. A new tool can shrink one kind of work and create another. People who keep learning skills that many employers want usually have more choices.",
          "If you lose a job through no fault of your own, your state's unemployment insurance may replace part of your pay for a while. Each state has its own rules, and you usually need to have earned enough first. Apply right away.",
        ],
        vocabulary: [
          { term: "Recession", meaning: "A time when the economy shrinks and many people lose work." },
          { term: "Layoff", meaning: "Losing a job because the employer needs fewer workers." },
          { term: "Unemployment insurance", meaning: "A state program that pays part of your lost wages for a while, if you qualify." },
        ],
        example: {
          title: "Two warehouse workers",
          body: "A warehouse buys sorting robots and lays off 30 people. Luis had been taking a free course on fixing machines, and the warehouse hires him to look after the robots. Bea applies for unemployment insurance the same week. It covers part of her pay while she trains for a new job.",
        },
        activity: {
          kind: "order",
          prompt: "Follow a slowdown through one town.",
          first: "What starts it?",
          next: "What happens next?",
          items: [
            { text: "Shoppers worry and spend less", when: "January", why: "Spending is where many slowdowns begin.", hint: "Something has to make businesses sell less first." },
            { text: "Stores order fewer goods", when: "March", why: "They still have last month's stock on the shelves.", hint: "Stores cut orders once shoppers have slowed down." },
            { text: "The factory cuts shifts", when: "April", why: "With fewer orders, there's less to make.", hint: "The factory keeps going until its orders drop." },
            { text: "Factory workers eat out less", when: "May", why: "Smaller paychecks mean less spending around town.", hint: "Their paychecks have to shrink first." },
            { text: "The café next door cuts hours", when: "June", why: "The café did nothing wrong. It lost its customers' spare cash.", hint: "The café is fine until its customers stop coming." },
          ],
          ending: "One person's spending is another person's pay. That's how a slowdown can reach a café that never did anything wrong, and why a cushion helps.",
        },
        questions: [
          {
            id: "job-market-1",
            prompt: "Your store closes and everyone is laid off. What should you do first about unemployment insurance?",
            choices: [
              { text: "Wait until your savings are gone", why: "You don't have to run out first, and waiting can cost you weeks of payments." },
              { text: "Apply with your state right away", why: "Your state decides if you qualify and how much you get." },
              { text: "Ask your old manager to pay it to you", why: "The state runs the program, so you apply there." },
            ],
            answer: 1,
          },
          {
            id: "job-market-2",
            prompt: "Why might a restaurant cut hours when a factory across town closes?",
            choices: [
              { text: "The law makes nearby businesses cut hours too", why: "There's no such law." },
              { text: "Restaurants and factories share the same workers", why: "Usually they don't. They share customers." },
              { text: "Factory workers have less money to eat out", why: "Lost pay in one place means lost sales in another." },
            ],
            answer: 2,
          },
          {
            id: "job-market-3",
            prompt: "Which step helps most before hours are cut?",
            choices: [
              { text: "Building up savings from regular checks", why: "A cushion covers bills while you find more work." },
              { text: "Signing up for a new monthly bill", why: "That makes a smaller check harder to live on." },
              { text: "Quitting so you aren't laid off", why: "You'd lose pay sooner, and people who quit often don't qualify for unemployment insurance." },
            ],
            answer: 0,
          },
          {
            id: "job-market-4",
            prompt: "A store adds self-checkout machines. What's the most likely effect on jobs there?",
            choices: [
              { text: "Every job at the store disappears", why: "People still stock shelves, help customers and fix machines." },
              { text: "Nothing changes at all", why: "The store needs fewer people at the registers." },
              { text: "Fewer cashiers, and some different work", why: "Technology often shrinks one kind of job and adds another." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "is-this-job-real",
      title: "Is This Job Real?",
      content: {
        minutes: 4,
        objectives: ["Spot the signs of a fake job", "Know what to do if you've sent money or information"],
        opening: {
          kind: "scenario",
          prompt: "A text from a number you don't know: “You're hired! $900 a week from home, no interview. Reply YES.” What do you do?",
          choices: [
            { text: "Reply YES to find out more", outcome: "Now they know someone reads this number. Next they may ask for your bank details, or send a check to deposit." },
            { text: "Look up the company yourself", outcome: "You find its real website and call. They've never heard of the job. That's how many of these end." },
            { text: "Block it and report it", outcome: "That's safe. Reports at ReportFraud.ftc.gov help the government stop scams." },
          ],
        },
        explanation: [
          "Scammers post fake jobs on the same sites as real ones. Some want your money. Others want your Social Security number or bank login, so they can steal from you later.",
          "A real employer won't ask you to pay to get a job, or to buy your own gift cards or equipment with a check they sent. That check is fake. It can look fine for days, then it bounces, and you owe the bank whatever you spent or sent on.",
          "Check first. Search the company's name with the word “scam”, and call a number you found yourself. Share your Social Security number only after you've accepted a job you know is real. If you've already paid, contact your bank or the payment company right away.",
        ],
        vocabulary: [
          { term: "Job scam", meaning: "A fake job used to take your money or personal information." },
          { term: "Fake check scam", meaning: "Someone sends you a bad check and gets you to send real money back before it bounces." },
        ],
        example: {
          title: "The $1,950 check",
          body: "Jada is “hired” as a personal assistant without an interview. A $1,950 check arrives. She's told to keep $300 as pay and send $1,650 to an “equipment supplier”. Two weeks later the check bounces. The bank takes back the full $1,950, and the $1,650 she sent is gone.",
        },
        activity: {
          kind: "spot",
          prompt: "Find what's wrong with this offer",
          title: "Message from “Bright Path Hiring”",
          lines: [
            { text: "Position", value: "Data entry helper", about: "A normal job title. Scammers copy real ones." },
            { text: "Interview", value: "Not needed", about: "Being hired by strangers who never spoke to you is a warning sign." },
            { text: "Pay", value: "$48 an hour, 5 hours a week", about: "That's very high for simple work. Big money for little effort is a classic trick." },
            { text: "Starter kit", value: "Pay us $75 today", about: "Honest employers don't charge you to start work." },
            { text: "Your first check", value: "Deposit it, then send us half", about: "This is a fake check scam. The check bounces after your real money is gone." },
            { text: "Contact", value: "brightpath.hiring.desk@mail.example", about: "It isn't the company's own address. Find the real company's number and call." },
          ],
          finds: [
            { ask: "Which line asks you to pay to get the job?", line: 3 },
            { ask: "Which line could leave you owing your bank?", line: 4 },
            { ask: "Which line should you replace with contact details you looked up yourself?", line: 5 },
          ],
          ending: "One of these signs is enough to stop. A real employer will still be there after you check.",
        },
        questions: [
          {
            id: "real-job-1",
            prompt: "A new “boss” mails you a $2,000 check and asks you to send $1,500 to a supplier. Your bank shows the $2,000. What should you do?",
            choices: [
              { text: "Send the $1,500, since the money is there", why: "Banks can show the money before they find out a check is fake." },
              { text: "Send nothing, and tell your bank", why: "It's a scam, even if the money shows up in your balance." },
              { text: "Keep all $2,000 and stop replying", why: "When the check bounces, the bank takes it all back." },
            ],
            answer: 1,
          },
          {
            id: "real-job-2",
            prompt: "Which request is normal from a real employer?",
            choices: [
              { text: "A $40 fee to hold your spot", why: "You should never pay to get a job." },
              { text: "Gift card numbers for office supplies", why: "Gift cards are a favorite of scammers, because the money is hard to get back." },
              { text: "A W-4 after you accept the job", why: "It's a standard form for new employees." },
            ],
            answer: 2,
          },
          {
            id: "real-job-3",
            prompt: "A recruiter messages you about a store you know. How do you check that it's real?",
            choices: [
              { text: "Call the store using a number you looked up", why: "The store can tell you if the job and the recruiter are real." },
              { text: "Call the number in the message", why: "A scammer will be happy to answer it." },
              { text: "Check that the message has the store's logo", why: "Anyone can copy a logo." },
            ],
            answer: 0,
          },
          {
            id: "real-job-4",
            prompt: "You paid $75 for a “starter kit” through an app, then realize it's fake. What comes first?",
            choices: [
              { text: "Send $25 more to get a refund", why: "Asking for more money is part of the same scam." },
              { text: "Keep quiet, since it's gone", why: "You might get it back, and a report can protect someone else." },
              { text: "Report it to the payment app and ask for the money back", why: "Act fast. Then report it at ReportFraud.ftc.gov." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "the-first-paycheck-challenge",
      title: "Challenge: Your First Paycheck",
      content: {
        minutes: 8,
        objectives: ["Turn a month of pay into a working plan", "Use everything you learned in this unit"],
        explanation: [
          "This is the last stop in this unit. You'll follow a first paycheck from gross pay to a plan, then answer eight questions from across the unit.",
          "Start with gross pay, take off taxes and other deductions, and you get net pay. Only net pay goes into the plan. Cover what you have to pay and some savings before the fun.",
          "Check every line on the stub, too. Are the hours right? Is the rate right? Is each deduction something the law requires or something you signed up for?",
        ],
        vocabulary: [
          { term: "Net pay", meaning: "What you can really spend: gross pay minus deductions." },
          { term: "Required deduction", meaning: "One the law makes your employer take out, such as Social Security." },
          { term: "Voluntary deduction", meaning: "One you agreed to, such as retirement savings." },
        ],
        example: {
          title: "Meet Zuri",
          body: "Zuri is 19, lives with her parents and works 20 hours a week at $15. In a four-week month, that's 80 hours and $1,200 of gross pay. Social Security and Medicare take $91.80, and her state's income tax takes $28.20. She owed no federal income tax last year and expects to owe none this year, so she qualified to have none withheld. Her net pay is $1,080.",
        },
        activity: {
          kind: "allocate",
          prompt: "Give Zuri's $1,080 a job.",
          income: 1080,
          categories: [
            { name: "Help with rent", min: 300, why: "She agreed to pay her parents $300 a month." },
            { name: "Food", min: 160, why: "About $40 a week, or $160 for four weeks." },
            { name: "Car insurance", min: 140, why: "Her share of the family policy is $140." },
            { name: "Gas", min: 80, why: "Getting to work and class costs about $80." },
            { name: "Phone", min: 40, why: "Her plan is $40." },
            { name: "Savings", min: 150, why: "At least $150 a month. That builds a cushion for weeks when her hours are cut." },
            { name: "Fun and everything else", min: 0, why: "Nothing is required, but a plan with some fun is easier to keep." },
          ],
        },
        questions: [
          {
            id: "u5-challenge-1",
            prompt: "Zuri works 80 hours at $15. What's her gross pay?",
            choices: [
              { text: "$1,080", why: "That's her net pay." },
              { text: "$1,200", why: "80 × $15 = $1,200." },
              { text: "$95", why: "Multiply. Don't add." },
            ],
            answer: 1,
          },
          {
            id: "u5-challenge-2",
            prompt: "Why does Zuri pay Social Security and Medicare tax but no federal income tax?",
            choices: [
              { text: "Payroll tax starts with her first dollar", why: "Federal income tax skips part of what she earns. Payroll tax doesn't." },
              { text: "Her boss chose to charge her", why: "The law requires it." },
              { text: "She's too old for income tax", why: "Income tax isn't about age." },
            ],
            answer: 0,
          },
          {
            id: "u5-challenge-3",
            prompt: "Zuri starts a second job that pays $18,000 a year. What should she do about her W-4?",
            choices: [
              { text: "Nothing, since she's already exempt", why: "With more income, she'll owe tax and no longer qualify." },
              { text: "Wait until she files", why: "She could face a large bill." },
              { text: "Fill out a new one at each job", why: "Together, the two jobs pay enough that she'll owe federal income tax." },
            ],
            answer: 2,
          },
          {
            id: "get-paid-challenge-1",
            prompt: "Zuri worked 6 hours over 40 one week. At $15 an hour, what's the overtime pay for those 6 hours?",
            choices: [
              { text: "$90", why: "That's the regular rate. Overtime is at least 1.5 times as much." },
              { text: "$135", why: "$15 × 1.5 = $22.50, and $22.50 × 6 = $135." },
              { text: "$180", why: "That would be double pay." },
            ],
            answer: 1,
          },
          {
            id: "get-paid-challenge-2",
            prompt: "A gig app would bring Zuri $300 a week, with $90 of gas and repairs. Her job pays $300 for the same hours. Which leaves more, before taxes?",
            choices: [
              { text: "Her job, by $90", why: "$300 − $90 leaves $210 from the app." },
              { text: "The app, by $90", why: "Costs come off what she brings in." },
              { text: "They're the same", why: "Only her job comes without costs." },
            ],
            answer: 0,
          },
          {
            id: "get-paid-challenge-3",
            prompt: "Zuri gets an offer: $19 an hour, if she first pays $60 for a background check. What should she do?",
            choices: [
              { text: "Pay, since $60 is less than one shift", why: "Once she pays, the job and the $60 are likely to vanish." },
              { text: "Ask to pay after her first check", why: "She'd still be dealing with someone who charges for a job." },
              { text: "Don't pay, and look up the company herself", why: "An honest employer won't charge her to get hired." },
            ],
            answer: 2,
          },
          {
            id: "get-paid-challenge-4",
            prompt: "Zuri's hours may be cut from 20 to 12 a week. Which check should she plan her bills around?",
            choices: [
              { text: "Her biggest one so far", why: "A smaller check wouldn't cover the bills." },
              { text: "The smaller one she may get", why: "If the bills fit a slow month, they fit a good one too." },
              { text: "Next year's, after a raise", why: "She can't spend a raise she doesn't have." },
            ],
            answer: 1,
          },
          {
            id: "u5-challenge-10",
            prompt: "Zuri's stub shows a $35 deduction she doesn't recognize. What should she do?",
            choices: [
              { text: "Assume it's a tax", why: "It may be, but check. Mistakes happen." },
              { text: "Quit", why: "Find out what it is first." },
              { text: "Ignore it until next year", why: "$35 a month is $420 a year." },
              { text: "Ask payroll what it's for", why: "It could be a mistake, or something she can cancel." },
            ],
            answer: 3,
          },
        ],
      },
    },
  ],
};
