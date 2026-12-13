import type { Block, Card, Confidence, QuizOption, Scenario, Tone, ToolId } from "../types";

export const h = (text: string): Block => ({ t: "h", text });
export const p = (text: string): Block => ({ t: "p", text });
export const ul = (...items: string[]): Block => ({ t: "list", items });
export const ol = (...items: string[]): Block => ({ t: "list", items, ordered: true });

export const note = (tone: Tone, title: string, text?: string, confidence?: Confidence): Block => ({
  t: "callout",
  tone,
  title,
  text,
  confidence,
});

export const noteList = (tone: Tone, title: string, items: string[], confidence?: Confidence): Block => ({
  t: "callout",
  tone,
  title,
  items,
  confidence,
});

export const table = (head: string[], ...rows: string[][]): Block => ({ t: "table", head, rows });

export const steps = (...items: [string, string][]): Block => ({
  t: "steps",
  items: items.map(([title, text]) => ({ title, text })),
});

export const compare = (leftLabel: string, left: string[], rightLabel: string, right: string[]): Block => ({
  t: "compare",
  left: { label: leftLabel, items: left },
  right: { label: rightLabel, items: right },
});

export const script = (title: string, ...lines: [string, string][]): Block => ({
  t: "script",
  title,
  lines: lines.map(([who, text]) => ({ who, text })),
});

export const tool = (id: ToolId): Block => ({ t: "tool", id });

export const opt = (verdict: QuizOption["verdict"], text: string, why: string): QuizOption => ({ verdict, text, why });

export const sc = (title: string, prompt: string, ...options: QuizOption[]): Scenario => ({ title, prompt, options });

export const card = (q: string, a: string): Card => ({ q, a });
