import type { FC } from "react";
import type { ToolId } from "../types";
import { readJSON } from "../storage";
import { go } from "../../router";
import {
  AbilityAuditTool,
  HabitTestTool,
  HabitZoneTool,
  ManipulationMatrixTool,
  RewardMapperTool,
  TriggerFinderTool,
  abilityDefault,
  abilityMd,
  habitTestDefault,
  habitTestMd,
  habitZoneMd,
  matrixDefault,
  matrixMd,
  rewardDefault,
  rewardMd,
  triggerDefault,
  triggerMd,
  zoneDefault,
} from "./hookedTools";
import { ContextControlTool, DissentFarmTool, Feedback4ATool, ctxDefault, ctxMd, dissentDefault, dissentMd, feedbackDefault, feedbackMd } from "./nrrTools";
import { HookCanvasTool, canvasMd } from "./canvas";

export interface ToolDef {
  id: ToolId;
  title: string;
  book: "hooked" | "nrr" | "synthesis";
  blurb: string;
  moduleId: string;
  Component: FC;
  /** Markdown export of the saved state, or null if never touched. */
  md: () => string | null;
}

function saved<T>(id: ToolId, fallback: T, fmt: (s: T) => string): () => string | null {
  return () => {
    const raw = window.localStorage.getItem(`wt.pm.tool.${id}`);
    if (raw === null) return null;
    return fmt(readJSON(`tool.${id}`, fallback));
  };
}

export const TOOLS: ToolDef[] = [
  {
    id: "habit-zone",
    title: "Habit Zone plotter",
    book: "hooked",
    blurb: "Plot partner behaviors by frequency and perceived utility. Find the ones worth a hook, and the ones to automate.",
    moduleId: "h-habit-zone",
    Component: HabitZoneTool,
    md: saved("habit-zone", zoneDefault, habitZoneMd),
  },
  {
    id: "trigger-finder",
    title: "Trigger Finder (5 Whys)",
    book: "hooked",
    blurb: "Get from an observed task to the feeling underneath it, then time the external trigger.",
    moduleId: "h-triggers",
    Component: TriggerFinderTool,
    md: saved("trigger-finder", triggerDefault, triggerMd),
  },
  {
    id: "ability-audit",
    title: "Ability Audit + action line",
    book: "hooked",
    blurb: "Find the scarcest resource for one action and persona, and see whether a trigger would land.",
    moduleId: "h-action",
    Component: AbilityAuditTool,
    md: saved("ability-audit", abilityDefault, abilityMd),
  },
  {
    id: "reward-mapper",
    title: "Reward Mapper",
    book: "hooked",
    blurb: "Classify rewards as tribe, hunt or self, and catch the ones that are trivia or gambling.",
    moduleId: "h-reward",
    Component: RewardMapperTool,
    md: saved("reward-mapper", rewardDefault, rewardMd),
  },
  {
    id: "manipulation-matrix",
    title: "Manipulation Matrix",
    book: "hooked",
    blurb: "Facilitator or Dealer? Answer the partner-app version of Eyal's two questions, plus the regret test.",
    moduleId: "h-ethics",
    Component: ManipulationMatrixTool,
    md: saved("manipulation-matrix", matrixDefault, matrixMd),
  },
  {
    id: "habit-test",
    title: "Habit Test SQL",
    book: "hooked",
    blurb: "Generate SQL sketches to identify habitual partners, codify the habit path, and read out the experiment.",
    moduleId: "h-habit-testing",
    Component: HabitTestTool,
    md: saved("habit-test", habitTestDefault, habitTestMd),
  },
  {
    id: "feedback-4a",
    title: "4A Feedback builder",
    book: "nrr",
    blurb: "Draft feedback that's specific and actionable, with a linter for absolutes, labels and downgraders.",
    moduleId: "n-candor",
    Component: Feedback4ATool,
    md: saved("feedback-4a", feedbackDefault, feedbackMd),
  },
  {
    id: "dissent-farm",
    title: "Dissent Farm (−10 to +10)",
    book: "nrr",
    blurb: "Run a decision as informed captain: collect ratings, find the skeptic, decide, then celebrate or sunshine.",
    moduleId: "n-captain",
    Component: DissentFarmTool,
    md: saved("dissent-farm", dissentDefault, dissentMd),
  },
  {
    id: "context-control",
    title: "Context vs Control",
    book: "nrr",
    blurb: "Decide where to give context and where to keep approvals, then write the context brief.",
    moduleId: "n-context",
    Component: ContextControlTool,
    md: saved("context-control", ctxDefault, ctxMd),
  },
  {
    id: "hook-canvas",
    title: "Hook Canvas",
    book: "synthesis",
    blurb: "The capstone: one habit bet on one page, with the ethics check and kill criteria. Export as Markdown.",
    moduleId: "synthesis",
    Component: HookCanvasTool,
    md: () => {
      const raw = window.localStorage.getItem("wt.pm.tool.hook-canvas");
      return raw === null ? null : canvasMd(JSON.parse(raw));
    },
  },
];

export function getTool(id: string) {
  return TOOLS.find((t) => t.id === id);
}

/** A tool embedded inside a module page. */
export function ToolEmbed({ id }: { id: ToolId }) {
  const t = getTool(id);
  if (!t) return null;
  const C = t.Component;
  return (
    <section className="my-8 overflow-hidden rounded-3xl border-2 border-pm-ink/80 bg-pm-surface" aria-label={`Tool: ${t.title}`}>
      <header className="flex items-center justify-between gap-3 border-b border-pm-line bg-pm-surface-2 px-4 py-3 sm:px-5">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-pm-ink-2">Try it · saved on this device</p>
          <p className="font-display text-2xl leading-tight text-pm-ink">{t.title}</p>
        </div>
        <button type="button" onClick={() => go(`/pm/tools/${t.id}`)} className="pm-press shrink-0 rounded-lg px-2 py-1 text-sm font-semibold text-pm-ink-2 hover:text-pm-ink">
          Full screen ↗
        </button>
      </header>
      <div className="p-4 sm:p-5">
        <C />
      </div>
    </section>
  );
}
