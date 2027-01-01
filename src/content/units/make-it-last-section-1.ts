import type { Section } from "../schema";

export const section1: Section = {
  title: "What matters to you",
  lessons: [
    {
      slug: "short-term-vs-long-term-goals",
      title: "What Do You Want Money to Do?",
      content: {
        minutes: 4,
        objectives: [
          "Turn a wish into a goal with an amount and a date",
          "Match a goal's time frame to where you keep the money",
        ],
        opening: {
          kind: "scenario",
          prompt: "You can save $60 a month. What gets it?",
          choices: [
            { text: "A $180 concert in three months", outcome: "You'll be there. The bigger goals wait three months." },
            { text: "A $2,400 car in a few years", outcome: "At $60 a month it takes 40 months. Every month you start sooner helps." },
            { text: "Split it, $40 and $20", outcome: "The concert now takes until month five, so you'd miss it. Splitting works when the dates allow it." },
          ],
        },
        explanation: [
          "\"I want to save more\" is a wish. \"I'll save $300 for a used laptop by June 1\" is a goal. A goal you can plan for has an amount, a reason and a date.",
          "Then divide. $300 in six months is $50 a month. If that doesn't fit, change the date or the amount before you give up on the goal.",
          "Goals run on different clocks. Money you'll need within a year or so belongs somewhere safe and easy to reach, like savings. Money for a goal many years away has time to grow. You can work on both at once, even unevenly.",
        ],
        vocabulary: [
          { term: "Financial goal", meaning: "Something you plan to do with money, with an amount and a date." },
          { term: "Milestone", meaning: "A smaller step that shows you're on track, like reaching the halfway point." },
          { term: "Time horizon", meaning: "How long until you need the money." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Is it a clear goal, or too vague to plan for?",
          buckets: ["Clear goal", "Too vague"],
          items: [
            { text: "Save $200 for prom by April 15", bucket: 0, why: "It has an amount, a reason and a date." },
            { text: "Be better with money", bucket: 1, why: "It's a good wish, but you couldn't tell when you'd done it." },
            { text: "Pay back the $90 I owe my brother in three months", bucket: 0, why: "You can divide it: $30 a month." },
            { text: "Save up for a car someday", bucket: 1, why: "It needs an amount and a date before you can make a plan." },
          ],
        },
        example: { title: "Kofi's camera", body: "Kofi wants a $480 used camera in eight months, before a family trip. He divides: $480 ÷ 8 = $60 a month. His budget only has $40 to spare. He looks for a cheaper camera, finds one for $320, and $320 ÷ 8 = $40. Now the goal fits." },
        activity: {
          kind: "scenario",
          prompt: "You can save $100 a month. You want a $300 trip in three months and a $3,000 car in three years. What's your plan?",
          choices: [
            { text: "All $100 to the trip first, then the car", outcome: "You take the trip on time. Then you have 33 months left, so the car needs about $91 a month. It fits, if you really do switch." },
            { text: "All $100 to the car, and skip the trip", outcome: "You reach $3,000 in 30 months, half a year early. You also miss the trip, and that's your opportunity cost." },
            { text: "Split it $50 and $50", outcome: "After three months you have $150 for a $300 trip. You'd need a cheaper trip or a later date, but the car fund has a head start." },
          ],
        },
        questions: [
          {
            id: "goals-2",
            prompt: "Lucia wants $360 for a class trip in nine months. How much should she save each month?",
            choices: [
              { text: "$30", why: "That would take 12 months. She has nine." },
              { text: "$36", why: "That adds up to $324, so she'd be $36 short." },
              { text: "$40", why: "$360 ÷ 9 months = $40 a month." },
            ],
            answer: 2,
          },
          {
            id: "goals-3",
            prompt: "Your goal needs $80 a month, but your budget has $50. What's a good next step?",
            choices: [
              { text: "Drop the goal, since it doesn't fit", why: "A small change can often make it work." },
              { text: "Give it more time or lower the amount", why: "Changing the date or the target can bring it down to $50 a month." },
              { text: "Skip your phone bill to make up the other $30", why: "Missing a bill can bring late fees and new problems." },
            ],
            answer: 1,
          },
          {
            id: "goals-4",
            prompt: "Which change makes “save for a laptop” a goal you can measure?",
            choices: [
              { text: "“Save $450 for a laptop”", why: "With an amount, you always know how far you've come." },
              { text: "“Save for a laptop my friends like”", why: "It's your goal. What matters is that you can track it." },
              { text: "“Save for a really great laptop”", why: "“Really great” isn't an amount, so you can't tell how close you are." },
            ],
            answer: 0,
          },
          {
            id: "goal-length-2",
            prompt: "You need your savings in three months. Where does the money fit best?",
            choices: [
              { text: "In a savings account you can get to easily", why: "You need it soon, so safe and easy to reach matters most." },
              { text: "In something risky that might double or might drop a lot", why: "If it drops, three months may not be enough time to recover." },
              { text: "Lent to a friend who might pay it back next year", why: "You'd need it before your friend pays you back." },
            ],
            answer: 0,
          },
          {
            id: "goal-length-3",
            prompt: "Theo saves $75 a month. He puts $45 toward a $180 goal. When does he reach it?",
            choices: [
              { text: "In about two and a half months", why: "That uses the full $75. Only $45 goes to this goal." },
              { text: "In four months", why: "$180 ÷ $45 = 4 months." },
              { text: "In six months", why: "That uses the other $30. The $45 is what goes to this goal." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "needs-vs-wants",
      title: "The Gray Area Between Need and Want",
      content: {
        minutes: 5,
        objectives: ["Tell a need from a want", "Explain why the same item can be either one"],
        opening: {
          kind: "scenario",
          prompt: "Your phone still works, but the battery dies by noon. You use it for work. What do you do?",
          choices: [
            { text: "Buy the newest phone for $900", outcome: "It solves the problem, and a lot more than the problem. Most of that $900 is a want." },
            { text: "Replace the battery for $70", outcome: "You covered the need: a phone that lasts a shift." },
            { text: "Carry a $15 charger", outcome: "It's the cheapest fix. It may be annoying, but it buys you time." },
          ],
        },
        explanation: [
          "A need is something you must have to live safely and do what you're responsible for, like food, housing, basic clothing or a way to get to work.",
          "A want is something that makes life nicer but that you could go without. Wants aren't bad. They just come after needs when money is tight.",
          "Many purchases are a mix. You need shoes, but you may want the $180 pair. Ask yourself: what happens if I don't buy this? And is there a cheaper version that does the job?",
        ],
        vocabulary: [
          { term: "Need", meaning: "Something required for health, safety or your responsibilities." },
          { term: "Want", meaning: "Something you'd like but can go without." },
          { term: "Prioritize", meaning: "To decide what comes first." },
        ],
        warmUp: {
          kind: "quick-call",
          prompt: "Is it a need or a want for this person?",
          jobs: [
            { name: "Need", icon: "need", hint: "A need is about health, safety or responsibilities. What happens here without it?" },
            { name: "Want", icon: "want", hint: "A want is something you could go without. Could this person?" },
          ],
          moments: [
            { text: "Nora's doctor prescribes an inhaler.", job: 0, why: "Her health depends on it." },
            { text: "Kofi's phone works fine. A new model comes out.", job: 1, why: "The phone he has already does the job." },
            { text: "Lin takes online classes and has no computer. She finds a basic laptop.", job: 0, why: "She can't do her schoolwork without one, and a basic one is enough." },
            { text: "Ray has a laptop that runs well. He finds a faster one for games.", job: 1, why: "It's the same kind of item as Lin's, but Ray can go without it." },
            { text: "Ada takes the bus to work. Her pass runs out tomorrow.", job: 0, why: "Without it she can't get to work and earn her pay." },
            { text: "Joe lives next door to his job. He thinks about a bus pass for trips to the mall.", job: 1, why: "It's the same pass, but Joe doesn't depend on it." },
            { text: "Winter is here and Eli's only coat won't close. He finds a warm one for $45.", job: 0, why: "Staying warm is about health and safety." },
            { text: "Eli also sees a $190 designer coat. Is the extra $145 a need or a want?", job: 1, why: "The $45 coat covers the need. Everything above that pays for the brand." },
          ],
          ending: "A laptop, a bus pass and a coat were each a need in one case and a want in another. It depends on the person, so ask what happens without it.",
        },
        example: { title: "Priya's running shoes", body: "Priya joins the track team, and her old shoes have holes in them. She needs running shoes. A $55 pair does the job. The $140 pair comes in her favorite color. The first $55 covers the need, and the other $85 would be paying for a want." },
        activity: {
          kind: "cart",
          prompt: "You have $60 until payday. What goes in the cart?",
          budget: 60,
          items: [
            { name: "Movie ticket", price: 12 },
            { name: "Groceries for the week", price: 28, without: "There's nothing to eat by Wednesday." },
            { name: "Phone case", price: 10 },
            { name: "Bus pass to get to work", price: 14, without: "There's no way to get to work, so there's no next paycheck." },
            { name: "Hoodie on sale", price: 25 },
            { name: "Soap and toothpaste", price: 6, without: "You need to stay clean and healthy, and you've run out of something basic." },
            { name: "Iced coffee", price: 5 },
          ],
          ending: "Needs came to $48, which left $12 for wants. Wants aren't bad. They come after needs, and the rest can wait for another payday.",
        },
        questions: [
          {
            id: "needs-wants-1",
            prompt: "Which of these is a need?",
            choices: [
              { text: "A video streaming plan with no ads", why: "It's entertainment, and you could go without it." },
              { text: "Designer sunglasses", why: "The designer brand is a want, even if you do need sun protection." },
              { text: "Medicine a doctor prescribed", why: "Your health depends on it, so it's a need." },
            ],
            answer: 2,
          },
          {
            id: "needs-wants-2",
            prompt: "Marcus needs a winter coat. A $60 coat is warm enough, but he likes a $200 one. What's the want?",
            choices: [
              { text: "The extra $140 for the nicer coat", why: "The $60 coat covers the need. Everything above that pays for style or brand." },
              { text: "Having a coat at all", why: "Staying warm in winter is a need." },
              { text: "The whole $200", why: "Part of that money would cover the need for warmth. Only the extra is a want." },
            ],
            answer: 0,
          },
          {
            id: "needs-wants-3",
            prompt: "Why might a laptop be a need for one person and a want for another?",
            choices: [
              { text: "Laptops are always a want", why: "Not if your schoolwork or job depends on having one." },
              { text: "It depends on what each person has to use it for", why: "Someone who does online classes may need it. Someone who has a working computer may not." },
              { text: "It depends on the brand", why: "Brand affects the price, not whether you need a laptop." },
            ],
            answer: 1,
          },
          {
            id: "needs-wants-4",
            prompt: "Lena has $40 until payday. She needs $25 of groceries and wants a $30 game. What fits best?",
            choices: [
              { text: "Buy the game, then see what's left", why: "That leaves $10, which isn't enough for groceries." },
              { text: "Buy groceries now and plan for the game later", why: "The need gets covered first, and the $15 left over can go toward the game." },
              { text: "Never buy the game", why: "Wants are fine. It just doesn't fit this week." },
              { text: "Buy both", why: "Together they cost $55, and Lena has $40." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "opportunity-cost-what-are-you-giving-up",
      title: "Every Yes Is a No to Something",
      content: {
        minutes: 4,
        objectives: ["Find the opportunity cost of a choice", "Use it for time as well as money"],
        opening: {
          kind: "scenario",
          prompt: "Your friends are going to the lake on Saturday. You're scheduled for a $72 shift, and someone will cover it. What do you do?",
          choices: [
            { text: "Go to the lake", outcome: "You get the day with friends. It costs you $72 you would have earned, even though the lake is free." },
            { text: "Work", outcome: "You earn $72. What you gave up is the day at the lake." },
            { text: "Work half and join late", outcome: "You get some of each. You also give up some of each." },
          ],
        },
        explanation: [
          "Every time you choose one thing, you give up something else. Opportunity cost is the value of the next best option you didn't pick.",
          "It isn't everything you could have done. If you spend $50 on shoes, you can't also spend that same $50 on a concert and on dinner. The opportunity cost is just the one you would have chosen instead.",
          "It works for time too. An afternoon of gaming might cost an afternoon of paid work or sleep. That doesn't make gaming wrong. It means you know what you're trading.",
        ],
        vocabulary: [
          { term: "Opportunity cost", meaning: "The value of the next best option you give up." },
          { term: "Trade-off", meaning: "Giving up some of one thing to get more of another." },
          { term: "Scarcity", meaning: "Not having enough time or money for everything you want." },
        ],
        example: { title: "Finn's free ticket", body: "Finn's cousin offers a free ticket to a Friday game. Finn was going to work a shift that pays about $60. The ticket costs nothing, but going means giving up $60. Finn goes anyway, because time with the cousin is worth more than that to him. He made the trade knowing the price." },
        activity: {
          kind: "scenario",
          prompt: "You have a free Saturday afternoon and can do only one thing. Which do you pick?",
          choices: [
            { text: "Work an extra shift for about $70", outcome: "You're $70 closer to your goal. You gave up your next best choice, maybe your friend's party, and it won't happen again." },
            { text: "Go to a close friend's birthday party", outcome: "You spend no money and make a good memory. If you'd otherwise have worked, your opportunity cost was about $70." },
            { text: "Study for Monday's big test", outcome: "You feel ready on Monday. You gave up the party or the $70, whichever mattered more to you." },
          ],
        },
        questions: [
          {
            id: "opportunity-1",
            prompt: "What is opportunity cost?",
            choices: [
              { text: "The price on the tag", why: "That's what you pay. Opportunity cost is what you give up." },
              { text: "The value of the next best option you didn't choose", why: "It's the one alternative you would have picked instead." },
              { text: "Everything else you could have done with the time or money", why: "You could only have done one of those things, so only the best one counts." },
            ],
            answer: 1,
          },
          {
            id: "opportunity-2",
            prompt: "Aisha ranks her options for $40: a book set, then a pizza night, then a poster. She buys the book set. What's her opportunity cost?",
            choices: [
              { text: "The pizza night", why: "It was her second choice, so it's what she gave up." },
              { text: "The poster", why: "It was third. If she hadn't bought the books, she would have picked the pizza night." },
              { text: "The pizza night and the poster", why: "She couldn't have bought both with the same $40. Only the next best option counts." },
            ],
            answer: 0,
          },
          {
            id: "opportunity-3",
            prompt: "A free concert is on the same night as your $55 babysitting job. You go to the concert. What did it cost you?",
            choices: [
              { text: "Nothing, because it was free", why: "The ticket was free, but your evening wasn't." },
              { text: "Only the bus fare", why: "The fare is one cost. You also gave up your pay." },
              { text: "The $55 you would have earned", why: "Babysitting was what you'd have done instead, so its pay is the opportunity cost." },
            ],
            answer: 2,
          },
          {
            id: "opportunity-4",
            prompt: "How does thinking about opportunity cost help you?",
            choices: [
              { text: "It tells you the one right choice", why: "Two people can weigh the same trade-off and choose differently." },
              { text: "It shows what you're trading", why: "Once you know what you're giving up, you can decide whether it's worth it." },
              { text: "It means you should always take the money", why: "Money is only one kind of value. Rest, friends and learning count too." },
            ],
            answer: 1,
          },
        ],
      },
    },
  ],
  simulation: { slug: "money-basics-simulation-1", title: "First week on your own" },
  checkpoint: [
    {
      id: "u1c1-9",
      prompt: "Nia's glasses break and she can't see the board. A plain pair is $70 and a designer pair is $210. Which statement fits?",
      choices: [
        { text: "Glasses are a want", why: "Nia can't do her schoolwork without them, so glasses are a need." },
        { text: "The designer pair is the need", why: "A $70 pair lets her see. The designer label isn't required." },
        { text: "She needs glasses, and the extra $140 is a want", why: "The $70 pair covers the need. The rest pays for the brand." },
      ],
      answer: 2,
    },
    {
      id: "u1c1-10",
      prompt: "Money is tight this month. What should Eli pay for first?",
      choices: [
        { text: "His bus fare to work", why: "Without it he can't earn his pay, so it's a need and comes first." },
        { text: "New headphones", why: "They'd be nice, but they can wait until needs are covered." },
        { text: "A game subscription", why: "It's a want, so it comes after getting to work." },
      ],
      answer: 0,
    },
    {
      id: "u1c3-7",
      prompt: "Bianca could work for $80, go hiking or nap. She'd rank them hiking, work, nap. She goes hiking. What's the opportunity cost?",
      choices: [
        { text: "The nap", why: "The nap was her last choice. She would have worked instead." },
        { text: "The $80 she'd have earned", why: "Work was her next best option, so that's what she gave up." },
        { text: "Nothing, because hiking is free", why: "Free activities still use time she could have spent another way." },
        { text: "The $80 and the nap", why: "She couldn't do both at once. Only the next best option counts." },
      ],
      answer: 1,
    },
    {
      id: "u1-challenge-7",
      prompt: "Jordan can work an $85 extra shift or see a free show. Jordan picks the show. What's the opportunity cost?",
      choices: [
        { text: "The $85", why: "The shift was the next best option, so its pay is what Jordan gave up." },
        { text: "Nothing, because the show was free", why: "The ticket was free, but the evening could have earned $85." },
        { text: "The price of a normal ticket to the show", why: "Jordan didn't pay it or give it up." },
      ],
      answer: 0,
    },
    {
      id: "u1-challenge-9",
      prompt: "Jordan wants $300 for a trip home in five months. What does that take?",
      choices: [
        { text: "$50 a month", why: "Five months of $50 is $250, so Jordan would be $50 short." },
        { text: "$60 a month", why: "$300 ÷ 5 months = $60." },
        { text: "$100 a month", why: "That would get there in three months. Jordan has five." },
      ],
      answer: 1,
    },
    {
      id: "ml1-1",
      prompt: "Which of these is ready to plan for?",
      choices: [
        { text: "Get better at saving", why: "There's no amount or date." },
        { text: "Save $240 for a bike by August 1", why: "You can divide that by the months left." },
        { text: "Buy a house someday", why: "\"Someday\" isn't a date." },
      ],
      answer: 1,
    },
    {
      id: "ml1-2",
      prompt: "Ty needs $90 for a school fee in two months and wants $1,500 for a car in three years. He can save $75 a month. What fits?",
      choices: [
        { text: "Put it all toward the car", why: "He'd miss the fee." },
        { text: "Ignore the car until next year", why: "He'd lose time he could use." },
        { text: "$45 a month to the fee, $30 to the car", why: "$45 × 2 = $90, and the car gets started." },
      ],
      answer: 2,
    },
  ],
};
