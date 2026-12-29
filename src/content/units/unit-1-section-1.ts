import type { Section } from "../schema";

export const section1: Section = {
  title: "Money and how it moves",
  lessons: [
    {
      slug: "what-is-money",
      title: "What Is Money?",
      content: {
        minutes: 4,
        objectives: ["Name the three jobs money does", "Spot which job it's doing in real life"],
        explanation: [
          "Money is anything people widely accept as payment. It can be a coin, a bill or a number in a bank app. What makes it money is that other people will take it.",
          "Money does three jobs. It lets you pay for things. It gives everything a price, so you can compare a $12 lunch with a $30 hoodie. And it holds value, so what you earn on Friday can still be spent next month.",
          "It doesn't do the third job perfectly. When prices rise over time, which is called inflation, each dollar buys a little less.",
        ],
        vocabulary: [
          { term: "Medium of exchange", meaning: "Something people accept as payment." },
          { term: "Unit of account", meaning: "A shared way to measure and compare prices." },
          { term: "Store of value", meaning: "Something that keeps its worth so you can use it later." },
        ],
        example: {
          title: "Jada's Saturday",
          body: "Jada earns $45 babysitting. She compares two phone cases, one for $15 and one for $22, and buys the $15 one. She keeps the other $30 for a school trip in the spring. In one day, money helped her compare, pay and save.",
        },
        activity: {
          kind: "sort",
          prompt: "Which job is money doing?",
          buckets: ["Paying", "Comparing", "Saving"],
          items: [
            { text: "You tap your card to buy a sandwich", bucket: 0, why: "You're swapping money for something, so it's working as payment." },
            { text: "You check whether a $60 or $75 backpack is the better deal", bucket: 1, why: "Prices let you measure two things on the same scale." },
            { text: "You keep $100 of birthday money for next summer", bucket: 2, why: "The money is holding value until you need it." },
            { text: "You pay a friend back for a movie ticket", bucket: 0, why: "Your friend accepts money to settle what you owe, so it's payment." },
          ],
        },
        questions: [
          {
            id: "what-is-money-1",
            prompt: "What makes something money?",
            choices: [
              { text: "It's made of metal or paper by a government", why: "Most money today is just numbers in accounts, with no metal or paper at all." },
              { text: "It's rare and hard to find", why: "Plenty of rare things, like a signed poster, can't buy your lunch." },
              { text: "People widely accept it as payment", why: "Acceptance is the key. If people will take it in exchange for things, it works as money." },
            ],
            answer: 2,
          },
          {
            id: "what-is-money-2",
            prompt: "Luis sees that a concert ticket costs the same as four movie tickets. Which job is money doing?",
            choices: [
              { text: "Unit of account", why: "Prices give Luis one scale for comparing two different things." },
              { text: "Store of value", why: "That's about keeping money to use later. Luis is only comparing." },
              { text: "Medium of exchange", why: "That's about paying. Luis hasn't bought anything yet." },
            ],
            answer: 0,
          },
          {
            id: "what-is-money-3",
            prompt: "Which one shows money as a store of value?",
            choices: [
              { text: "Reading a price tag", why: "A price tag measures value, which makes money a unit of account." },
              { text: "Keeping $200 for a trip next year", why: "The money holds its worth until the trip, so it's a store of value." },
              { text: "Buying a bus ticket", why: "Buying something uses money as a medium of exchange." },
              { text: "Splitting a restaurant bill with friends", why: "Paying your share uses money as a medium of exchange." },
            ],
            answer: 1,
          },
          {
            id: "what-is-money-4",
            prompt: "A $20 bill sits in a drawer for ten years while prices rise. What happens to it?",
            choices: [
              { text: "It buys the same amount as before", why: "It's still worth $20, but the things you'd buy now cost more than $20." },
              { text: "It buys more than before", why: "That would happen if prices fell. Here they went up." },
              { text: "It buys less than before", why: "The bill still says $20, but higher prices mean it buys fewer things. That's inflation." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "why-do-we-use-money",
      title: "Why Do We Use Money?",
      content: {
        minutes: 4,
        objectives: ["Explain why trading without money is hard", "Name the qualities that make good money"],
        explanation: [
          "Without money, you'd have to barter, which means trading one thing directly for another. That only works if you each want what the other has, at the same time.",
          "Money removes that problem. You can sell your work to one person and spend the pay with someone else, whenever you like.",
          "Good money has a few things in common. It's easy to carry, lasts a long time, splits into smaller amounts, is hard to fake, and is accepted by lots of people.",
        ],
        vocabulary: [
          { term: "Barter", meaning: "Trading goods or services directly, without money." },
          { term: "Double coincidence of wants", meaning: "When two people each have exactly what the other wants." },
          { term: "Divisible", meaning: "Easy to split into smaller amounts, like a $10 bill into ten $1 bills." },
        ],
        example: {
          title: "Theo needs a haircut",
          body: "Theo fixes bikes and wants a haircut. The barber doesn't own a bike, so there's nothing to trade. But a neighbor pays Theo $25 to fix a flat tire, and Theo uses that money at the barber shop. The barber never needed a bike repair at all.",
        },
        activity: {
          kind: "scenario",
          prompt: "There's no money today. You have a dozen fresh eggs and you want a used calculator. What do you try?",
          choices: [
            { text: "Offer the eggs to the calculator's owner", outcome: "The owner is allergic to eggs. You each need to want what the other has, and that's rare." },
            { text: "Trade the eggs for bread, then offer the bread", outcome: "It works after two extra trades and an afternoon of asking around. Each step costs time." },
            { text: "Promise to bring eggs every week", outcome: "The owner has to trust you, and you both have to remember the deal. That's a kind of borrowing, and it's hard with strangers." },
          ],
        },
        questions: [
          {
            id: "why-money-1",
            prompt: "What is barter?",
            choices: [
              { text: "Trading one thing directly for another", why: "Barter swaps goods or services with no money involved." },
              { text: "Asking for a lower price", why: "That's bargaining. The words sound alike, but bargaining still uses money." },
              { text: "Paying with a card", why: "A card moves money, so it isn't barter." },
            ],
            answer: 0,
          },
          {
            id: "why-money-2",
            prompt: "Ana has oranges and wants shoes. The shoemaker doesn't like oranges. What's the problem?",
            choices: [
              { text: "Oranges aren't worth anything", why: "They're valuable to someone, just not to this shoemaker." },
              { text: "Their wants don't match", why: "Barter needs both people to want what the other has. Money gets around that." },
              { text: "Shoes can't be traded", why: "Shoes can be bartered. The shoemaker just wants something else." },
            ],
            answer: 1,
          },
          {
            id: "why-money-3",
            prompt: "Why would a cow make poor money?",
            choices: [
              { text: "Nobody would want one", why: "Cows are useful, and some societies did use cattle to pay for things. The trouble is spending one." },
              { text: "Cows have no value", why: "They have plenty of value. They're just hard to spend." },
              { text: "Cows are too common in most places", why: "How common they are isn't the main issue here." },
              { text: "You can't easily split or carry it", why: "Good money is divisible and portable. You can't get change for half a cow." },
            ],
            answer: 3,
          },
          {
            id: "why-money-4",
            prompt: "How does money help a guitar teacher who needs groceries?",
            choices: [
              { text: "She can teach anyone for pay", why: "Money separates earning from spending, so the grocer doesn't need guitar lessons." },
              { text: "The grocer has to take lessons", why: "That would be barter. Money means the grocer doesn't need to want lessons." },
              { text: "Groceries become free", why: "Money makes trading easier, but things still cost something." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "the-history-of-money",
      title: "The History of Money",
      content: {
        minutes: 5,
        objectives: ["Put the main forms of money in order", "Tell commodity money from fiat money"],
        explanation: [
          "People have used many things as money, including shells, salt, grain and metal. When the item is valuable by itself, it's called commodity money.",
          "Metal coins were being made in Lydia, in what is now Turkey, more than 2,500 years ago. Paper money came later. China's government was issuing it about 1,000 years ago, long before Europe did.",
          "For years, many countries promised to swap paper money for gold. The U.S. ended the last of that promise in 1971. Today's dollar is fiat money: it isn't backed by gold, and it works because the government stands behind it and people trust and accept it.",
        ],
        vocabulary: [
          { term: "Commodity money", meaning: "Money made of something useful or valuable by itself, like silver." },
          { term: "Fiat money", meaning: "Money a government issues that isn't backed by gold or another good." },
          { term: "Digital payment", meaning: "Moving money electronically, such as with a card or an app." },
        ],
        example: {
          title: "Four generations of paying",
          body: "Mei's great-grandmother paid with coins and bills. Her grandmother wrote checks. Her dad swipes a card. Mei taps her phone. The tools changed, but all four were spending dollars that other people agreed to accept.",
        },
        activity: {
          kind: "sort",
          prompt: "Is it commodity money or fiat money?",
          buckets: ["Commodity", "Fiat"],
          items: [
            { text: "An ancient silver coin", bucket: 0, why: "The silver is worth something even if nobody accepts the coin." },
            { text: "A $20 bill today", bucket: 1, why: "It isn't backed by gold. Its value comes from trust in the government and from people accepting it." },
            { text: "Blocks of salt used for trade", bucket: 0, why: "Salt is useful by itself, for example to keep food from spoiling." },
            { text: "A euro banknote", bucket: 1, why: "The paper is worth almost nothing. Trust and acceptance give it value." },
          ],
        },
        questions: [
          {
            id: "history-money-1",
            prompt: "Which list goes from oldest to newest?",
            choices: [
              { text: "Paper money, metal coins, cards", why: "Coins came first, by well over a thousand years." },
              { text: "Metal coins, paper money, cards", why: "Coins are more than 2,500 years old, paper money about 1,000, and payment cards arrived in the 1900s." },
              { text: "Cards, metal coins, paper money", why: "Cards are the newest of the three." },
            ],
            answer: 1,
          },
          {
            id: "history-money-2",
            prompt: "Why does a U.S. dollar have value today?",
            choices: [
              { text: "You can swap it for gold at any bank", why: "Banks don't do that. The last link between the dollar and gold ended in 1971." },
              { text: "The paper is expensive", why: "A bill costs only cents to print, whatever number is on it." },
              { text: "People trust and accept it", why: "That's how fiat money works. The government stands behind it, and people accept it." },
            ],
            answer: 2,
          },
          {
            id: "history-money-3",
            prompt: "Which of these is commodity money?",
            choices: [
              { text: "A gold coin", why: "Gold is valuable by itself, so a gold coin is commodity money." },
              { text: "A $5 bill", why: "That's fiat money. The paper itself has almost no value." },
              { text: "A bank app balance", why: "That's a digital record of fiat money." },
            ],
            answer: 0,
          },
          {
            id: "history-money-4",
            prompt: "Sam pays for lunch by tapping a phone. What happened?",
            choices: [
              { text: "The phone made new money", why: "The phone only sent instructions. The money was Sam's already, or borrowed on a card." },
              { text: "Sam bartered with the store", why: "Barter means trading goods directly. Sam paid with dollars." },
              { text: "Sam paid with commodity money", why: "The dollars on a phone are fiat money, not something valuable by itself." },
              { text: "Dollars moved electronically", why: "It's the same money in a newer form. Only the way it moves has changed." },
            ],
            answer: 3,
          },
        ],
      },
    },
    {
      slug: "how-money-moves-through-the-economy",
      title: "How Money Moves Through the Economy",
      content: {
        minutes: 4,
        objectives: ["Trace money between households, businesses, banks and government", "Explain why one person's spending is another's income"],
        explanation: [
          "Money keeps moving. When you spend $10 at a shop, that $10 becomes income for the shop, which uses it to pay workers and suppliers. Those people spend it again.",
          "Economists call this the circular flow. Households work for businesses and get paid. Then they buy what businesses sell, and the money goes back around.",
          "Two other groups join in. Governments collect taxes and spend them on things like roads and schools. Banks hold savings and lend much of that money to people and businesses who want to borrow.",
        ],
        vocabulary: [
          { term: "Economy", meaning: "All the making, buying, selling and working that people do in a place." },
          { term: "Household", meaning: "A person or group of people who live together and share spending." },
          { term: "Circular flow", meaning: "The loop of money between households and businesses." },
        ],
        example: {
          title: "Where Omar's $20 goes",
          body: "Omar spends $20 at Rosa's Pizza. Rosa puts some toward her cook's paycheck, some toward flour from a local mill, and some toward taxes. The cook spends part of that paycheck on new sneakers. Omar's $20 is already on its third stop.",
        },
        activity: {
          kind: "scenario",
          prompt: "You own Rosa's Pizza, and a busy month leaves you $1,000 extra. Where do you send it?",
          choices: [
            { text: "Hire a student for weekend shifts", outcome: "The $1,000 becomes a household's income. The student spends some at other shops, and those shops earn more too." },
            { text: "Buy a better oven", outcome: "The money goes to another business, which pays its own workers and suppliers. You can also make more pizza." },
            { text: "Save it at the bank", outcome: "The bank can lend much of it out, maybe to someone opening a bakery. You keep a cushion for slow months." },
          ],
        },
        questions: [
          {
            id: "money-moves-1",
            prompt: "You buy a $5 smoothie. What is that $5 to the smoothie shop?",
            choices: [
              { text: "A tax", why: "Taxes go to the government. This money goes to the shop." },
              { text: "Income", why: "Your spending is the shop's income. Every purchase has both sides." },
              { text: "A loan", why: "A loan has to be paid back. The shop earned this money." },
            ],
            answer: 1,
          },
          {
            id: "money-moves-2",
            prompt: "In the circular flow, what do households give businesses in return for pay?",
            choices: [
              { text: "Work", why: "People supply their work, and businesses pay them for it." },
              { text: "Taxes", why: "Households pay taxes to governments, not to the businesses they work for." },
              { text: "Interest", why: "Interest is paid on borrowed or saved money. It isn't what earns a paycheck." },
            ],
            answer: 0,
          },
          {
            id: "money-moves-3",
            prompt: "What do banks do with much of the money people deposit?",
            choices: [
              { text: "Lock all of it in a vault until it's needed", why: "Banks keep only some cash on hand. You can still take your money out." },
              { text: "Send it to the government", why: "Deposits still belong to customers. They aren't taxes." },
              { text: "Lend it to people and businesses", why: "Lending keeps money moving, and the interest borrowers pay is a main way banks earn money." },
            ],
            answer: 2,
          },
          {
            id: "money-moves-4",
            prompt: "Most people in a town suddenly spend much less. What's likely to happen first?",
            choices: [
              { text: "Local shops earn less", why: "Less spending means less income for shops, which may then cut hours or orders." },
              { text: "Local shops earn more", why: "Shops earn when people spend, so less spending means less income." },
              { text: "Nothing changes", why: "One person's spending is another's income, so a big drop spreads to others." },
            ],
            answer: 0,
          },
        ],
      },
    },
    {
      slug: "needs-vs-wants",
      title: "Needs vs. Wants",
      content: {
        minutes: 4,
        objectives: ["Tell a need from a want", "Explain why the same item can be either one"],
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
        example: {
          title: "Priya's running shoes",
          body: "Priya joins the track team, and her old shoes have holes in them. She needs running shoes. A $55 pair does the job. The $140 pair comes in her favorite color. The first $55 covers the need, and the other $85 would be paying for a want.",
        },
        activity: {
          kind: "sort",
          prompt: "Sort each one for someone on a tight budget.",
          buckets: ["Need", "Want"],
          items: [
            { text: "Basic groceries for the week", bucket: 0, why: "Everyone has to eat, so basic food is a need." },
            { text: "Concert tickets", bucket: 1, why: "They'd be fun, but you'd be safe and healthy without them." },
            { text: "A bus pass to get to work", bucket: 0, why: "Without it you couldn't earn your pay, so it's a need here." },
            { text: "A new phone when yours works fine", bucket: 1, why: "Your current phone already does the job, so the upgrade is a want." },
          ],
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
              { text: "Buy both", why: "Together they cost $55, and Lena has $40." },
              { text: "Never buy the game", why: "Wants are fine. It just doesn't fit this week." },
              { text: "Buy groceries now and plan for the game later", why: "The need gets covered first, and the $15 left over can go toward the game." },
            ],
            answer: 3,
          },
        ],
      },
    },
  ],
  checkpoint: [
    {
      id: "u1c1-1",
      prompt: "A store accepts your $10 for a T-shirt. Which job is money doing?",
      choices: [
        { text: "Store of value", why: "That's about holding money for later. Here you're spending it." },
        { text: "Medium of exchange", why: "The store accepts money in exchange for the shirt." },
        { text: "Unit of account", why: "That's about measuring and comparing prices. Here you're paying." },
      ],
      answer: 1,
    },
    {
      id: "u1c1-2",
      prompt: "Which word describes prices rising over time, so each dollar buys less?",
      choices: [
        { text: "Barter", why: "Barter is trading goods directly without money." },
        { text: "Circular flow", why: "That's the loop of money between households and businesses." },
        { text: "Inflation", why: "With inflation, prices rise and each dollar buys a little less." },
      ],
      answer: 2,
    },
    {
      id: "u1c1-3",
      prompt: "Kai will trade a skateboard only for a drone. Zoe has a guitar. Why is this trade stuck?",
      choices: [
        { text: "Each person has to want what the other has", why: "Barter needs matching wants. Kai doesn't want a guitar, so there's no deal." },
        { text: "Guitars can't be bartered", why: "Anything can be bartered if the other person wants it." },
        { text: "Skateboards have no value", why: "The skateboard has value. Kai just wants something Zoe doesn't have." },
      ],
      answer: 0,
    },
    {
      id: "u1c1-4",
      prompt: "You can break a $20 bill into smaller bills. Which quality of good money is that?",
      choices: [
        { text: "Durable", why: "Durable means it lasts a long time." },
        { text: "Hard to fake", why: "That's about stopping counterfeits, not making change." },
        { text: "Portable", why: "Portable means it's easy to carry." },
        { text: "Divisible", why: "Divisible money splits into smaller amounts, so you can pay the exact price." },
      ],
      answer: 3,
    },
    {
      id: "u1c1-5",
      prompt: "Which one is fiat money?",
      choices: [
        { text: "A silver coin valued for its silver", why: "That's commodity money, because the silver is valuable by itself." },
        { text: "Today's U.S. dollar", why: "It isn't backed by gold. It works because of government backing, trust and acceptance." },
        { text: "Salt used for trade", why: "Salt is useful by itself, so it's commodity money." },
      ],
      answer: 1,
    },
    {
      id: "u1c1-6",
      prompt: "Where was a government issuing paper money about 1,000 years ago?",
      choices: [
        { text: "China", why: "China's government issued paper money centuries before European countries did." },
        { text: "The United States", why: "The United States didn't exist until 1776." },
        { text: "England", why: "Paper money came to England hundreds of years later." },
      ],
      answer: 0,
    },
    {
      id: "u1c1-7",
      prompt: "A bakery pays its worker, who buys groceries, and the grocer pays its staff. What does this show?",
      choices: [
        { text: "Commodity money", why: "That's money made of something valuable by itself." },
        { text: "Barter", why: "Everyone here used money, so it isn't barter." },
        { text: "The circular flow", why: "Money moves from businesses to households and back again." },
      ],
      answer: 2,
    },
    {
      id: "u1c1-8",
      prompt: "Which one moves money from a household to the government?",
      choices: [
        { text: "Getting a paycheck", why: "That moves money from a business to a household." },
        { text: "Paying sales tax at a store", why: "The store collects the tax from you and passes it to the government." },
        { text: "Putting cash in a savings account", why: "That money goes to a bank, and it's still yours." },
      ],
      answer: 1,
    },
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
  ],
};
