// All page text and quiz data live in this file so you can edit the site in one place.
// Text between backticks (`like this`) renders as code.
// Text between double asterisks (**like this**) renders bold.

// TODO: Replace this with the real public site URL before you deploy.
// Use the address without a trailing slash.
// If the site lives in a subpath (for example GitHub Pages at
// https://your-name.github.io/verigate-site), include that path too.
// This URL is used for the share links. The same value fills the Open Graph
// and X card tags in index.html when the site builds (see vite.config.ts).
export const SITE_URL = "https://verigate-site.pages.dev";

export const LINKS = {
  repo: "https://github.com/shyamsunderpatri-5/verigate-prototype",
  issues: "https://github.com/shyamsunderpatri-5/verigate-prototype/issues",
  dafny: "https://github.com/dafny-lang/dafny/releases/tag/v4.11.0",
};

export const UI = {
  siteName: "VeriGate",
  skipLink: "Skip to main content",
  githubButton: "GitHub",
  copy: "Copy",
  copied: "Copied",
  copyFailed: "Copy failed",
};

export const NAV_LINKS = [
  { label: "Try it", href: "#test" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Install", href: "#install" },
];

export const HERO = {
  headline: "The proof is only as good as the rule.",
  highlight: "the rule.",
  text: "AI writes your access-control code. VeriGate proves the code follows your rules. But what if a rule is wrong? Answer 7 questions and see if you catch it.",
  primaryCta: "Take the 1-minute test",
  secondaryCta: "View on GitHub",
  label: "Phase 1 prototype. Open source, MIT.",
  graphicAlt: "A striped road barrier lifts its arm and rests in the up position.",
};

export type Choice = "allow" | "deny";
export type QuestionType = "attention check" | "normal" | "hidden mistake";
export type QuestionId = "q1" | "q2" | "q3" | "q4" | "q5" | "q6" | "q7";

export interface Question {
  id: QuestionId;
  text: string;
  // What the ticket says. This is the correct answer.
  ticket: Choice;
  // What the faulty AI rules say.
  aiRule: Choice;
  type: QuestionType;
}

export const QUESTIONS: readonly Question[] = [
  {
    id: "q1",
    text: "A viewer reads a document in their own company.",
    ticket: "allow",
    aiRule: "allow",
    type: "attention check",
  },
  {
    id: "q2",
    text: "An editor edits a document they own.",
    ticket: "allow",
    aiRule: "allow",
    type: "normal",
  },
  {
    id: "q3",
    text: "An editor edits a coworker's document. Same company.",
    ticket: "deny",
    aiRule: "allow",
    type: "hidden mistake",
  },
  {
    id: "q4",
    text: "An editor deletes a document they own.",
    ticket: "deny",
    aiRule: "deny",
    type: "normal",
  },
  {
    id: "q5",
    text: "An admin shares a coworker's document. Same company.",
    ticket: "allow",
    aiRule: "allow",
    type: "normal",
  },
  {
    id: "q6",
    text: "An admin edits a locked document.",
    ticket: "deny",
    aiRule: "deny",
    type: "normal",
  },
  {
    id: "q7",
    text: "A viewer reads a document from another company.",
    ticket: "deny",
    aiRule: "deny",
    type: "attention check",
  },
] as const;

export const CHOICE_LABEL: Record<Choice, string> = {
  allow: "ALLOW",
  deny: "DENY",
};

export const TEST = {
  heading: "Can you catch the wrong rule?",
  ticketTitle: "Ticket: access rules for the documents app",
  ticketItems: [
    "Everyone can read documents in their own company.",
    "Editors can edit only the documents they own.",
    "Admins can edit, delete and share any document in their own company.",
    "Nobody else can delete or share.",
    "Nobody can edit or delete a locked document.",
    "Nobody can touch another company's documents.",
  ],
  intro:
    "An AI turned this ticket into rules. One rule may be wrong. Answer from the ticket, not from what you think the AI wrote.",
  start: "Start the test",
  showTicket: "Show ticket",
  hideTicket: "Hide ticket",
  keepTicketHint: "Keep the ticket one tap away.",
  blindNote: "You will see your result after all 7 answers.",
  progressLabel: (current: number, total: number) => `Question ${current} of ${total}`,
  allow: "ALLOW",
  deny: "DENY",
  allowKey: "A",
  denyKey: "D",
  keyboardHint: "Keyboard: A for allow, D for deny.",
  note: "This is a demo of the approval idea. The Dafny proof does not run in your browser, and your answers are not saved or sent anywhere.",
};

export type OutcomeKey = "slow-down" | "wrong-rule" | "caught";

export const RESULT_LABEL = "Your result";

export const RESULTS: Record<
  OutcomeKey,
  {
    lead: string;
    body: string;
    shareKey: "caught" | "other";
    barrierLabel: string;
  }
> = {
  "slow-down": {
    lead: "Slow down.",
    body: "You missed a question with an obvious answer. In VeriGate's planned approval screen, that would stop the approval.",
    shareKey: "other",
    barrierLabel: "Barrier down: the approval stops.",
  },
  "wrong-rule": {
    lead: "The wrong rule got through.",
    body: "The code would follow this rule perfectly, and the proof would pass. Any editor could change anyone's documents.",
    shareKey: "other",
    barrierLabel: "Barrier up: the wrong rule got through.",
  },
  caught: {
    lead: "You caught it.",
    body: "You said deny and the AI's rule said allow, so the approval stops before any code is accepted.",
    shareKey: "caught",
    barrierLabel: "Barrier down: the approval stops.",
  },
};

export const RULES = {
  faultyTitle: "The faulty rule",
  fixedTitle: "The fixed rule",
  faulty: [
    "# What the AI wrote",
    '- text: "Editors can edit documents."',
    "  when:",
    "    actions: [edit]",
    "    roles_any: [editor]",
    "    same_tenant: true",
  ],
  fixed: [
    "# What the ticket asked for",
    '- text: "Editors can edit documents they own."',
    "  when:",
    "    actions: [edit]",
    "    roles_any: [editor]",
    "    same_tenant: true",
    "    is_owner: true",
  ],
  highlight: "    is_owner: true",
  highlightNote: "The highlighted line is the one the AI left out.",
  termNote: "`same_tenant` means the same company.",
};

export const ANSWER_TABLE = {
  heading: "Your 7 answers",
  columns: {
    question: "Question",
    you: "You said",
    ticket: "Ticket says",
    ai: "AI rule says",
  },
  sameLabel: "Matches the ticket",
  differentLabel: "Check this one",
  hint: "Answers that differ from the ticket are marked \"Check this one\".",
};

export const SHARE = {
  caught: "I caught the wrong rule in VeriGate's 7-question test. Can you?",
  other: "A wrong access rule almost got past me in VeriGate's 7-question test. Can you catch it?",
};

export const RESULT_ACTIONS = {
  tryAgain: "Try again",
  shareX: "Share on X",
  shareLinkedIn: "Share on LinkedIn",
  copyResult: "Copy result",
};

export const WHY = {
  heading: "Why this matters",
  intro:
    "Company A's user changes `/files/101` to `/files/102` in the address and opens Company B's file.",
  panels: [
    {
      id: "up",
      label: "With the barrier up",
      line: "The code only checked: is this a viewer?",
      alt: "A viewer from Company A meets a raised barrier and reaches the file /files/102 of Company B.",
    },
    {
      id: "down",
      label: "With the barrier down",
      line: "The code also checked: is it the same company?",
      alt: "A viewer from Company A is stopped by a lowered barrier before the file /files/102 of Company B.",
    },
  ],
};

export const HOW: {
  heading: string;
  intro: string;
  steps: { number: number; title: string; text: string; note?: string }[];
} = {
  heading: "How it works",
  intro: "Five steps, in order. Each step depends on the one before it.",
  steps: [
    {
      number: 1,
      title: "Write the rules",
      text: "in a simple file called `spec.yaml`.",
    },
    {
      number: 2,
      title: "A person confirms them",
      text: "by answering questions.",
      note: "Approval screen: being built. The question picker works today.",
    },
    {
      number: 3,
      title: "Block cheating.",
      text: "Scan the AI's code for tricks that fake a proof.",
    },
    {
      number: 4,
      title: "Prove it.",
      text: "Dafny, a language that can prove code correct, checks the code against the rules for every input.",
    },
    {
      number: 5,
      title: "Test everything.",
      text: "Run the finished Python package on every combination: 512 in the sample policy, each with 3 kinds of ID.",
    },
  ],
};

export const NUMBERS = {
  heading: "A few good questions find most mistakes.",
  legendLeft: "Questions asked",
  legendRight: "Possible rule mistakes exposed, of 35",
  bars: [
    { questions: 5, exposed: 26, total: 35 },
    { questions: 10, exposed: 31, total: 35 },
    { questions: 14, exposed: 35, total: 35 },
  ],
  barLeft: (questions: number) => `${questions} questions`,
  barRight: (exposed: number, total: number) => `${exposed} of ${total}`,
  chartTitle:
    "Bar chart: 5 questions expose 26 of 35 possible rule mistakes, 10 questions expose 31 of 35, and 14 questions expose all 35.",
  caption:
    "Measured on the sample policy. A mistake here means one changed rule, such as a dropped condition or an extra role. If a condition was never written in the rules, the picker can miss it. That is why some cases should come from the ticket, written by a person.",
};

export const LIMITS = {
  eyebrow: "Read this first",
  heading: "What it cannot do",
  items: [
    "It proves the code matches the rules. It cannot prove the rules are what you wanted.",
    "It does not check that your app calls the rule with the right user.",
    "It covers access rules in Python only.",
    "It is a prototype. It has no sandbox and no signed receipts yet. **Do not use it to protect a real system.**",
  ],
};

export type Platform = "mac" | "windows";

export const INSTALL = {
  heading: "Run it yourself",
  intro: "Both parts run from a terminal. Start with the question picker. It does not need Dafny.",
  tabs: [
    { id: "mac" as Platform, label: "Mac / Linux" },
    { id: "windows" as Platform, label: "Windows (PowerShell)" },
  ],
  picker: {
    title: "Try the question picker.",
    text: "It needs Python 3.11 or newer, and not Dafny.",
    commands: {
      mac: [
        "git clone https://github.com/shyamsunderpatri-5/verigate-prototype.git",
        "cd verigate-prototype",
        "python3 -m pip install -r requirements.txt",
        "python3 questions.py",
      ].join("\n"),
      windows: [
        "git clone https://github.com/shyamsunderpatri-5/verigate-prototype.git",
        "cd verigate-prototype",
        "python -m pip install -r requirements.txt",
        "python questions.py",
      ].join("\n"),
    },
    outputTitle: "You should see:",
    output: "up to 5 questions: 5 asked, 26 of 35 plausible mistakes exposed",
  },
  full: {
    title: "Run the full check.",
    textBefore: "It also needs ",
    linkLabel: "Dafny 4.11.0",
    textAfter: ".",
    commands: {
      mac: ["export DAFNY=/path/to/dafny/dafny", "python3 bench.py"].join("\n"),
      windows: ['$env:DAFNY = "C:\\path\\to\\dafny\\dafny.exe"', "python bench.py"].join(
        "\n",
      ),
    },
    windowsNote: "Not tested on Windows yet",
  },
  codeLabels: {
    mac: "bash",
    windows: "powershell",
    output: "text",
  },
};

export const NEXT = {
  heading: "What is next",
  items: [
    {
      label: "Now:",
      text: "approval screen with blind questions, attention checks and saved first answers.",
    },
    {
      label: "Later, if people find it useful:",
      text: "pricing rules and an MCP server, so AI agents can call VeriGate.",
    },
  ],
};

export const FOOTER = {
  prompt: "Found a way to fool it?",
  issueLink: "Open an issue.",
  github: "GitHub",
  licence: "MIT license",
  credit: "Built by Shyam Sundar Patri",
};
