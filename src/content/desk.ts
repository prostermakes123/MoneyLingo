/** The simulation in the tax unit: "The Tax Desk". Four people bring in their papers, using 2026 federal rules for a single person. */

export const DEDUCTION = 16_100;
/** Taxable income up to this is taxed at 10%, and the part above it at 12%. Nobody here earns enough to reach the next layer. */
export const FIRST_LAYER = 12_400;

export type Tray = "income" | "saver" | "none";
export const trays: Record<Tray, string> = { income: "Income", saver: "Tax saver", none: "Leave it off" };

export type Paper = { title: string; kind: "form" | "receipt" | "message" | "photo"; lines: string[]; tray: Tray; why: string };
export type Choice = { text: string; why: string; best?: true };
export type Question = { text: string; choices: Choice[] };

export type Client = {
  name: string;
  age: number;
  says: string;
  papers: Paper[];
  /** What goes on the return. */
  income: number;
  /** Student loan interest, which comes off income. */
  interest?: number;
  credit?: number;
  withheld: number;
  /** A question about one line of the return, which stays blank until it's answered. */
  ask: Question & { line: "income" | "taxable" | "tax" | "credit"; goal: "layers" | "credit" | "sale" };
  /** The last step: which stamp the return gets. */
  stamps: Choice[];
  /** Something they ask on the way out. */
  after?: Question;
};

export const clients: Client[] = [
  {
    name: "Nia",
    age: 17,
    says: "I had two jobs last year. My parents claim me as a dependent. Do I even need to be here?",
    papers: [
      { title: "W-2 from Starlight Cinema", kind: "form", lines: ["Box 1, wages: $5,400", "Box 2, federal tax withheld: $160"], tray: "income", why: "A W-2 shows wages, so it's income." },
      { title: "Birthday card from Grandma", kind: "photo", lines: ["“Happy 17th! Here's $50.”"], tray: "none", why: "A gift isn't income to the person who gets it." },
      { title: "W-2 from Page Turner Books", kind: "form", lines: ["Box 1, wages: $700", "Box 2, federal tax withheld: $0"], tray: "income", why: "Every job's W-2 counts, even a short one with nothing withheld." },
      { title: "Receipt for work shoes", kind: "receipt", lines: ["Black sneakers: $80"], tray: "none", why: "Employees can't take work shoes off their federal taxes." },
    ],
    income: 6_100,
    withheld: 160,
    ask: {
      line: "taxable",
      goal: "layers",
      text: "Nia earned $6,100, and her standard deduction covers all of it. How much of her pay is taxed?",
      choices: [
        { text: "$6,100", why: "The deduction comes off first, and it's bigger than her pay. None of it is taxed." },
        { text: "$0", why: "The deduction is bigger than her pay, so there's nothing left to tax.", best: true },
        { text: "$10,000", why: "That's how much of the deduction is left over. Taxable income stops at $0." },
      ],
    },
    stamps: [
      { text: "Bill: $160", why: "That $160 was already taken from her checks. Her tax is $0, so it all comes back." },
      { text: "Even: $0", why: "Her tax is $0, but $160 was already taken from her checks. She gets it back." },
      { text: "Refund: $160", why: "She owes $0 and already paid $160, so it all comes back. She only gets it because she filed.", best: true },
    ],
  },
  {
    name: "Marcus",
    age: 24,
    says: "I got a raise this year, and now I'm in the 12% bracket. Did the raise cost me money?",
    papers: [
      { title: "Screenshot from a stock app", kind: "message", lines: ["Your shares are up $900!", "You haven't sold any."], tray: "none", why: "A gain usually isn't reported until you sell." },
      { title: "W-2 from Harbor Hotel", kind: "form", lines: ["Box 1, wages: $38,092", "Box 2, federal tax withheld: $2,700"], tray: "income", why: "A W-2 shows wages, so it's income." },
      { title: "Rent receipts", kind: "receipt", lines: ["12 months: $9,600"], tray: "none", why: "Rent for your own home doesn't lower your federal tax." },
      { title: "Message from his bank", kind: "message", lines: ["You earned $8 of interest this year.", "That's under $10, so we won't send a form."], tray: "income", why: "Interest is income, even when it's too small for a form." },
    ],
    income: 38_100,
    withheld: 2_700,
    ask: {
      line: "tax",
      goal: "layers",
      text: "The 10% layer ends at $12,400, and the next layer is taxed at 12%. What's the tax on Marcus's $22,000?",
      choices: [
        { text: "$2,392: 10% of the first $12,400 and 12% of the other $9,600", why: "Each rate only touches its own layer. The raise left him with more money, not less.", best: true },
        { text: "$2,640: 12% of all $22,000", why: "Only the part above $12,400 is taxed at 12%. That's $1,240 plus $1,152, or $2,392." },
        { text: "$2,200: 10% of all $22,000", why: "The first $12,400 is taxed at 10%, but the rest is in the 12% layer. The total is $2,392." },
      ],
    },
    stamps: [
      { text: "Refund: $2,700", why: "$2,700 is all he paid in, and he really owed $2,392 of it. He gets back the extra $308." },
      { text: "Refund: $308", why: "He paid $2,700 and owed $2,392, so the extra $308 comes back.", best: true },
      { text: "Bill: $2,392", why: "He does owe $2,392 for the year, but he already paid $2,700 through his checks. He gets back $308." },
    ],
  },
  {
    name: "Rosa",
    age: 24,
    says: "I support myself and take a night class. Someone texted me about a refund, too!",
    papers: [
      { title: "W-2 from Greenway Dental", kind: "form", lines: ["Box 1, wages: $30,200", "Box 2, federal tax withheld: $900"], tray: "income", why: "A W-2 shows wages, so it's income." },
      { title: "Tuition form from her college", kind: "form", lines: ["She paid for a night class: $2,000"], tray: "saver", why: "College costs can earn a tax credit." },
      { title: "Text from “IRS Refunds”", kind: "message", lines: ["“You are owed $1,400! Reply with your Social Security number.”"], tray: "none", why: "It's a scam. The IRS won't text you out of the blue to ask for personal details." },
      { title: "Page from her notebook", kind: "photo", lines: ["Mowed lawns all summer", "Paid in cash: $300"], tray: "income", why: "Cash pay is income, even with no form. If she'd made $400 or more, she'd owe Social Security and Medicare tax on it too." },
    ],
    income: 30_500,
    credit: 400,
    withheld: 900,
    ask: {
      line: "credit",
      goal: "credit",
      text: "Rosa's class earns her a $400 credit. What does it do for her?",
      choices: [
        { text: "It takes $400 off her income, which saves her $48", why: "That's how a deduction works. A credit comes straight off the tax, so it saves the full $400." },
        { text: "It pays back everything she spent on the class", why: "The class cost $2,000, and the credit is $400. It comes straight off her tax." },
        { text: "It takes $400 off her tax", why: "A credit comes straight off the tax, so $400 of credit saves $400.", best: true },
      ],
    },
    stamps: [
      { text: "Bill: $180", why: "She owes $1,080 and $900 was already taken from her checks, so $180 is left to pay.", best: true },
      { text: "Refund: $180", why: "Her $1,080 of tax is more than the $900 she's paid, so she owes the other $180." },
      { text: "Bill: $1,080", why: "That's her tax for the whole year, and $900 of it is already paid. Only $180 is left." },
    ],
  },
  {
    name: "Theo",
    age: 30,
    says: "I drive a city bus, and I sold some stock last fall. I'm hoping for a big refund.",
    papers: [
      { title: "Student loan statement", kind: "form", lines: ["Interest you paid this year: $200"], tray: "saver", why: "Student loan interest can be a deduction, so it lowers his income." },
      { title: "W-2 from City Buses", kind: "form", lines: ["Box 1, wages: $46,000", "Box 2, federal tax withheld: $3,000"], tray: "income", why: "A W-2 shows wages, so it's income." },
      { title: "Stock sale form", kind: "form", lines: ["Bought in March: $1,000", "Sold in October: $1,600"], tray: "income", why: "He sold for more than he paid, so there's a gain to report." },
      { title: "Grocery receipts", kind: "receipt", lines: ["A year of food: $3,900"], tray: "none", why: "Everyday living costs don't lower your federal tax." },
    ],
    income: 46_600,
    interest: 200,
    withheld: 3_000,
    ask: {
      line: "income",
      goal: "sale",
      text: "Theo bought stock for $1,000 and sold it seven months later for $1,600. How much of that is income?",
      choices: [
        { text: "$1,600, taxed like his pay", why: "$1,000 of that was his own money coming back. Only the $600 gain counts." },
        { text: "$600, taxed like his pay", why: "Only the gain counts. He held the stock for less than a year, so it's taxed like pay.", best: true },
        { text: "$600, at the lower long-term rate", why: "The $600 is right, but the lower rate is for stock held more than a year. He held it for seven months." },
      ],
    },
    stamps: [
      { text: "Bill: $3,388", why: "That's his tax for the whole year, and $3,000 of it is already paid. Only $388 is left." },
      { text: "Refund: $3,000", why: "That's what he's paid so far. His tax is $3,388, so he owes the other $388." },
      { text: "Bill: $388", why: "He owes $3,388 and has paid $3,000. Nothing was withheld from his stock sale, which is part of why he's short.", best: true },
    ],
    after: {
      text: "“I don't have $388 right now. Should I wait and file when I do?”",
      choices: [
        { text: "Yes. Don't file until you can pay all of it.", why: "Waiting makes it worse. The penalty for filing late is usually much bigger than the one for paying late." },
        { text: "No. File by April 15, pay what you can, and ask the IRS for a payment plan.", why: "Filing on time avoids the bigger penalty, and a payment plan spreads out the rest. Interest still adds up until it's paid.", best: true },
        { text: "Ask for more time to file, so the bill is due later too.", why: "More time to file isn't more time to pay. The money is still due April 15." },
      ],
    },
  },
];
