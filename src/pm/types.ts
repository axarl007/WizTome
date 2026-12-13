export type BookId = "start" | "hooked" | "nrr" | "synthesis";

export type ToolId =
  | "habit-zone"
  | "trigger-finder"
  | "ability-audit"
  | "reward-mapper"
  | "manipulation-matrix"
  | "habit-test"
  | "hook-canvas"
  | "feedback-4a"
  | "dissent-farm"
  | "context-control";

/** How sure we are about a claim. Shown as a tag on evidence callouts. */
export type Confidence = "Certain" | "Likely" | "Contested" | "Guessing";

export type Tone =
  | "truth" // the uncomfortable truth
  | "mistake" // what most PMs get wrong
  | "evidence" // evidence check on the book's claim
  | "partner" // applied to the restaurant partner app
  | "culture" // Indian-office / culture calibration
  | "ic" // what an IC PM can and can't do
  | "tip";

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "list"; items: string[]; ordered?: boolean }
  | {
      t: "callout";
      tone: Tone;
      title: string;
      text?: string;
      items?: string[];
      confidence?: Confidence;
    }
  | {
      t: "compare";
      left: { label: string; items: string[] };
      right: { label: string; items: string[] };
    }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "script"; title: string; lines: { who: string; text: string }[] }
  | { t: "steps"; items: { title: string; text: string }[] }
  | { t: "tool"; id: ToolId };

export interface QuizOption {
  text: string;
  verdict: "best" | "partial" | "wrong";
  why: string;
}

export interface Scenario {
  title: string;
  prompt: string;
  options: QuizOption[];
}

export interface Card {
  q: string;
  a: string;
}

export interface Module {
  id: string;
  book: BookId;
  /** Position within its book, used for "Hooked · 03" style labels. */
  index: number;
  title: string;
  /** Short label for navigation. */
  short: string;
  thesis: string;
  minutes: number;
  blocks: Block[];
  quiz: Scenario[];
  cards: Card[];
  reflect: string[];
  actions: string[];
}

export interface BookMeta {
  id: BookId;
  title: string;
  author: string;
  blurb: string;
}
