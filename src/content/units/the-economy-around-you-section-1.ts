import type { Section } from "../schema";

export const section1: Section = {
  title: "Money and prices",
  lessons: [
    {
      slug: "the-history-of-money",
      title: "What Makes Money Work",
      content: {
        minutes: 5,
        objectives: ["Name the three jobs money does", "Explain why a dollar has value"],
        opening: {
          kind: "scenario",
          prompt: "The power is out all over town. No cards, no apps. You have $5 in cash and a full lunch box. How do you get batteries?",
          choices: [
            { text: "Pay the $5", outcome: "The shop takes it without a second thought. That's what makes it money." },
            { text: "Trade my sandwich", outcome: "That works only if the shop owner is hungry, and likes tuna." },
            { text: "Promise to pay later", outcome: "If the owner knows you, maybe. That's credit, and it runs on trust." },
          ],
        },
        explanation: [
          "Without money, you'd have to barter: trade one thing directly for another. That only works if each person wants what the other has, at the same time.",
          "Money fixes that by doing three jobs. It pays for things. It puts a price on everything, so you can compare. And it holds value, so Friday's pay still works next month, though rising prices wear it down. Good money is easy to carry, lasts, splits into small amounts and is hard to fake.",
          "People have used shells, salt and metal, which are worth something by themselves. Today's dollar isn't backed by gold. It's fiat money: it works because the government stands behind it and people trust and accept it. Most of it is only numbers in bank computers.",
        ],
        vocabulary: [
          { term: "Barter", meaning: "Trading goods or services directly, without money." },
          { term: "Medium of exchange", meaning: "Something people accept as payment." },
          { term: "Store of value", meaning: "Something that keeps its worth so you can use it later." },
          { term: "Fiat money", meaning: "Money a government issues that isn't backed by gold or another good." },
        ],
        warmUp: {
          kind: "trade",
          prompt: "There's no money today. Turn a dozen eggs into a calculator.",
          start: "a dozen eggs",
          goal: "a calculator",
          traders: [
            { name: "Dev", has: "a calculator", wants: "a warm scarf", no: "I can't use that. My neck is freezing, though." },
            { name: "Joe", has: "a watermelon", wants: "a dozen eggs", no: "No thanks. I was hoping to make omelets." },
            { name: "Lena", has: "a warm scarf", wants: "a loaf of bread", no: "Sorry, I just need something for sandwiches." },
            { name: "Omar", has: "a loaf of bread", wants: "a dozen eggs", no: "I can't bake with that. I'm out of eggs." },
            { name: "Ari", has: "a dozen eggs", wants: "a watermelon", no: "Not today. I promised to bring fruit to a picnic." },
          ],
          ending: "With money, it's two steps: sell the eggs to anyone who wants them, then pay Dev. Dev doesn't have to want eggs, and you don't have to find out who wants a scarf. You could also save some of the money, which is hard to do with half a watermelon.",
        },
        example: { title: "Four generations of paying", body: "Mei's great-grandmother paid with coins and bills. Her grandmother wrote checks. Her dad swipes a card. Mei taps her phone. The tools changed, but all four were spending dollars that other people agreed to accept." },
        activity: {
          kind: "order",
          prompt: "Build the history of money, from oldest to newest.",
          first: "Which came first?",
          next: "What came next?",
          items: [
            { text: "Shells used as money", when: "More than 3,000 years ago", why: "Cowrie shells were used in ancient China. They're commodity money.", hint: "Shells are older than this spot." },
            { text: "Metal coins made in Lydia", when: "More than 2,500 years ago", why: "The metal was valuable by itself, so coins were commodity money too.", hint: "People were using things from nature as money before they made coins." },
            { text: "Paper money issued by China's government", when: "About 1,000 years ago", why: "Paper is much lighter to carry than a pile of coins.", hint: "Paper money is old, but metal was used before it." },
            { text: "The first credit cards", when: "The 1950s", why: "You could pay without carrying cash, and settle up later.", hint: "Cards need companies and records to track who owes what. Something simpler came first." },
            { text: "The U.S. dollar's last link to gold ends", when: "1971", why: "Since then the dollar has been fully fiat money. Trust and acceptance give it value.", hint: "This is more recent than it sounds. Your grandparents may remember it." },
            { text: "Tapping a phone to pay", when: "The 2010s", why: "It's a new way to move the same dollars.", hint: "This needs a smartphone, so it can't be next yet." },
          ],
          ending: "The form keeps changing, from shells to a tap. One thing stays the same: it works because other people accept it.",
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
              { text: "You can't easily split or carry it", why: "Good money is divisible and portable. You can't get change for half a cow." },
              { text: "Cows are too common in most places", why: "How common they are isn't the main issue here." },
              { text: "Cows have no value", why: "They have plenty of value. They're just hard to spend." },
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
        ],
      },
    },
    {
      slug: "how-money-moves-through-the-economy",
      title: "Follow a Dollar Around Town",
      content: {
        minutes: 4,
        objectives: [
          "Trace money between households, businesses, banks and government",
          "Explain why one person's spending is another's income",
        ],
        opening: {
          kind: "scenario",
          prompt: "You spend $10 at a food truck. Where's the best place for that $10 to go next, if you care about your town?",
          choices: [
            { text: "To the cook's pay", outcome: "The cook spends it nearby, and it keeps moving." },
            { text: "To the bank", outcome: "The bank can lend it to someone who wants to open a shop." },
            { text: "To the city, as tax", outcome: "It helps pay for the street the truck is parked on." },
          ],
        },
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
        example: { title: "Where Omar's $20 goes", body: "Omar spends $20 at Rosa's Pizza. Rosa puts some toward her cook's paycheck, some toward flour from a local mill, and some toward taxes. The cook spends part of that paycheck on new sneakers. Omar's $20 is already on its third stop." },
        activity: {
          kind: "flow",
          prompt: "Omar's $20 bill is at Rosa's Pizza. Where does it go next?",
          stops: 5,
          places: [
            {
              name: "Rosa's Pizza",
              role: "business",
              text: "Omar's spending is Rosa's income. Now she has bills of her own.",
              choices: [
                { text: "Pay Sam, the cook", to: "Sam" },
                { text: "Pay the sales tax she collected", to: "The town" },
                { text: "Deposit it at the bank", to: "River Bank" },
              ],
            },
            {
              name: "Sam",
              role: "household",
              text: "It's part of a paycheck, and Sam decides what to do with it.",
              choices: [
                { text: "Buy sneakers at Nina's Shoes", to: "Nina's Shoes" },
                { text: "Put it in a savings account", to: "River Bank" },
                { text: "Leave it in a drawer" },
              ],
            },
            {
              name: "River Bank",
              role: "bank",
              text: "The bank keeps some cash ready and lends much of the rest.",
              choices: [
                { text: "Lend it to Nina's Shoes to buy stock", to: "Nina's Shoes" },
                { text: "Lend it to Lee for a car repair", to: "Lee" },
              ],
            },
            {
              name: "The town",
              role: "government",
              text: "Taxes pay for things people share, like parks and roads.",
              choices: [
                { text: "Pay Lee, who takes care of the park", to: "Lee" },
                { text: "Pay Garcia Paving to fix a road", to: "Garcia Paving" },
              ],
            },
            {
              name: "Nina's Shoes",
              role: "business",
              text: "The shop needs workers, and it owes taxes too.",
              choices: [{ text: "Pay Ana, who works weekends", to: "Ana" }, { text: "Pay the shop's taxes", to: "The town" }],
            },
            {
              name: "Lee",
              role: "household",
              text: "Lee has the $20 now, and a list of things to pay for.",
              choices: [
                { text: "Buy groceries at Green Market", to: "Green Market" },
                { text: "Pay a tax bill", to: "The town" },
                { text: "Put it in a savings account", to: "River Bank" },
              ],
            },
            {
              name: "Ana",
              role: "household",
              text: "Ana worked for this $20, and it's Friday.",
              choices: [
                { text: "Buy lunch at Green Market", to: "Green Market" },
                { text: "Put it in a savings account", to: "River Bank" },
                { text: "Leave it in a drawer" },
              ],
            },
            {
              name: "Garcia Paving",
              role: "business",
              text: "The road is fixed. Now the company pays its own costs.",
              choices: [
                { text: "Pay Ana, who drives the truck during the week", to: "Ana" },
                { text: "Deposit it at the bank", to: "River Bank" },
              ],
            },
            {
              name: "Green Market",
              role: "business",
              text: "One more sale. The market has shelves to fill and people to pay.",
              choices: [
                { text: "Pay Lee, who stocks shelves at night", to: "Lee" },
                { text: "Pay the market's taxes", to: "The town" },
                { text: "Deposit it at the bank", to: "River Bank" },
              ],
            },
          ],
          stopped: "The trip ends in a drawer. The money is still there to use later, but while it sits there, it can't become anyone else's income.",
          ending: "It's the same $20 at every stop. When it was spent, it became someone else's income. That's the circular flow.",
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
      slug: "who-sets-the-price",
      title: "Who Sets the Price?",
      content: {
        minutes: 4,
        objectives: ["Predict how supply and demand move a price", "Explain what makes markets competitive"],
        opening: {
          kind: "scenario",
          prompt: "You sell cold water at a parade for $1. By noon it's 98 degrees, there's a long line, and you have 20 bottles left. What do you do?",
          choices: [
            { text: "Keep it at $1", outcome: "You sell out in minutes. People at the back get none." },
            { text: "Raise it to $2", outcome: "You earn more and the bottles last longer. Some people walk away, and some think it's unfair." },
            { text: "Go buy more", outcome: "High demand told you something: more water is wanted here. That's how prices send a message." },
          ],
        },
        explanation: [
          "In a market, nobody announces the right price. Buyers and sellers find it. Demand is how much people want to buy at each price. Supply is how much sellers want to sell. Raise the price, and people usually buy less while sellers want to sell more.",
          "When something changes, the price moves. More demand or less supply pushes it up. Less demand or more supply pushes it down. If the price stays too low, shelves go empty, which is a shortage. If it's too high, things pile up, which is a surplus.",
          "Competition helps you. When five shops want your business, each has a reason to charge less or do better. When only one seller has what you need, it can charge more. Governments step in at times, with rules against unfair deals between companies, or limits on some prices.",
        ],
        vocabulary: [
          { term: "Demand", meaning: "How much of something people want to buy at each price." },
          { term: "Supply", meaning: "How much of something sellers want to sell at each price." },
          { term: "Shortage", meaning: "When people want more than there is at the current price." },
          { term: "Competition", meaning: "When sellers try to win the same customers." },
        ],
        example: { title: "Two concerts, one arena", body: "A star plays one night in an arena with 10,000 seats, and 60,000 people want to go. Tickets jump to $300. The next week a local band plays the same arena, and 2,000 people want to go. Tickets are $15, with a free drink. The seats are the same. The demand isn't." },
        activity: {
          kind: "sort",
          prompt: "Which way will the price probably go?",
          buckets: ["Up", "Down"],
          items: [
            { text: "Oranges, after a freeze ruins half the crop", bucket: 0, why: "Supply fell, and people still want juice." },
            { text: "Winter coats, in April", bucket: 1, why: "Demand drops, and stores need the space." },
            { text: "Hotel rooms, the week of a big game", bucket: 0, why: "Far more people want the same rooms." },
            { text: "Pizza, after three new pizza shops open on one street", bucket: 1, why: "More supply and more competition." },
            { text: "A phone case, for a phone nobody buys anymore", bucket: 1, why: "Demand dried up." },
          ],
        },
        questions: [
          {
            id: "price-1",
            prompt: "A video makes one brand of water bottle famous. Factories can't keep up. What happens first?",
            choices: [
              { text: "The price rises or it sells out", why: "Demand jumped, and supply couldn't." },
              { text: "The price falls", why: "More people want it, which pushes the price up." },
              { text: "Nothing", why: "Someone will notice the long line." },
            ],
            answer: 0,
          },
          {
            id: "price-2",
            prompt: "A bakery has 40 unsold loaves every night. What does that suggest?",
            choices: [
              { text: "The price is too low", why: "Then it would sell out." },
              { text: "It's making too many or charging too much", why: "That's a surplus." },
              { text: "Demand is too high", why: "High demand empties the shelf." },
            ],
            answer: 1,
          },
          {
            id: "price-3",
            prompt: "Your town has one internet company. A second one arrives. What's likely?",
            choices: [
              { text: "Both raise prices", why: "They'd lose customers to each other." },
              { text: "Service gets worse", why: "Competing companies usually try to do better." },
              { text: "Better deals for you", why: "Now each has to win your business." },
            ],
            answer: 2,
          },
          {
            id: "price-4",
            prompt: "Bus fare rises, so more people ride bikes. What does that show?",
            choices: [
              { text: "People buy less of something when its price goes up", why: "And they look for a substitute." },
              { text: "Price doesn't matter", why: "It just changed what people did." },
              { text: "Bikes became free", why: "They only look better next to the higher fare." },
            ],
            answer: 0,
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
        { text: "Divisible", why: "Divisible money splits into smaller amounts, so you can pay the exact price." },
        { text: "Portable", why: "Portable means it's easy to carry." },
      ],
      answer: 2,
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
      id: "ec1-1",
      prompt: "A storm closes the only road to an island. What happens to the price of food there?",
      choices: [
        { text: "It falls, because fewer visitors come", why: "The bigger change is that food can't get in." },
        { text: "It stays the same", why: "Less food for the same people pushes the price up." },
        { text: "It rises, because supply dropped", why: "People there still need to eat." },
      ],
      answer: 2,
    },
    {
      id: "ec1-2",
      prompt: "Concert tickets go on sale for $20 and are gone in 30 seconds. What does that tell you?",
      choices: [
        { text: "There was a surplus", why: "A surplus means there are leftovers." },
        { text: "There was a shortage at $20", why: "More people wanted them than there were seats." },
        { text: "Nobody wanted them", why: "They sold in 30 seconds." },
      ],
      answer: 1,
    },
  ],
};
