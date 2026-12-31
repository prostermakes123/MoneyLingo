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
          kind: "quick-call",
          prompt: "Mia has $60 for the week. Which job is her money doing?",
          wallet: { person: "Mia", amount: 60 },
          jobs: [
            { name: "Paying", icon: "pay", term: "Medium of exchange", hint: "When money pays, it goes to someone else. Did Mia hand any over?" },
            { name: "Comparing", icon: "compare", term: "Unit of account", hint: "Comparing only looks at prices. Here, Mia's money moves." },
            { name: "Saving", icon: "save", term: "Store of value", hint: "Saving means putting money away for later. Is that what Mia did?" },
          ],
          moments: [
            { day: "Monday", text: "Mia buys a $5 smoothie after school.", job: 0, amount: 5, why: "The shop takes her $5 and she gets a smoothie. That's payment." },
            { day: "Tuesday", text: "She sees the same hoodie for $30 in one shop and $24 in another.", job: 1, amount: 0, why: "Prices show her which one costs less. Her wallet didn't change." },
            { day: "Wednesday", text: "She puts $10 in a jar for a summer trip.", job: 2, amount: 10, why: "The jar holds the value of that $10 until summer." },
            { day: "Thursday", text: "Her brother bought her movie ticket. She gives him the $8 she owes.", job: 0, amount: 8, why: "Her brother accepts the money, and the debt is settled. That's payment too." },
            { day: "Friday", text: "She works out that one concert ticket costs as much as six lunches.", job: 1, amount: 0, why: "Prices let her measure two very different things on one scale." },
            { day: "Saturday", text: "She goes back for the $24 hoodie and takes it home.", job: 0, amount: 24, why: "Earlier she only compared. This time $24 left her wallet." },
            { day: "Sunday", text: "She could spend her last $13 today. She adds it to the jar instead.", job: 2, amount: 13, why: "She'll be able to use that $13 later, so the money is storing value." },
            { day: "Sunday night", text: "A friend wants $23 for an old game. Mia looks it up and finds it for $15.", job: 1, amount: 0, why: "She checked one price against another and kept her money." },
          ],
          ending: "In one week, Mia's $60 did all three jobs:",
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
              choices: [
                { text: "Pay Ana, who works weekends", to: "Ana" },
                { text: "Pay the shop's taxes", to: "The town" },
              ],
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
      slug: "needs-vs-wants",
      title: "Needs vs. Wants",
      content: {
        minutes: 5,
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
        example: {
          title: "Priya's running shoes",
          body: "Priya joins the track team, and her old shoes have holes in them. She needs running shoes. A $55 pair does the job. The $140 pair comes in her favorite color. The first $55 covers the need, and the other $85 would be paying for a want.",
        },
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
  simulation: "First week on your own",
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
