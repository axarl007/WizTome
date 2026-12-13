import { useState } from "react";
import { usePersisted } from "../storage";
import { Button, Check, Pill, Range, Segmented, Select, TextArea, TextField, copyText } from "../ui/kit";
import { BORDER_T, FREQ_LABELS, FoggChart, HabitZoneChart, ACTION_LINE_K, ZONE_T, zoneScore } from "./charts";

export const uid = () => Math.random().toString(36).slice(2, 9);

/* =========================== Habit Zone =========================== */

interface ZoneItem {
  id: string;
  label: string;
  freq: number;
  utility: number;
  obligatory: boolean;
}
interface ZoneState {
  items: ZoneItem[];
}

export const zoneDefault: ZoneState = {
  items: [
    { id: "a", label: "Accept & prepare orders", freq: 5, utility: 10, obligatory: true },
    { id: "b", label: "Check how today is going", freq: 4, utility: 6, obligatory: false },
    { id: "c", label: "Mark item out of stock", freq: 3, utility: 7, obligatory: false },
    { id: "d", label: "Reply to reviews", freq: 2, utility: 4, obligatory: false },
    { id: "e", label: "Review ads / offers results", freq: 2, utility: 5, obligatory: false },
    { id: "f", label: "Update menu & photos", freq: 1, utility: 6, obligatory: false },
    { id: "g", label: "Download invoices / payouts", freq: 1, utility: 4, obligatory: false },
  ],
};

export function zoneVerdict(it: ZoneItem): { tone: "good" | "warn" | "bad" | "neutral"; short: string; text: string } {
  const s = zoneScore(it.freq, it.utility);
  if (it.obligatory)
    return { tone: "neutral", short: "Obligatory", text: "The platform already triggers this. Remove friction; don't design a hook." };
  if (s >= ZONE_T) return { tone: "good", short: "In the zone", text: "Candidate for a full Hook. Find the internal trigger next." };
  if (s >= BORDER_T)
    return {
      tone: "warn",
      short: "Borderline",
      text:
        it.freq <= 2
          ? "Frequency is the gap. Attach it to a routine that already recurs, or accept that it won't be a habit."
          : "Utility is the gap. Make the output decision-grade and prove it with the partner's own data.",
    };
  return { tone: "bad", short: "Outside", text: "Don't build a habit. Automate it, use defaults, or prompt at the right event." };
}

export function HabitZoneTool() {
  const [st, setSt] = usePersisted<ZoneState>("tool.habit-zone", zoneDefault);
  const update = (id: string, patch: Partial<ZoneItem>) =>
    setSt((s) => ({ items: s.items.map((it) => (it.id === id ? { ...it, ...patch } : it)) }));
  const points = st.items.map((it, i) => ({ id: it.id, n: i + 1, label: it.label, freq: it.freq, utility: it.utility, verdict: zoneVerdict(it).text }));
  return (
    <div className="space-y-4">
      <HabitZoneChart points={points} />
      <p className="text-sm text-pm-ink-2">
        Hover or tab to a dot for details. Edit the behaviors below, using real frequency data where you have it. The boundary is illustrative: what matters is where each behavior sits <em>relative to the others</em>.
      </p>
      <ol className="space-y-3">
        {st.items.map((it, i) => {
          const v = zoneVerdict(it);
          return (
            <li key={it.id} className="rounded-xl border border-pm-line bg-pm-bg p-3">
              <div className="flex items-start gap-2">
                <span className="mt-2.5 w-5 shrink-0 text-sm font-bold tabular-nums text-pm-ink-2">{i + 1}</span>
                <div className="min-w-0 flex-1 space-y-3">
                  <TextField aria-label={`Behavior ${i + 1}`} value={it.label} onChange={(e) => update(it.id, { label: e.target.value })} />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Select
                      label="Natural frequency"
                      value={String(it.freq)}
                      onChange={(v) => update(it.id, { freq: Number(v) })}
                      options={FREQ_LABELS.map((l, f) => ({ value: String(f), label: l }))}
                    />
                    <Range label="Perceived utility" value={it.utility} min={1} max={10} onChange={(v) => update(it.id, { utility: v })} left="nice to have" right="painkiller" />
                  </div>
                  <Check checked={it.obligatory} onChange={(v) => update(it.id, { obligatory: v })}>
                    Obligatory: triggered by the platform or penalties
                  </Check>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <Pill tone={v.tone}>{v.short}</Pill>
                    <span className="text-pm-ink/85">{v.text}</span>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${it.label}`}
                  onClick={() => setSt((s) => ({ items: s.items.filter((x) => x.id !== it.id) }))}
                  className="pm-press flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-pm-ink-2 hover:bg-pm-surface-2 hover:text-pm-bad"
                >
                  ✕
                </button>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => setSt((s) => ({ items: [...s.items, { id: uid(), label: "New behavior", freq: 2, utility: 5, obligatory: false }] }))}>+ Add behavior</Button>
        <Button variant="ghost" onClick={() => setSt(zoneDefault)}>
          Reset to example
        </Button>
      </div>
    </div>
  );
}

export function habitZoneMd(st: ZoneState) {
  return [
    "| # | Behavior | Frequency | Utility | Verdict |",
    "|---|---|---|---|---|",
    ...st.items.map((it, i) => `| ${i + 1} | ${it.label} | ${FREQ_LABELS[it.freq]} | ${it.utility}/10 | ${zoneVerdict(it).short}: ${zoneVerdict(it).text} |`),
  ].join("\n");
}

/* =========================== Trigger Finder =========================== */

interface TriggerState {
  persona: string;
  situation: string;
  behavior: string;
  whys: string[];
  emotion: string;
  relief: string;
  timing: string;
  device: string;
}

export const triggerDefault: TriggerState = {
  persona: "Owner (not on premises)",
  situation: "drives home after closing",
  behavior: "opens the app to check the day",
  whys: ["", "", "", "", ""],
  emotion: "Distrust when absent",
  relief: "reconciles the day: cancellations by staff, refunds and anomalies flagged",
  timing: "After closing",
  device: "Owner's phone",
};

const EMOTIONS = [
  "Worry about money",
  "Distrust when absent",
  "Fear of penalties / cancellations",
  "Uncertainty about performance",
  "Indecision about what to change",
  "Frustration: something's broken",
  "Hurt / helplessness (bad review)",
  "Boredom in the lull",
  "Pride / curiosity",
];
const TIMINGS = ["Prep (8–11 am)", "Lunch rush (12–3 pm)", "Lull (3–6 pm)", "Dinner rush (7–11 pm)", "After closing", "Payout day", "Event-driven (when X happens)"];
const DEVICES = ["Owner's phone", "Kitchen / counter tablet", "Manager's phone"];
const FEELING_WORDS = /(afraid|fear|worr|scar|anx|trust|cheat|lose|loss|angry|frustrat|hurt|ashamed|embarrass|stress|tens|bored|lonely|confus|unsure|doubt|panic|nervous|guilt|proud|happy|relief|डर|चिंता)/i;

export function triggerWarnings(st: TriggerState): string[] {
  const w: string[] = [];
  const filled = st.whys.filter((x) => x.trim()).length;
  if (filled < 3) w.push(`You've asked ${filled} of 5 whys. Keep going until the answer is a feeling, not a task.`);
  const last = [...st.whys].reverse().find((x) => x.trim()) ?? "";
  if (filled >= 3 && !FEELING_WORDS.test(last)) w.push("Your last why still reads like a task. Did the person's tone change? If not, ask one more why.");
  if (st.device === "Kitchen / counter tablet" && !/penalt|cancell|broken/i.test(st.emotion))
    w.push("The kitchen tablet should carry operational triggers only. Move this to the owner's or manager's phone.");
  if (/rush/i.test(st.timing) && st.device !== "Kitchen / counter tablet")
    w.push("Rush windows: the partner can't act on non-urgent triggers then. Try the lull, or after closing.");
  if (/rush/i.test(st.timing) && st.device === "Kitchen / counter tablet" && !/penalt|cancell/i.test(st.emotion))
    w.push("A non-operational trigger during the rush trains staff to ignore the tablet, including the order alerts.");
  return w;
}

export function triggerStatement(st: TriggerState) {
  return `When the ${st.persona.toLowerCase()} ${st.situation || "[situation]"} and feels **${st.emotion.toLowerCase()}**, they ${st.behavior || "[behavior]"}. Our product should be the first thing they reach for, because it ${st.relief || "[what relieves the feeling]"}.`;
}

export function TriggerFinderTool() {
  const [st, setSt] = usePersisted<TriggerState>("tool.trigger-finder", triggerDefault);
  const set = (patch: Partial<TriggerState>) => setSt((s) => ({ ...s, ...patch }));
  const warnings = triggerWarnings(st);
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Select
          label="Persona"
          value={st.persona}
          onChange={(v) => set({ persona: v })}
          options={["Owner (not on premises)", "Counter manager on shift", "Cloud-kitchen operator", "New partner (first month)"].map((v) => ({ value: v, label: v }))}
        />
        <TextField label="Situation (when / where)" value={st.situation} onChange={(e) => set({ situation: e.target.value })} placeholder="drives home after closing" />
      </div>
      <TextField label="Observed behavior" value={st.behavior} onChange={(e) => set({ behavior: e.target.value })} placeholder="opens the app to check the day" />
      <div className="space-y-2">
        <p className="text-sm font-semibold text-pm-ink">5 Whys: write their words, not your interpretation</p>
        {st.whys.map((w, i) => (
          <TextField
            key={i}
            aria-label={`Why ${i + 1}`}
            placeholder={`Why #${i + 1}…`}
            value={w}
            onChange={(e) => set({ whys: st.whys.map((x, j) => (j === i ? e.target.value : x)) })}
          />
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Select label="The feeling (internal trigger)" value={st.emotion} onChange={(v) => set({ emotion: v })} options={EMOTIONS.map((v) => ({ value: v, label: v }))} />
        <TextField label="What would relieve it" value={st.relief} onChange={(e) => set({ relief: e.target.value })} />
        <Select label="External trigger timing" value={st.timing} onChange={(v) => set({ timing: v })} options={TIMINGS.map((v) => ({ value: v, label: v }))} />
        <Select label="Delivered to" value={st.device} onChange={(v) => set({ device: v })} options={DEVICES.map((v) => ({ value: v, label: v }))} />
      </div>
      <div className="rounded-xl bg-pm-surface-2 p-4">
        <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-pm-ink-2">Trigger statement</p>
        <p className="mt-1 text-[15.5px] leading-relaxed text-pm-ink" dangerouslySetInnerHTML={{ __html: escapeBold(triggerStatement(st)) }} />
        <p className="mt-2 text-sm text-pm-ink-2">
          Validation bar: the same feeling shows up in at least 3 of 5 interviews, in the partner's own words.
        </p>
      </div>
      {warnings.length > 0 && (
        <ul className="space-y-1.5 text-sm">
          {warnings.map((w) => (
            <li key={w} className="flex gap-2 text-pm-warn">
              <span aria-hidden>⚠</span>
              <span className="text-pm-ink/90">{w}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Escape user text, then render **bold**. */
export function escapeBold(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

export function triggerMd(st: TriggerState) {
  return [
    `**Trigger statement:** ${triggerStatement(st)}`,
    "",
    `- Timing: ${st.timing} · Device: ${st.device}`,
    ...st.whys.filter((w) => w.trim()).map((w, i) => `- Why ${i + 1}: ${w}`),
  ].join("\n");
}

/* =========================== Ability Audit =========================== */

const FACTORS = [
  { key: "time", label: "Time", fix: "Cut steps. Pre-fill, act straight from the notification, or embed it in the order flow." },
  { key: "money", label: "Money", fix: "Remove upfront cost: show the expected ₹ return before the ₹ spend, offer small trial budgets, let it be paid from the payout." },
  { key: "physical", label: "Physical effort", fix: "One hand, big targets, long-press, voice. It has to work with wet hands on a counter tablet." },
  { key: "brain", label: "Brain cycles", fix: "Plain words in the partner's language, no jargon (CPC, ROI), a recommended default, one worked example." },
  { key: "social", label: "Social deviance", fix: "Show what similar restaurants nearby do, so the behavior reads as normal." },
  { key: "routine", label: "Non-routine", fix: "Attach it to an existing routine: opening, end of the rush, closing, payout day." },
] as const;
type FactorKey = (typeof FACTORS)[number]["key"];

interface AbilityState {
  action: string;
  persona: string;
  costs: Record<FactorKey, number>;
  motivation: number;
}

export const abilityDefault: AbilityState = {
  action: "Create a discount offer",
  persona: "Owner, at night on his phone",
  costs: { time: 4, money: 3, physical: 1, brain: 5, social: 2, routine: 3 },
  motivation: 5,
};

/** Ability is dominated by the scarcest resource, with a small penalty for every other non-trivial cost. */
export function abilityScore(costs: Record<FactorKey, number>) {
  const vals = Object.values(costs);
  const max = Math.max(...vals);
  const rest = vals.reduce((a, b) => a + (b - 1), 0) - (max - 1);
  return Math.max(0.5, Math.min(10, 10 - 2 * (max - 1) - 0.35 * rest));
}

export function AbilityAuditTool() {
  const [st, setSt] = usePersisted<AbilityState>("tool.ability-audit", abilityDefault);
  const ability = abilityScore(st.costs);
  const max = Math.max(...Object.values(st.costs));
  const binding = FACTORS.filter((f) => st.costs[f.key] === max && max > 1);
  const above = ability * st.motivation >= ACTION_LINE_K;
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField label="Action" value={st.action} onChange={(e) => setSt((s) => ({ ...s, action: e.target.value }))} />
        <TextField label="Persona & moment" value={st.persona} onChange={(e) => setSt((s) => ({ ...s, persona: e.target.value }))} />
      </div>
      <p className="text-sm text-pm-ink-2">Rate how much each resource is a barrier for this persona at this moment (1 = trivial, 5 = major barrier).</p>
      <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {FACTORS.map((f) => (
          <Range
            key={f.key}
            label={f.label}
            value={st.costs[f.key]}
            min={1}
            max={5}
            onChange={(v) => setSt((s) => ({ ...s, costs: { ...s.costs, [f.key]: v } }))}
            left="trivial"
            right="barrier"
          />
        ))}
      </div>
      <Range
        label="Motivation at that moment"
        value={st.motivation}
        min={1}
        max={10}
        onChange={(v) => setSt((s) => ({ ...s, motivation: v }))}
        left="meh"
        right="desperate"
      />
      <FoggChart ability={ability} motivation={st.motivation} />
      <div className="rounded-xl bg-pm-surface-2 p-4 text-[15px] leading-relaxed">
        <p className="flex flex-wrap items-center gap-2">
          <Pill tone={above ? "good" : "bad"}>{above ? "Above the action line" : "Below the action line"}</Pill>
          <span className="tabular-nums text-pm-ink-2">
            Ability {ability.toFixed(1)}/10 · Motivation {st.motivation}/10
          </span>
        </p>
        <p className="mt-2 text-pm-ink">
          {above
            ? "A well-timed trigger should work. Still remove the binding constraint: motivation fluctuates, and on a bad night you'll fall below the line."
            : "No notification will fix this. A trigger below the line just annoys. Raise ability first, since it's cheaper and lasts longer than raising motivation."}
        </p>
        {binding.length > 0 && (
          <div className="mt-3">
            <p className="font-semibold text-pm-ink">Scarcest resource{binding.length > 1 ? "s" : ""}:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {binding.map((f) => (
                <li key={f.key}>
                  <strong>{f.label}:</strong> {f.fix}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export function abilityMd(st: AbilityState) {
  const ability = abilityScore(st.costs);
  const max = Math.max(...Object.values(st.costs));
  return [
    `**Action:** ${st.action} · **Persona:** ${st.persona}`,
    `- Ability ${ability.toFixed(1)}/10, motivation ${st.motivation}/10 → ${ability * st.motivation >= ACTION_LINE_K ? "above" : "below"} the action line`,
    `- Barriers: ${FACTORS.map((f) => `${f.label} ${st.costs[f.key]}`).join(", ")}`,
    `- Scarcest: ${FACTORS.filter((f) => st.costs[f.key] === max)
      .map((f) => f.label)
      .join(", ")}`,
  ].join("\n");
}

/* =========================== Reward Mapper =========================== */

type RType = "tribe" | "hunt" | "self";
type Variability = "none" | "finite" | "infinite" | "manufactured";
interface RewardItem {
  id: string;
  name: string;
  type: RType;
  itch: boolean;
  variability: Variability;
  autonomy: boolean;
  truthful: boolean;
}
interface RewardState {
  items: RewardItem[];
}

export const rewardDefault: RewardState = {
  items: [
    { id: "r1", name: "Daily close summary: the one driver of today vs last week", type: "hunt", itch: true, variability: "infinite", autonomy: true, truthful: true },
    { id: "r2", name: "Customer compliments feed", type: "tribe", itch: true, variability: "infinite", autonomy: true, truthful: true },
    { id: "r3", name: "Menu health score (0–100)", type: "self", itch: false, variability: "finite", autonomy: true, truthful: true },
    { id: "r4", name: "Daily spin for ad credits", type: "hunt", itch: false, variability: "manufactured", autonomy: true, truthful: false },
  ],
};

export function rewardVerdict(r: RewardItem): { tone: "good" | "warn" | "bad"; text: string } {
  if (r.variability === "manufactured" || !r.truthful)
    return { tone: "bad", text: "Dealer risk: it rewards behavior with something that isn't the partner's real business outcome. Replace it." };
  const score = (r.itch ? 2 : 0) + (r.autonomy ? 1 : 0) + (r.variability === "infinite" ? 2 : r.variability === "finite" ? 1 : 0);
  if (score >= 5) return { tone: "good", text: "Strong. It relieves the itch, its variability comes from reality, and it leaves the partner free." };
  if (!r.itch) return { tone: "warn", text: "It doesn't relieve the itch that brings partners in. Fine as a secondary reward, never as the main one." };
  if (r.variability !== "infinite") return { tone: "warn", text: "It'll get predictable. Tie it to their live data so it keeps changing." };
  return { tone: "warn", text: "Make it feel optional (“Want to try…?”), not compulsory." };
}

export function RewardMapperTool() {
  const [st, setSt] = usePersisted<RewardState>("tool.reward-mapper", rewardDefault);
  const upd = (id: string, patch: Partial<RewardItem>) => setSt((s) => ({ items: s.items.map((r) => (r.id === id ? { ...r, ...patch } : r)) }));
  return (
    <div className="space-y-3">
      {st.items.map((r) => {
        const v = rewardVerdict(r);
        return (
          <div key={r.id} className="space-y-3 rounded-xl border border-pm-line bg-pm-bg p-3">
            <div className="flex gap-2">
              <div className="flex-1">
                <TextField aria-label="Reward" value={r.name} onChange={(e) => upd(r.id, { name: e.target.value })} />
              </div>
              <button
                type="button"
                aria-label={`Remove ${r.name}`}
                onClick={() => setSt((s) => ({ items: s.items.filter((x) => x.id !== r.id) }))}
                className="pm-press flex h-11 w-10 items-center justify-center rounded-lg text-pm-ink-2 hover:bg-pm-surface-2 hover:text-pm-bad"
              >
                ✕
              </button>
            </div>
            <Segmented
              label="Reward type"
              value={r.type}
              onChange={(t) => upd(r.id, { type: t })}
              options={[
                { value: "tribe", label: "Tribe" },
                { value: "hunt", label: "Hunt" },
                { value: "self", label: "Self" },
              ]}
            />
            <Select
              label="Where does the variability come from?"
              value={r.variability}
              onChange={(v) => upd(r.id, { variability: v as Variability })}
              options={[
                { value: "infinite", label: "Their real business (infinite)" },
                { value: "finite", label: "A fixed set of content (finite)" },
                { value: "none", label: "No variability (always the same)" },
                { value: "manufactured", label: "Randomness we add (spins, mystery boosts)" },
              ]}
            />
            <div className="grid sm:grid-cols-3">
              <Check checked={r.itch} onChange={(x) => upd(r.id, { itch: x })}>
                Relieves the itch that brought them
              </Check>
              <Check checked={r.autonomy} onChange={(x) => upd(r.id, { autonomy: x })}>
                Feels optional, not forced
              </Check>
              <Check checked={r.truthful} onChange={(x) => upd(r.id, { truthful: x })}>
                Reflects a real ₹ outcome
              </Check>
            </div>
            <p className="flex flex-wrap items-center gap-2 text-sm">
              <Pill tone={v.tone}>{v.tone === "good" ? "Keep" : v.tone === "warn" ? "Improve" : "Replace"}</Pill>
              <span className="text-pm-ink/85">{v.text}</span>
            </p>
          </div>
        );
      })}
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => setSt((s) => ({ items: [...s.items, { id: uid(), name: "New reward", type: "hunt", itch: true, variability: "infinite", autonomy: true, truthful: true }] }))}>
          + Add reward
        </Button>
        <Button variant="ghost" onClick={() => setSt(rewardDefault)}>
          Reset to example
        </Button>
      </div>
    </div>
  );
}

export function rewardMd(st: RewardState) {
  return st.items.map((r) => `- **${r.name}** (${r.type}, ${r.variability} variability): ${rewardVerdict(r).text}`).join("\n");
}

/* =========================== Manipulation Matrix =========================== */

interface MatrixState {
  feature: string;
  advisor: "yes" | "no" | "unsure";
  improves: "yes" | "no" | "unknown";
  regret: "none" | "some" | "likely";
  metric: string;
  darkPatterns: string;
}

export const matrixDefault: MatrixState = {
  feature: "Default ad budget suggestion",
  advisor: "unsure",
  improves: "unknown",
  regret: "some",
  metric: "",
  darkPatterns: "",
};

type Quad = "Facilitator" | "Peddler" | "Entertainer" | "Dealer";
const QUAD_TEXT: Record<Quad, string> = {
  Facilitator: "A habit you can build with a clear conscience. Keep instrumenting regret signals so it stays that way.",
  Peddler: "Well-meant but out of touch. Spend time at partner counters; the benefit may not survive contact with real kitchens.",
  Entertainer: "Pleasant but low value. Fine as polish, but don't build the habit strategy on it.",
  Dealer: "Stop. This extracts value from partners for the platform's gain. Redesign the incentive, or kill it.",
};

export function matrixResult(st: MatrixState): { cells: Quad[]; title: string; text: string } {
  if (st.improves === "unknown")
    return {
      cells: [],
      title: "Unproven",
      text: "You can't claim Facilitator without evidence of benefit. Define a partner-benefit metric in ₹ (incremental profit, not attributed orders) and test it against a holdout.",
    };
  const row: [Quad, Quad] = st.improves === "yes" ? ["Facilitator", "Peddler"] : ["Entertainer", "Dealer"];
  if (st.advisor === "unsure")
    return {
      cells: row,
      title: `${row[0]} or ${row[1]}`,
      text:
        "“Not sure” usually means you haven't watched a partner use it. Spend a service shift at a counter, then answer again." +
        (st.improves === "no" ? " If it doesn't improve their business, you're between Entertainer and Dealer at best." : ""),
    };
  const quad = st.advisor === "yes" ? row[0] : row[1];
  return { cells: [quad], title: quad, text: QUAD_TEXT[quad] };
}

export function ManipulationMatrixTool() {
  const [st, setSt] = usePersisted<MatrixState>("tool.manipulation-matrix", matrixDefault);
  const set = (p: Partial<MatrixState>) => setSt((s) => ({ ...s, ...p }));
  const res = matrixResult(st);
  const cells: { k: Quad; sub: string }[] = [
    { k: "Facilitator", sub: "would advise it · improves their business" },
    { k: "Entertainer", sub: "would advise it · doesn't improve it" },
    { k: "Peddler", sub: "wouldn't advise it · improves it" },
    { k: "Dealer", sub: "wouldn't advise it · doesn't improve it" },
  ];
  return (
    <div className="space-y-4">
      <TextField label="Feature or hook" value={st.feature} onChange={(e) => set({ feature: e.target.value })} />
      <div className="space-y-2">
        <p className="text-sm font-semibold">Would you advise a restaurant owner you care about to use this, with their own money?</p>
        <Segmented label="Trusted advisor test" value={st.advisor} onChange={(v) => set({ advisor: v })} options={[{ value: "yes", label: "Yes" }, { value: "unsure", label: "Not sure" }, { value: "no", label: "No" }]} />
      </div>
      <div className="space-y-2">
        <p className="text-sm font-semibold">Does it materially improve their business (incremental ₹ profit, net of fees)?</p>
        <Segmented label="Material improvement" value={st.improves} onChange={(v) => set({ improves: v })} options={[{ value: "yes", label: "Yes, with evidence" }, { value: "unknown", label: "Unknown" }, { value: "no", label: "No" }]} />
      </div>
      <div className="space-y-2">
        <p className="text-sm font-semibold">Regret test: if they knew everything you know, would they regret it?</p>
        <Segmented label="Regret test" value={st.regret} onChange={(v) => set({ regret: v })} options={[{ value: "none", label: "No regret" }, { value: "some", label: "Some would" }, { value: "likely", label: "Most would" }]} />
      </div>
      <div className="grid grid-cols-2 gap-2" role="img" aria-label={`Manipulation matrix: ${res.title}`}>
        {cells.map((c) => {
          const on = res.cells.includes(c.k);
          return (
            <div key={c.k} className={`rounded-xl border p-3 transition-colors ${on ? "border-pm-ink bg-pm-surface-2" : "border-pm-line opacity-55"}`}>
              <p className={`font-display text-xl ${on && c.k === "Dealer" ? "text-pm-bad" : on && c.k === "Facilitator" ? "text-pm-good" : "text-pm-ink"}`}>{c.k}</p>
              <p className="text-xs text-pm-ink-2">{c.sub}</p>
            </div>
          );
        })}
      </div>
      <div className="rounded-xl bg-pm-surface-2 p-4 text-[15px] leading-relaxed">
        <p className="font-semibold">{res.title}</p>
        <p className="mt-1 text-pm-ink/90">{res.text}</p>
        {st.regret !== "none" && (
          <p className="mt-2 text-pm-ink/90">
            <strong className="text-pm-warn">Regret flag:</strong>{" "}
            {st.regret === "likely"
              ? "most partners would regret it. Treat that as a kill signal unless the design changes."
              : "some partners would regret it. Instrument the regret signals (early stops, refund asks, “I didn't know” tickets) and set a threshold that pauses the feature."}
          </p>
        )}
      </div>
      <TextField label="Partner-benefit metric in ₹" hint="e.g. incremental orders × margin − ad spend − commission, vs. a holdout" value={st.metric} onChange={(e) => set({ metric: e.target.value })} />
      <TextArea label="Dark patterns we will NOT use" hint="Write them down so they can't sneak in later" value={st.darkPatterns} onChange={(e) => set({ darkPatterns: e.target.value })} placeholder="Max budget as default; buried stop button; fake scarcity…" />
    </div>
  );
}

export function matrixMd(st: MatrixState) {
  const r = matrixResult(st);
  return [
    `**Feature:** ${st.feature}`,
    `- Trusted-advisor test: ${st.advisor} · Materially improves: ${st.improves} · Regret: ${st.regret}`,
    `- Result: **${r.title}**. ${r.text}`,
    st.metric && `- Partner-benefit metric: ${st.metric}`,
    st.darkPatterns && `- Won't use: ${st.darkPatterns}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/* =========================== Habit Test (SQL) =========================== */

interface HabitTestState {
  event: string;
  table: string;
  userCol: string;
  tsCol: string;
  minDays: number;
  windowDays: number;
  windows: number;
  candidates: string;
  experiment: string;
}

export const habitTestDefault: HabitTestState = {
  event: "eod_summary_viewed",
  table: "partner_app_events",
  userCol: "partner_id",
  tsCol: "event_ts",
  minDays: 4,
  windowDays: 7,
  windows: 3,
  candidates: "photos_uploaded, stock_toggle_from_order_card, first_review_reply, prep_time_set",
  experiment: "onboarding_stock_toggle_v1",
};

export function habitSql(st: HabitTestState) {
  const cands = st.candidates
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean)
    .map((c) => `'${c.replace(/'/g, "")}'`)
    .join(", ");
  const span = st.windowDays * st.windows;
  return `-- SQL sketch (BigQuery-flavoured). Rename tables and columns to match your warehouse.

-- 1) IDENTIFY: which partners are habitual for '${st.event}'?
--    Habitual = active on >= ${st.minDays} of every ${st.windowDays} days, for the last ${st.windows} consecutive windows.
WITH daily AS (
  SELECT ${st.userCol} AS partner_id, DATE(${st.tsCol}) AS d
  FROM ${st.table}
  WHERE event_name = '${st.event}'
    AND DATE(${st.tsCol}) > DATE_SUB(CURRENT_DATE(), INTERVAL ${span} DAY)
  GROUP BY 1, 2
),
windows AS (
  SELECT partner_id,
         DIV(DATE_DIFF(CURRENT_DATE(), d, DAY) - 1, ${st.windowDays}) AS window_idx,
         COUNT(*) AS active_days
  FROM daily
  GROUP BY 1, 2
),
habitual AS (
  SELECT partner_id
  FROM windows
  WHERE active_days >= ${st.minDays}
  GROUP BY 1
  HAVING COUNT(*) = ${st.windows}
)
SELECT
  (SELECT COUNT(*) FROM habitual)                         AS habitual_partners,
  (SELECT COUNT(DISTINCT partner_id) FROM daily)          AS partners_doing_it_at_all,
  SAFE_DIVIDE((SELECT COUNT(*) FROM habitual),
              (SELECT COUNT(DISTINCT partner_id) FROM daily)) AS habitual_share;

-- 2) CODIFY: which early actions do habitual partners share?
--    Reuse the 'habitual' CTE. Compare WITHIN size bands to fight confounding.
WITH early AS (
  SELECT e.${st.userCol} AS partner_id, e.event_name
  FROM ${st.table} e
  JOIN partners p ON p.partner_id = e.${st.userCol}
  WHERE DATE(e.${st.tsCol}) BETWEEN DATE(p.onboarded_at)
                                AND DATE_ADD(DATE(p.onboarded_at), INTERVAL 14 DAY)
    AND e.event_name IN (${cands})
  GROUP BY 1, 2
)
SELECT
  p.volume_band,                              -- e.g. orders/day bucket at day 30
  action,
  AVG(IF(h.partner_id IS NOT NULL, IF(e.partner_id IS NOT NULL, 1, 0), NULL)) AS pct_habitual_did_it,
  AVG(IF(h.partner_id IS NULL,     IF(e.partner_id IS NOT NULL, 1, 0), NULL)) AS pct_non_habitual_did_it
FROM partners p
CROSS JOIN UNNEST([${cands}]) AS action
LEFT JOIN early e    ON e.partner_id = p.partner_id AND e.event_name = action
LEFT JOIN habitual h ON h.partner_id = p.partner_id
GROUP BY 1, 2
ORDER BY 1, 2;

-- 3) MODIFY: read out a randomized experiment on new partners.
--    Primary: habitual rate at day 60. Guardrails: partner net payout and cancellations.
SELECT
  a.variant,
  COUNT(DISTINCT a.partner_id)                         AS partners,
  AVG(IF(h.partner_id IS NOT NULL, 1, 0))              AS habitual_rate_d60,
  AVG(o.net_payout_d60)                                AS avg_net_payout_d60,
  AVG(o.cancellation_rate_d60)                         AS cancellation_rate_d60
FROM experiment_assignments a
LEFT JOIN habitual h             USING (partner_id)
LEFT JOIN partner_outcomes_d60 o USING (partner_id)
WHERE a.experiment = '${st.experiment}'
GROUP BY 1;`;
}

export function HabitTestTool() {
  const [st, setSt] = usePersisted<HabitTestState>("tool.habit-test", habitTestDefault);
  const [copied, setCopied] = useState(false);
  const set = (p: Partial<HabitTestState>) => setSt((s) => ({ ...s, ...p }));
  const sql = habitSql(st);
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField label="Behavior event" value={st.event} onChange={(e) => set({ event: e.target.value })} />
        <TextField label="Events table" value={st.table} onChange={(e) => set({ table: e.target.value })} />
        <TextField label="Partner id column" value={st.userCol} onChange={(e) => set({ userCol: e.target.value })} />
        <TextField label="Timestamp column" value={st.tsCol} onChange={(e) => set({ tsCol: e.target.value })} />
      </div>
      <div className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
        <Range label="Active days needed" value={st.minDays} min={1} max={st.windowDays} onChange={(v) => set({ minDays: v })} />
        <Range label="Window (days)" value={st.windowDays} min={7} max={30} onChange={(v) => set({ windowDays: v, minDays: Math.min(st.minDays, v) })} />
        <Range label="Consecutive windows" value={st.windows} min={1} max={8} onChange={(v) => set({ windows: v })} />
      </div>
      <p className="rounded-xl bg-pm-surface-2 px-4 py-3 text-[15px]">
        <strong>Habitual</strong> = did <code className="font-code">{st.event}</code> on ≥{st.minDays} of every {st.windowDays} days, for {st.windows} windows in a row ({st.windowDays * st.windows} days).
      </p>
      <TextField label="Candidate habit-path actions (first 14 days)" hint="Comma-separated event names" value={st.candidates} onChange={(e) => set({ candidates: e.target.value })} />
      <TextField label="Experiment name (for the Modify readout)" value={st.experiment} onChange={(e) => set({ experiment: e.target.value })} />
      <div className="relative">
        <pre className="max-h-[420px] overflow-auto rounded-xl border border-pm-line bg-pm-bg p-4 font-code text-[12.5px] leading-relaxed text-pm-ink">{sql}</pre>
        <Button
          size="sm"
          className="absolute top-2 right-2"
          onClick={async () => {
            setCopied(await copyText(sql));
            setTimeout(() => setCopied(false), 1500);
          }}
        >
          {copied ? "Copied" : "Copy SQL"}
        </Button>
      </div>
      <ul className="list-disc space-y-1 pl-5 text-sm text-pm-ink/85">
        <li>A big gap between habitual and non-habitual partners within a size band is a <strong>hypothesis</strong>, not a lever.</li>
        <li>Before you run query 3, pre-register the primary metric, the guardrails, the sample size and the kill criteria.</li>
        <li>Interview five habitual partners about the moment the product clicked for them.</li>
      </ul>
    </div>
  );
}

export function habitTestMd(st: HabitTestState) {
  return `- Behavior: \`${st.event}\` · Habitual = ≥${st.minDays}/${st.windowDays} days × ${st.windows} windows\n- Habit-path candidates: ${st.candidates}\n- Experiment: ${st.experiment}`;
}
