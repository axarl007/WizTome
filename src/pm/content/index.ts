import type { BookMeta, Module } from "../types";
import { startModule, synthesisModule } from "./start";
import { hookedModules } from "./hooked";
import { nrrModules } from "./nrr";

export const BOOKS: BookMeta[] = [
  {
    id: "start",
    title: "Start here",
    author: "",
    blurb: "How these two books apply, and don't, to a restaurant partner app and an IC PM's squad.",
  },
  {
    id: "hooked",
    title: "Hooked",
    author: "Nir Eyal",
    blurb: "How products build habits: trigger, action, variable reward, investment. Applied to restaurant partners, with the ethics a marketplace demands.",
  },
  {
    id: "nrr",
    title: "No Rules Rules",
    author: "Reed Hastings & Erin Meyer",
    blurb: "Netflix's culture of freedom and responsibility, translated for an IC PM running a squad's micro-culture in an Indian tech org.",
  },
  {
    id: "synthesis",
    title: "Put it together",
    author: "",
    blurb: "Run habit bets like an informed captain: one cycle that uses both books.",
  },
];

export const MODULES: Module[] = [startModule, ...hookedModules, ...nrrModules, synthesisModule];

export function getModule(id: string): Module | undefined {
  return MODULES.find((m) => m.id === id);
}

export function neighbours(id: string): { prev?: Module; next?: Module } {
  const i = MODULES.findIndex((m) => m.id === id);
  return { prev: i > 0 ? MODULES[i - 1] : undefined, next: i >= 0 && i < MODULES.length - 1 ? MODULES[i + 1] : undefined };
}

export function moduleLabel(m: Module): string {
  if (m.book === "hooked") return `Hooked · ${String(m.index).padStart(2, "0")}`;
  if (m.book === "nrr") return `No Rules Rules · ${String(m.index).padStart(2, "0")}`;
  if (m.book === "synthesis") return "Synthesis";
  return "Start here";
}

export interface PlanItem {
  id: string;
  text: string;
  link?: string;
  linkLabel?: string;
}

export interface PlanWeek {
  title: string;
  goal: string;
  items: PlanItem[];
}

export const PLAN: PlanWeek[] = [
  {
    title: "Week 1 · See clearly",
    goal: "Know which behaviors deserve a hook, and start the candor muscle with yourself.",
    items: [
      { id: "w1a", text: "Read “Read this first” and “Is a habit even the goal?”", link: "/pm/m/start", linkLabel: "Open" },
      { id: "w1b", text: "Plot your area's partner behaviors in the Habit Zone, using real frequency data", link: "/pm/tools/habit-zone", linkLabel: "Tool" },
      { id: "w1c", text: "Ask your EM and designer: “What's one thing I do that makes your job harder?” Act on one answer visibly.", link: "/pm/m/n-candor", linkLabel: "Candor" },
      { id: "w1d", text: "List every approval gate you hold. Remove one, and replace it with a written guideline.", link: "/pm/m/n-controls", linkLabel: "Controls" },
    ],
  },
  {
    title: "Week 2 · Go to the partners",
    goal: "Find real internal triggers and the scarcest resource at the moment of need.",
    items: [
      { id: "w2a", text: "Run 5 Whys with three partners (an owner, a manager, a cloud kitchen). Bring an engineer.", link: "/pm/tools/trigger-finder", linkLabel: "Tool" },
      { id: "w2b", text: "Spend one service shift (7–10 pm) at a partner's counter. Note every non-app tool they touch.", link: "/pm/m/h-opportunities", linkLabel: "Why" },
      { id: "w2c", text: "Run the Ability Audit on your area's key action for two personas", link: "/pm/tools/ability-audit", linkLabel: "Tool" },
      { id: "w2d", text: "Give one piece of 4A feedback you've been holding back", link: "/pm/tools/feedback-4a", linkLabel: "Tool" },
    ],
  },
  {
    title: "Week 3 · Write the bet",
    goal: "Turn what you found into one habit bet with an ethics check, and farm real dissent.",
    items: [
      { id: "w3a", text: "Fill the Hook Canvas for one bet", link: "/pm/tools/hook-canvas", linkLabel: "Tool" },
      { id: "w3b", text: "Run the Manipulation Matrix and define a partner-benefit metric in ₹", link: "/pm/tools/manipulation-matrix", linkLabel: "Tool" },
      { id: "w3c", text: "Collect −10 to +10 ratings. Talk to the lowest score in person.", link: "/pm/tools/dissent-farm", linkLabel: "Tool" },
      { id: "w3d", text: "Write a context brief for the squad instead of a detailed spec", link: "/pm/tools/context-control", linkLabel: "Tool" },
    ],
  },
  {
    title: "Week 4 · Test and learn",
    goal: "Ship a thin loop, measure it honestly, and close the loop out loud.",
    items: [
      { id: "w4a", text: "Compute the habitual share for your behavior and write one habit-path hypothesis", link: "/pm/tools/habit-test", linkLabel: "Tool" },
      { id: "w4b", text: "Launch a thin-loop experiment with a partner-benefit guardrail and pre-agreed kill criteria", link: "/pm/m/h-hook-model", linkLabel: "Why" },
      { id: "w4c", text: "Ask your manager the keeper test prompt", link: "/pm/m/n-keeper", linkLabel: "Script" },
      { id: "w4d", text: "Share a celebrate or sunshine memo, then pick the binding phase for the next cycle", link: "/pm/m/n-open-books", linkLabel: "Template" },
    ],
  },
];
