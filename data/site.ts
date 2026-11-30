// ⚠️ SAMPLE CONTENT. Every name, metric and quote below is invented.
// Replace with real work before publishing (see README).

export const person = {
  name: "Nacho Dominguez",
  initials: "ND",
  headline: "Product designer. I design in Figma and build in the repo.",
  sub: "5+ years designing products. These days I prototype in code, work directly in repos, and set up AI workflows that get an idea in front of people before it becomes a ticket.",
  location: "Montevideo, UY · UTC-3",
  email: "hello@example.com",
  links: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "X", href: "https://x.com" },
  ],
};

export type Tag = "Figma" | "Code" | "AI";

export type Work = {
  slug: string;
  name: string;
  year: string;
  /** One line, result first. */
  result: string;
  /** The headline number shown big on the case study. */
  metric: { value: string; label: string };
  /** One line: what I did. */
  role: string;
  tags: Tag[];
  hue: number; // drives the placeholder art
  variant: "dashboard" | "mobile" | "flow" | "system";
  problem: string;
  decision: string;
  impact: string;
  owned: string[];
  rejected: string[];
  ai?: { ai: string; me: string };
};

export const works: Work[] = [
  {
    slug: "ledgerly",
    name: "Ledgerly",
    year: "2026",
    result: "Month-end close went from 9 days to 4.",
    metric: { value: "9 → 4", label: "days to close the books" },
    role: "Led design and built the working prototype that got the feature funded.",
    tags: ["Figma", "Code", "AI"],
    hue: 262,
    variant: "dashboard",
    problem:
      "Accountants reconciled by hand across five tabs. Every mismatch meant a spreadsheet and a Slack thread.",
    decision:
      "One reconciliation queue that proposes the match and shows its confidence. People confirm, they don't search.",
    impact:
      "Close time dropped by more than half in the pilot. Support tickets about mismatches fell by a third.",
    owned: [
      "The queue model and its empty, partial and conflict states",
      "A coded prototype running on real exports, used in every pilot session",
      "The confidence copy, written with three accountants",
    ],
    rejected: [
      "Auto-confirming high-confidence matches. Trust wasn't there yet",
      "A full-screen diff view. Too slow for the 200th row",
    ],
    ai: {
      ai: "Drafted match explanations and generated 400 messy test rows.",
      me: "Decided what a match is worth confirming, and wrote the rules the model follows.",
    },
  },
  {
    slug: "fieldnote",
    name: "Fieldnote",
    year: "2025",
    result: "Technicians close jobs 31% faster, even with no signal.",
    metric: { value: "31%", label: "faster job completion" },
    role: "Designed the offline-first flow and shipped the interaction layer in React Native.",
    tags: ["Figma", "Code"],
    hue: 18,
    variant: "mobile",
    problem:
      "Technicians lost notes in basements and elevator shafts. Re-entering a job took longer than the repair.",
    decision:
      "Everything works offline first. Sync is a quiet status, never a blocker or a modal.",
    impact:
      "Completion time fell 31% and lost-notes reports went to near zero after rollout.",
    owned: [
      "The offline state model, from airplane mode to conflict resolution",
      "Gesture and haptic details, built and tuned on a real device",
    ],
    rejected: ["A manual sync button", "Photo-first job entry. Gloves and cameras don't mix"],
  },
  {
    slug: "halo",
    name: "Halo Health",
    year: "2025",
    result: "Onboarding completion rose from 48% to 71%.",
    metric: { value: "48 → 71%", label: "onboarding completion" },
    role: "Redesigned the first-run flow and ran the A/B test end to end.",
    tags: ["Figma", "AI"],
    hue: 152,
    variant: "flow",
    problem:
      "Half of new patients quit before booking. The flow asked for everything up front.",
    decision:
      "Ask one thing per screen, defer the rest until it's needed, and book first, profile later.",
    impact:
      "Completion rose 23 points and the first booking happened a day earlier on average.",
    owned: [
      "The flow, the copy and the test plan",
      "A throwaway prototype in code to test timing before engineering touched it",
    ],
    rejected: ["A progress bar with a percentage. It highlighted how long it was"],
  },
  {
    slug: "orbit",
    name: "Orbit",
    year: "2024",
    result: "One component library now powers three products.",
    metric: { value: "3", label: "products on one system" },
    role: "Designed the system and wrote the first 40 components in the repo.",
    tags: ["Code", "Figma"],
    hue: 215,
    variant: "system",
    problem:
      "Three products, three button styles, and a design review that was mostly about spacing.",
    decision:
      "Components live in code first. Figma mirrors the repo, not the other way around.",
    impact:
      "Design reviews moved from spacing to behavior, and new screens ship with fewer one-off styles.",
    owned: [
      "Token architecture and the first 40 components",
      "The contribution guide engineers actually used",
    ],
    rejected: ["Theming per product. One system, one set of decisions"],
  },
];

export type LabItem = { date: string; name: string; note: string; type: string };

export const lab: LabItem[] = [
  { date: "Nov 2026", name: "Sorting inbox", note: "Triage email by intent with a small local model.", type: "Prototype" },
  { date: "Oct 2026", name: "tokens-diff", note: "CLI that diffs Figma variables against the repo.", type: "Tool" },
  { date: "Aug 2026", name: "Spec-to-PR", note: "Agent workflow that turns a design note into a draft pull request.", type: "Automation" },
  { date: "Jun 2026", name: "Easing playground", note: "Compare curves side by side, copy the CSS.", type: "Open source" },
  { date: "Mar 2026", name: "Cursor-less", note: "A command palette that never animates. On purpose.", type: "Experiment" },
];

export type Role = { years: string; title: string; org: string };

export const experience: Role[] = [
  { years: "2024 — Now", title: "Senior Product Designer", org: "Northwind" },
  { years: "2022 — 2024", title: "Product Designer", org: "Ledgerly" },
  { years: "2020 — 2022", title: "Product Designer", org: "Fieldnote" },
  { years: "2019 — 2020", title: "UI Designer", org: "Studio Ámbar" },
];

export const stack = ["Figma", "Claude Code", "Next.js", "GitHub", "Linear"];

export const about = [
  "I started as a product designer, drawing flows and handing specs to engineers. Somewhere along the way I got tired of describing things I could just build.",
  "Today I work directly in repos, prototype in code, and use AI agents for the boring parts so I can spend time on the decisions. The decisions are still mine.",
];

export const colophon =
  "Built with Next.js, Tailwind and Claude Code. Set in Geist. Placeholder content: all projects and numbers are invented.";
