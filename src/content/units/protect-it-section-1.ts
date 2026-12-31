import type { Section } from "../schema";

export const section1: Section = {
  title: "Insurance that earns its price",
  lessons: [
    {
      slug: "why-do-people-need-insurance",
      title: "Four Things to Do With a Risk",
      content: {
        minutes: 5,
        objectives: ["Choose a way to handle a risk", "Decide which losses are worth insuring"],
        opening: {
          kind: "scenario",
          prompt: "You bike to work through heavy traffic. How do you handle the risk?",
          choices: [
            { text: "Take the bus", outcome: "You avoid it completely. You also give up the free exercise and the fresh air." },
            { text: "Wear a helmet and use lights", outcome: "You can still get hurt, but it's less likely to be serious." },
            { text: "Trust that my insurance will pay", outcome: "It can pay the bills. It can't undo the crash, so do the helmet too." },
          ],
        },
        explanation: [
          "There are four ways to deal with a risk. You can avoid it, reduce it, accept it and pay from savings, or transfer it to an insurance company. Ask two questions: how likely is it, and how bad would it be? Accept small losses, like a cracked mug. Insure the ones that could wipe you out.",
          "Insurance is a trade. You pay a regular amount called a premium, and the company promises to pay for certain large losses. It works because many people pay in and only some have a loss. If 1,000 people each face a 1 in 100 chance of a $10,000 loss, a bit over $100 each covers it.",
          "The policy is the contract. It says what's covered, up to what limit, and what isn't. To ask for payment, you file a claim. Some insurance is required, such as car insurance in nearly every state. Life insurance is for people whose pay others depend on, so most teens don't need it.",
        ],
        vocabulary: [
          { term: "Premium", meaning: "The regular price you pay for insurance." },
          { term: "Policy", meaning: "The contract that says what's covered." },
          { term: "Claim", meaning: "A request for the insurance company to pay for a loss." },
          { term: "Liability", meaning: "Being legally responsible for harm to someone else." },
        ],
        warmUp: {
          kind: "sort",
          prompt: "Which word fits?",
          buckets: ["Premium", "Claim", "Exclusion"],
          items: [
            { text: "$45 you pay each month to stay covered", bucket: 0, why: "That's the price of the policy." },
            { text: "You ask the company to pay after a tree hits your roof", bucket: 1, why: "A claim is your request for payment." },
            { text: "\"This policy does not cover floods\"", bucket: 2, why: "It names something that isn't covered." },
            { text: "You send photos of the damage and a repair estimate", bucket: 1, why: "They support your request." },
          ],
        },
        example: { title: "One crash, two drivers", body: "Omar and Ty each cause a crash with $38,000 in damage and injuries. Omar's insurance pays all but his $500. Ty let his policy lapse to save $110 a month. He's sued, and his pay may be taken for years. He'd saved $660 before the crash." },
        activity: {
          kind: "sort",
          prompt: "How is the risk handled?",
          buckets: ["Reduce it", "Accept it", "Transfer it"],
          items: [
            { text: "You wear a helmet when you ride a bike", bucket: 0, why: "A fall is less likely to hurt you badly." },
            { text: "You buy health insurance", bucket: 2, why: "The company takes on most of a big bill." },
            { text: "You skip a $60 warranty on a $70 speaker", bucket: 1, why: "If it breaks, you can afford another one." },
            { text: "You put smoke alarms in the hallway", bucket: 0, why: "They make a fire less harmful." },
          ],
        },
        questions: [
          {
            id: "insurance-1",
            prompt: "Why can an insurance company pay out more to one person than that person paid in?",
            choices: [
              { text: "It prints its own money", why: "Only the government makes money." },
              { text: "Many pay in, and few have losses", why: "Risk is spread over the whole group." },
              { text: "It takes the money from the government", why: "Premiums are what pay the claims." },
            ],
            answer: 1,
          },
          {
            id: "insurance-4",
            prompt: "Which is the best use of insurance?",
            choices: [
              { text: "Small costs you could pay yourself", why: "Premiums would likely cost more than they're worth." },
              { text: "Things you're sure will happen", why: "Those belong in your budget." },
              { text: "Rare losses that would be too big to pay", why: "That's what it's designed for." },
            ],
            answer: 2,
          },
          {
            id: "need-insurance-1",
            prompt: "Which risk most needs insurance?",
            choices: [
              { text: "Losing a $15 umbrella", why: "You could easily buy another." },
              { text: "Badly hurting someone in a crash", why: "The cost could be far more than you'd ever saved." },
              { text: "Running out of printer paper on a deadline", why: "That's an ordinary cost." },
            ],
            answer: 1,
          },
          {
            id: "need-insurance-2",
            prompt: "Who probably needs life insurance the most?",
            choices: [
              { text: "A parent whose pay supports two kids", why: "Their family would lose that income." },
              { text: "A 16-year-old with no dependents", why: "Nobody relies on their pay." },
              { text: "A retired person with no family or debts", why: "Nobody would be left short of money." },
            ],
            answer: 0,
          },
          {
            id: "need-insurance-3",
            prompt: "You put $500 in savings to cover small repairs instead of insuring for them. Which strategy is that?",
            choices: [
              { text: "Avoiding the risk", why: "The repairs could still happen." },
              { text: "Transferring the risk", why: "No one else will pay." },
              { text: "Accepting the risk", why: "You've decided you can pay for it yourself." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "premiums-deductibles-and-copays",
      title: "Who Pays First?",
      content: {
        minutes: 5,
        objectives: ["Tell the costs of insurance apart", "Compare two plans by total cost"],
        opening: {
          kind: "scenario",
          prompt: "Two plans cover the same things. One costs $80 a month, and you pay the first $2,000. The other costs $200, and you pay the first $250. You're healthy. Which one?",
          choices: [
            { text: "$80 a month", outcome: "You save $1,440 a year. If something happens, you need $2,000 ready." },
            { text: "$200 a month", outcome: "You pay more in a good year, and much less out of pocket in a bad one." },
            { text: "Depends on my savings", outcome: "Exactly. With $2,000 saved, the first is a fair bet. Without it, one accident could mean debt." },
          ],
        },
        explanation: [
          "Four words explain most of what you'll pay. The premium is what you pay to have the plan. The deductible is what you pay before the insurance starts sharing the cost. A copay is a set fee for a visit or prescription, such as $25.",
          "Coinsurance is your share, as a percent, after you've met the deductible. With 20% coinsurance, you'd pay $200 of a $1,000 bill. Health plans also have an out-of-pocket maximum, the most you'd pay for covered care in your network in a year, not counting premiums.",
          "Premiums and deductibles usually trade places. A low premium often comes with a high deductible. If you rarely need care and have savings, that can work well. If you need care often, a higher premium with a lower deductible may cost less overall. Add up the whole year before you choose.",
        ],
        vocabulary: [
          { term: "Deductible", meaning: "What you pay before the insurance starts to pay." },
          { term: "Copay", meaning: "A set fee you pay for a service." },
          { term: "Coinsurance", meaning: "Your percent of the cost after the deductible." },
          { term: "Out-of-pocket maximum", meaning: "The most you'd pay in a year for covered care, not counting premiums." },
        ],
        example: { title: "A $3,000 surgery", body: "Lin's plan has a $500 deductible and 20% coinsurance. Her surgery costs $3,000. She pays the first $500. That leaves $2,500, and her 20% share is $500. She pays $1,000 in all, and the insurance pays $2,000." },
        activity: {
          kind: "sort",
          prompt: "Which cost is it?",
          buckets: ["Premium", "Deductible", "Copay"],
          items: [
            { text: "$90 comes out of your paycheck each month to keep your plan", bucket: 0, why: "You pay it even if you never see a doctor." },
            { text: "$20 every time you visit your doctor", bucket: 2, why: "It's a set fee for each visit." },
            { text: "You pay the first $1,000 of repairs after a crash", bucket: 1, why: "The insurance pays the rest, up to its limit." },
            { text: "$10 for each prescription", bucket: 2, why: "A set fee for a service is a copay." },
          ],
        },
        questions: [
          {
            id: "cost-sharing-1",
            prompt: "You have a $500 deductible and $2,200 of covered car damage. What does the insurance pay?",
            choices: [
              { text: "$2,200", why: "You pay the deductible first." },
              { text: "$1,700", why: "$2,200 − $500 = $1,700." },
              { text: "$500", why: "That's your part." },
            ],
            answer: 1,
          },
          {
            id: "cost-sharing-2",
            prompt: "You've met your deductible, and your coinsurance is 20%. What's your share of a $400 bill?",
            choices: [
              { text: "$80", why: "$400 × 0.20 = $80." },
              { text: "$320", why: "That's the insurance company's share." },
              { text: "$20", why: "That's 20 dollars, not 20 percent." },
            ],
            answer: 0,
          },
          {
            id: "cost-sharing-3",
            prompt: "Plan A costs $100 a month with a $1,000 deductible. Plan B costs $180 a month with a $200 deductible. You expect no care at all. Which costs less for the year?",
            choices: [
              { text: "Plan B", why: "Its premiums are $2,160." },
              { text: "They cost the same", why: "Compare the premiums: $1,200 and $2,160." },
              { text: "Plan A", why: "Its premiums are $1,200. Keep $1,000 in savings in case you're wrong." },
            ],
            answer: 2,
          },
          {
            id: "cost-sharing-4",
            prompt: "What does an out-of-pocket maximum protect you from?",
            choices: [
              { text: "Ever paying a premium", why: "You still pay premiums." },
              { text: "Endless bills in a very bad year", why: "Once you reach it, the plan pays for covered care in the network." },
              { text: "Getting sick", why: "No insurance can do that." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "auto-insurance-basics",
      title: "Covered on the Road",
      content: {
        minutes: 4,
        objectives: ["Tell the main kinds of auto coverage apart", "Name things that change the price"],
        opening: {
          kind: "scenario",
          prompt: "You just got your license. Your family's car insurance will go up $140 a month if they add you. What do you suggest?",
          choices: [
            { text: "Don't tell the insurance company", outcome: "If you crash, they may refuse to pay. That could cost your family everything." },
            { text: "Take a driving course and send in my grades", outcome: "Many insurers give a discount for both." },
            { text: "Offer to pay part of it", outcome: "It's fair, and now you know what driving really costs." },
          ],
        },
        explanation: [
          "Auto insurance has several parts. Liability pays for harm you cause to other people and their property. Nearly every state requires it. It doesn't fix your own car.",
          "Two others do. Collision pays for damage to your car from a crash. Comprehensive covers other things, such as theft, hail, a fallen tree or hitting a deer. If you have a car loan, the lender will usually require both. Uninsured motorist coverage helps if the person who hits you has no insurance.",
          "Teens pay a lot, because new drivers crash more often. Your price can also depend on the car, where you live and your driving record. You can lower it with good grades, a driver's course, a safe and modest car, or by sharing a family policy. A ticket or a crash can raise it for years.",
        ],
        vocabulary: [
          { term: "Liability coverage", meaning: "Pays for harm you cause to others." },
          { term: "Collision coverage", meaning: "Pays for crash damage to your own car." },
          { term: "Comprehensive coverage", meaning: "Pays for theft, weather and other damage that isn't from a crash." },
        ],
        example: { title: "Mateo hits a mailbox", body: "Mateo backs into a neighbor's brick mailbox. His liability coverage pays the $700 to rebuild it. His own bumper costs $900 to fix. He has collision with a $500 deductible, so he pays $500 and the insurance pays $400. With only liability, he'd pay all $900." },
        activity: {
          kind: "sort",
          prompt: "Which coverage pays?",
          buckets: ["Liability", "Collision", "Comprehensive"],
          items: [
            { text: "You dent another driver's door", bucket: 0, why: "It pays for harm you cause to others." },
            { text: "You slide into a pole and crush your own fender", bucket: 1, why: "Collision fixes your car after a crash." },
            { text: "Hail breaks your windshield", bucket: 2, why: "Weather damage falls under comprehensive." },
            { text: "Your car is stolen from a parking lot", bucket: 2, why: "Theft is covered by comprehensive." },
          ],
        },
        questions: [
          {
            id: "auto-ins-1",
            prompt: "You have only liability coverage, and you crash into a tree. Who pays to fix your car?",
            choices: [
              { text: "Your insurance", why: "Liability only covers harm to others." },
              { text: "The owner of the tree", why: "You may even owe them for the tree." },
              { text: "You do", why: "You'd need collision coverage for your own car." },
            ],
            answer: 2,
          },
          {
            id: "auto-ins-2",
            prompt: "Which would most likely lower a teen's premium?",
            choices: [
              { text: "A sports car", why: "Fast cars usually cost more to insure." },
              { text: "Good grades", why: "Many companies offer a good student discount." },
              { text: "A speeding ticket", why: "That raises it." },
            ],
            answer: 1,
          },
          {
            id: "auto-ins-3",
            prompt: "A 14-year-old car is worth $1,500. Collision costs $600 a year with a $500 deductible. Is it worth it?",
            choices: [
              { text: "Probably not", why: "At most it would pay $1,000, and you'd spend $600 a year for that." },
              { text: "Yes, every car should have it", why: "It depends on what the car is worth." },
              { text: "Yes, because it's required by law", why: "States require liability. Lenders may require collision." },
            ],
            answer: 0,
          },
          {
            id: "auto-ins-4",
            prompt: "You're thinking of driving \"just once\" without insurance. What's the biggest risk?",
            choices: [
              { text: "Running out of gas", why: "That's a small problem." },
              { text: "Paying a little more next month", why: "The risk is far bigger." },
              { text: "Owing for a crash you can't afford", why: "You could also lose your license." },
            ],
            answer: 2,
          },
        ],
      },
    },
    {
      slug: "health-insurance-basics",
      title: "A Broken Arm With and Without Coverage",
      content: {
        minutes: 5,
        objectives: ["Explain what health insurance pays for", "Name ways to get covered"],
        opening: {
          kind: "scenario",
          prompt: "You fall off a skateboard. Your wrist hurts and is swelling, but you can move your fingers. It's Sunday. Where do you go?",
          choices: [
            { text: "Emergency room", outcome: "They'll take care of you. If it isn't an emergency, it may cost far more and take hours." },
            { text: "Urgent care", outcome: "Most can do an X-ray on a Sunday, usually for much less." },
            { text: "Wait until Monday", outcome: "If it gets worse or your hand goes numb, don't wait. Go in." },
          ],
        },
        explanation: [
          "Health care can cost a lot. A broken leg or a few nights in the hospital can run to thousands of dollars or more. Health insurance pays a large part of covered care, and most plans cover checkups and vaccines at no extra cost to you.",
          "People get it in different ways: through a job, a parent's plan, a government program such as Medicaid, or the marketplace at HealthCare.gov. If your parent's plan covers children, you can usually stay on it until you turn 26, even if you've moved out.",
          "Plans have networks, which are doctors and hospitals that agreed to set prices. Going outside the network can cost much more, so check first. Where you go matters too. For a sore throat, a clinic or urgent care usually costs far less than an emergency room. For a real emergency, call 911 and go. Care comes first.",
        ],
        vocabulary: [
          { term: "Network", meaning: "Doctors and hospitals that have agreed prices with your plan." },
          { term: "Medicaid", meaning: "A government health program for people with low incomes." },
          { term: "Marketplace", meaning: "Where people can shop for a health plan. The federal site is HealthCare.gov." },
        ],
        example: { title: "Ruth's sprained wrist", body: "Ruth falls and hurts her wrist on a Saturday. It's sore, but she can move it. She checks her plan's app and finds an urgent care center in her network, where her share is $40. The nearest emergency room would have cost her $350, and it's for things that can't wait." },
        activity: {
          kind: "sort",
          prompt: "Where should you go?",
          buckets: ["Regular doctor", "Urgent care", "Emergency room"],
          items: [
            { text: "A yearly checkup", bucket: 0, why: "It's planned, and most plans cover it in full." },
            { text: "A possible sprained ankle on a Sunday", bucket: 1, why: "It needs care soon, but it isn't life-threatening." },
            { text: "Chest pain and trouble breathing", bucket: 2, why: "Call 911. This can't wait." },
            { text: "A mild rash you've had for two weeks", bucket: 0, why: "Make an appointment. It isn't urgent." },
          ],
        },
        questions: [
          {
            id: "health-1",
            prompt: "You're 22 with your first apartment, and your job has no health plan. What might you be able to do?",
            choices: [
              { text: "Nothing until you're 26", why: "You have several choices now." },
              { text: "Stay on a parent's plan", why: "If it covers children, you can usually stay until you turn 26." },
              { text: "Use your car insurance for checkups", why: "It doesn't cover those." },
            ],
            answer: 1,
          },
          {
            id: "health-2",
            prompt: "Why check if a doctor is in your network?",
            choices: [
              { text: "It usually costs you much less", why: "The plan has already agreed on prices with them." },
              { text: "Only network doctors went to medical school", why: "All licensed doctors did." },
              { text: "It's against the law to see anyone else", why: "You can, but you may pay a lot more." },
            ],
            answer: 0,
          },
          {
            id: "health-3",
            prompt: "You feel healthy. Why have health insurance at all?",
            choices: [
              { text: "It makes you healthier by itself", why: "You still have to look after yourself." },
              { text: "You get the money back if you don't use it", why: "Premiums aren't returned." },
              { text: "One accident could cost more than you could pay", why: "Healthy people break bones too." },
            ],
            answer: 2,
          },
          {
            id: "health-4",
            prompt: "Someone is having trouble breathing. What should you do?",
            choices: [
              { text: "Check the network list first", why: "Don't lose time." },
              { text: "Call 911", why: "In an emergency, get help right away. Sort out the costs later." },
              { text: "Book the next open appointment", why: "That could be days away." },
            ],
            answer: 1,
          },
        ],
      },
    },
    {
      slug: "homeowners-and-renters-insurance",
      title: "Your Stuff, Your Landlord's Building",
      content: {
        minutes: 4,
        objectives: ["Compare homeowners and renters insurance", "Spot what these policies leave out"],
        opening: {
          kind: "scenario",
          prompt: "A pipe bursts upstairs and soaks your laptop, your bed and your clothes. Who pays?",
          choices: [
            { text: "My landlord's insurance", outcome: "It fixes the ceiling. It doesn't cover your things." },
            { text: "My renters insurance", outcome: "Yes, if you have it. It often costs less than one pizza a week." },
            { text: "The neighbor upstairs", outcome: "Only if they were careless, and proving that can take months." },
          ],
        },
        explanation: [
          "Homeowners insurance covers the building, your belongings, and your liability if someone's hurt on your property. Lenders require it if you have a mortgage.",
          "Renters insurance covers your belongings and your liability, but not the building. That's the landlord's job. Many renters think the landlord's policy covers their things. It doesn't. Renters insurance often costs less than $25 a month, and may also pay for a hotel if a fire or other covered damage forces you out.",
          "Standard policies usually don't cover floods or earthquakes, so those need separate coverage. Expensive items such as jewelry often have low limits. Make a video of what you own and store it online. It makes a claim much easier.",
        ],
        vocabulary: [
          { term: "Renters insurance", meaning: "Covers a renter's belongings and liability." },
          { term: "Personal property", meaning: "Things you own that aren't part of the building, such as clothes and electronics." },
          { term: "Replacement cost", meaning: "Coverage that pays the price of a new item, not what your used one was worth." },
        ],
        example: { title: "The upstairs pipe", body: "A pipe bursts above Keisha's apartment and ruins her laptop, bed and clothes, worth $2,600. The landlord's insurance repairs the ceiling, but not her things. Her renters policy costs $15 a month with a $250 deductible. It pays her $2,350, more than 13 years of premiums." },
        activity: {
          kind: "sort",
          prompt: "Would renters insurance usually cover it?",
          buckets: ["Usually covered", "Usually not covered"],
          items: [
            { text: "Your bike is stolen from your apartment", bucket: 0, why: "Theft of your belongings is usually covered." },
            { text: "The building's roof is damaged", bucket: 1, why: "That's for the landlord's insurance." },
            { text: "A river floods and ruins your couch", bucket: 1, why: "Flood coverage is sold separately." },
            { text: "A guest trips on your rug and gets hurt", bucket: 0, why: "Your liability coverage can help." },
          ],
        },
        questions: [
          {
            id: "home-ins-1",
            prompt: "You rent an apartment. Whose insurance covers your laptop in a fire?",
            choices: [
              { text: "The landlord's", why: "It covers the building, not your things." },
              { text: "Yours, if you have renters insurance", why: "Without it, you'd pay for a new one yourself." },
              { text: "The fire department's", why: "They put out fires. They don't replace belongings." },
            ],
            answer: 1,
          },
          {
            id: "home-ins-2",
            prompt: "What does homeowners insurance cover that renters insurance doesn't?",
            choices: [
              { text: "Your clothes", why: "Both cover belongings." },
              { text: "A guest who gets hurt", why: "Both usually include liability." },
              { text: "The building", why: "Renters don't own it, so they don't insure it." },
            ],
            answer: 2,
          },
          {
            id: "home-ins-3",
            prompt: "You live near a river. What should you check?",
            choices: [
              { text: "If you need separate flood insurance", why: "Standard policies usually leave floods out." },
              { text: "If the policy covers fishing gear", why: "That's a small worry next to a flood." },
              { text: "Nothing, since water damage is always covered", why: "A burst pipe often is, but a flood usually isn't." },
            ],
            answer: 0,
          },
          {
            id: "home-ins-4",
            prompt: "Why make a video of everything you own?",
            choices: [
              { text: "It lowers sales tax", why: "The two aren't related." },
              { text: "The law requires it", why: "It's just a smart habit." },
              { text: "It helps you prove what you lost", why: "Claims are easier when you can show what you had." },
            ],
            answer: 2,
          },
        ],
      },
    },
  ],
  simulation: { slug: "protect-it-simulation-1", title: "Storm Season" },
  checkpoint: [
    {
      id: "u5-challenge-7",
      prompt: "Zuri hits a parked car. Which coverage pays to fix the other car?",
      choices: [
        { text: "Collision", why: "That fixes her own car." },
        { text: "Comprehensive", why: "That's for things like theft and hail." },
        { text: "Liability", why: "It pays for harm she causes to others." },
      ],
      answer: 2,
    },
    {
      id: "u5-challenge-8",
      prompt: "Zuri's own car needs $1,300 of work after the crash. Her collision deductible is $500. What does her insurance pay?",
      choices: [
        { text: "$800", why: "$1,300 − $500 = $800." },
        { text: "$1,300", why: "She pays the deductible first." },
        { text: "$500", why: "That's her part." },
      ],
      answer: 0,
    },
    {
      id: "u5-challenge-9",
      prompt: "Zuri moves into an apartment. Why get renters insurance?",
      choices: [
        { text: "It pays her rent if she runs short", why: "It doesn't cover that." },
        { text: "The landlord's policy doesn't cover her things", why: "A theft or fire could cost her thousands." },
        { text: "It covers the building", why: "That's the landlord's job." },
      ],
      answer: 1,
    },
    {
      id: "u5c4-1",
      prompt: "Mateo pays a $25 copay to see a doctor. What is that?",
      choices: [
        { text: "His set share of the visit", why: "His plan pays its part of the rest." },
        { text: "The monthly cost of his plan", why: "That's the premium." },
        { text: "What he pays before the plan helps at all", why: "That's the deductible." },
      ],
      answer: 0,
    },
    {
      id: "u5c4-2",
      prompt: "Ivy can choose a $250 or a $1,000 deductible for the same coverage. Which usually has the lower premium?",
      choices: [
        { text: "The $250 one", why: "The insurer would pay more after a loss, so it charges more." },
        { text: "They cost the same", why: "The deductible changes the price." },
        { text: "The $1,000 one", why: "She takes on more of the cost herself, so the plan costs less." },
      ],
      answer: 2,
    },
    {
      id: "u5c3-7",
      prompt: "What's a premium?",
      choices: [
        { text: "A prize for safe drivers", why: "Safe driving can lower it, but that's not what it is." },
        { text: "The regular price of insurance", why: "You pay it whether or not you make a claim." },
        { text: "The amount the company pays you", why: "That's a claim payment." },
      ],
      answer: 1,
    },
    {
      id: "u5c3-8",
      prompt: "Which risk makes the most sense to accept?",
      choices: [
        { text: "Dropping a $20 pair of earbuds", why: "You could replace them without help." },
        { text: "A house fire", why: "It could cost more than a lifetime of savings." },
        { text: "A long hospital stay", why: "That could cost many thousands of dollars." },
      ],
      answer: 0,
    },
    {
      id: "u5c3-9",
      prompt: "Your policy lists floods under exclusions. What does that mean?",
      choices: [
        { text: "Floods are covered twice", why: "It's the opposite." },
        { text: "Floods are covered after a year", why: "Exclusions don't work that way." },
        { text: "Flood damage isn't covered", why: "You'd need separate coverage for it." },
      ],
      answer: 2,
    },
    {
      id: "u5c3-10",
      prompt: "500 people each have a 1 in 100 chance of a $5,000 loss this year. About how much will the group lose?",
      choices: [
        { text: "$2,500,000", why: "That's if everyone had a loss." },
        { text: "$25,000", why: "About 5 people × $5,000 = $25,000, or $50 for each person." },
        { text: "$5,000", why: "That's a single loss." },
      ],
      answer: 1,
    },
  ],
};
