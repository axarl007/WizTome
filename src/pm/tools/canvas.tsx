import { useState } from "react";
import { usePersisted } from "../storage";
import { Button, Select, TextArea, TextField, copyText, downloadText } from "../ui/kit";

interface CanvasState {
  name: string;
  persona: string;
  internal: string;
  external: string;
  action: string;
  bottleneck: string;
  reward: string;
  rewardType: string;
  investment: string;
  nextTrigger: string;
  habitMetric: string;
  benefitMetric: string;
  ethics: string;
  kill: string;
}

const empty: CanvasState = {
  name: "",
  persona: "",
  internal: "",
  external: "",
  action: "",
  bottleneck: "Brain cycles",
  reward: "",
  rewardType: "Hunt",
  investment: "",
  nextTrigger: "",
  habitMetric: "",
  benefitMetric: "",
  ethics: "",
  kill: "",
};

const example: CanvasState = {
  name: "Today at a glance (owner close-of-day)",
  persona: "Ravi: owner of two outlets, not on premises in the evening, reads on his phone after closing",
  internal: "Distrust and uncertainty when absent: “Did today go okay? Is anyone cutting corners?”",
  external: "Owned: a push at 10:45 pm (after closing) to the owner's phone only, in his preferred language. Never to the kitchen tablet.",
  action: "Tap → one screen, no login wall: today vs. same weekday last week, plus the single biggest driver",
  bottleneck: "Brain cycles",
  reward: "Hunt: the one driver of the difference in ₹ (stock-outs, slow prep, cancellations by staff), plus the best customer comment (Tribe)",
  rewardType: "Hunt",
  investment: "One tap: set tomorrow's target, or save a note (“raise batter prep on Fridays”)",
  nextTrigger: "Tomorrow's summary reports against the target and the note: “You beat Friday's target”",
  habitMetric: "% of owners who view the summary on ≥4 of 7 days, for 3 consecutive weeks",
  benefitMetric: "Stock-out minutes and staff cancellations per outlet (down), net payout per outlet vs. holdout (not down)",
  ethics: "Facilitator if the numbers reconcile to the rupee. No upsell on this screen. Instrument mutes and “wrong number” tickets.",
  kill: "Mute rate > 8% of recipients, or > 2% of summaries reported as wrong, or no lift in habitual share by day 42",
};

const FIELDS: { key: keyof CanvasState; label: string; hint?: string; rows?: number; phase: string }[] = [
  { key: "persona", label: "Who, and when", phase: "User", rows: 2 },
  { key: "internal", label: "Internal trigger (the feeling)", hint: "Backed by 5 Whys quotes from at least 3 partners", phase: "Trigger", rows: 2 },
  { key: "external", label: "External trigger (type, timing, device, language)", phase: "Trigger", rows: 2 },
  { key: "action", label: "Simplest action", phase: "Action", rows: 2 },
  { key: "reward", label: "Variable reward: what relieves the itch, and why it varies", phase: "Reward", rows: 2 },
  { key: "investment", label: "Investment: the small bit of work after the reward", phase: "Investment", rows: 2 },
  { key: "nextTrigger", label: "Next trigger it loads", phase: "Investment", rows: 2 },
  { key: "habitMetric", label: "Habit metric (at the behavior's natural frequency)", phase: "Measure" },
  { key: "benefitMetric", label: "Partner-benefit metric in ₹ (guardrail)", phase: "Measure", rows: 2 },
  { key: "ethics", label: "Manipulation check: quadrant, regret risks, dark patterns you won't use", phase: "Ethics", rows: 2 },
  { key: "kill", label: "Kill criteria (agreed before launch)", phase: "Ethics", rows: 2 },
];

export function canvasMd(st: CanvasState) {
  const line = (label: string, v: string) => `- **${label}:** ${v || "_(empty)_"}`;
  return [
    `## Hook Canvas: ${st.name || "Untitled"}`,
    line("Who and when", st.persona),
    "",
    "### Trigger",
    line("Internal", st.internal),
    line("External", st.external),
    "### Action",
    line("Simplest action", st.action),
    line("Scarcest resource", st.bottleneck),
    "### Variable reward",
    line(`Reward (${st.rewardType})`, st.reward),
    "### Investment",
    line("Investment", st.investment),
    line("Loads next trigger", st.nextTrigger),
    "### Measure & ethics",
    line("Habit metric", st.habitMetric),
    line("Partner-benefit metric", st.benefitMetric),
    line("Manipulation check", st.ethics),
    line("Kill criteria", st.kill),
  ].join("\n");
}

export function HookCanvasTool() {
  const [st, setSt] = usePersisted<CanvasState>("tool.hook-canvas", empty);
  const [copied, setCopied] = useState(false);
  const set = (p: Partial<CanvasState>) => setSt((s) => ({ ...s, ...p }));
  const filled = FIELDS.filter((f) => String(st[f.key]).trim()).length + (st.name.trim() ? 1 : 0);
  const total = FIELDS.length + 1;
  const pct = Math.round((filled / total) * 100);
  let lastPhase = "";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setSt(example)}>
          Load worked example
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setSt(empty)}>
          Clear
        </Button>
      </div>
      <TextField label="Bet name" value={st.name} onChange={(e) => set({ name: e.target.value })} placeholder="e.g. Today at a glance" />
      <div>
        <div className="mb-1 flex justify-between text-xs text-pm-ink-2">
          <span>Canvas completeness</span>
          <span className="tabular-nums">{pct}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--pm-series)_18%,transparent)]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-pm-series transition-[width] duration-300" style={{ width: `${pct}%` }} />
        </div>
      </div>
      {FIELDS.map((f) => {
        const header = f.phase !== lastPhase ? f.phase : null;
        lastPhase = f.phase;
        return (
          <div key={f.key}>
            {header && <p className="mt-2 mb-2 font-display text-2xl text-pm-ink">{header}</p>}
            <TextArea label={f.label} hint={f.hint} rows={f.rows ?? 1} value={String(st[f.key])} onChange={(e) => set({ [f.key]: e.target.value } as Partial<CanvasState>)} />
            {f.key === "action" && (
              <div className="mt-3">
                <Select
                  label="Scarcest resource at that moment"
                  value={st.bottleneck}
                  onChange={(v) => set({ bottleneck: v })}
                  options={["Time", "Money", "Physical effort", "Brain cycles", "Social deviance", "Non-routine"].map((v) => ({ value: v, label: v }))}
                />
              </div>
            )}
            {f.key === "reward" && (
              <div className="mt-3">
                <Select label="Main reward type" value={st.rewardType} onChange={(v) => set({ rewardType: v })} options={["Tribe", "Hunt", "Self"].map((v) => ({ value: v, label: v }))} />
              </div>
            )}
          </div>
        );
      })}
      <div className="flex flex-wrap gap-2 border-t border-pm-line pt-4">
        <Button
          variant="primary"
          onClick={async () => {
            setCopied(await copyText(canvasMd(st)));
            setTimeout(() => setCopied(false), 1500);
          }}
        >
          {copied ? "Copied" : "Copy as Markdown"}
        </Button>
        <Button onClick={() => downloadText(`hook-canvas-${(st.name || "untitled").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`, canvasMd(st))}>Download .md</Button>
      </div>
    </div>
  );
}
