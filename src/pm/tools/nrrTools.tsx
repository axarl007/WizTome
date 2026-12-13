import { useState } from "react";
import { usePersisted } from "../storage";
import { Button, Check, Pill, Range, Segmented, Select, TextArea, TextField, copyText } from "../ui/kit";
import { RatingStrip } from "./charts";
import { uid } from "./hookedTools";

/* =========================== 4A Feedback =========================== */

interface FeedbackState {
  mode: "give" | "receive";
  recipient: string;
  intent: string;
  situation: string;
  behavior: string;
  impact: string;
  ask: string;
  heard: string;
  question: string;
  decision: string;
  followUp: string;
}

export const feedbackDefault: FeedbackState = {
  mode: "give",
  recipient: "Engineer (peer)",
  intent: "",
  situation: "",
  behavior: "",
  impact: "",
  ask: "",
  heard: "",
  question: "",
  decision: "",
  followUp: "",
};

const RECIPIENTS = ["Engineer (peer)", "Designer", "Engineering manager", "Your manager", "Senior leader (2+ levels up)", "Partner ops / sales stakeholder", "Analyst"];

type Lint = { level: "warn" | "bad"; msg: string };

const RULES: { re: RegExp; level: Lint["level"]; msg: (m: string) => string }[] = [
  { re: /\b(always|never|every time|constantly|all the time)\b/i, level: "warn", msg: (m) => `“${m}”: absolutes invite an argument about the exception. Cite the specific instance instead.` },
  {
    re: /\b(lazy|careless|rude|arrogant|unprofessional|attitude|sloppy|incompetent|toxic|negative|immature|not a team player|disrespectful)\b/i,
    level: "bad",
    msg: (m) => `“${m}”: that's a judgment about the person. Describe the behavior you saw and its effect.`,
  },
  { re: /\byou are\b|\byou're (so|too|very|always|never|not)\b/i, level: "bad", msg: (m) => `“${m}…”: identity framing. Research shows self-focused feedback often backfires. Talk about the action.` },
  {
    re: /\b(more ownership|step up|be (more )?proactive|be better|improve (your )?communication|be more strategic|take initiative|raise the bar)\b/i,
    level: "warn",
    msg: (m) => `“${m}”: not actionable. What exactly would they do differently on Monday?`,
  },
  { re: /^(great|good|nice|awesome|well done)[^.!?]*[.!?,]?\s.*\bbut\b/i, level: "warn", msg: () => "Compliment sandwich: praise followed by “but” teaches people to brace whenever you praise them. Give the two separately." },
];

const DOWNGRADERS = /\b(just|a bit|a little|kind of|sort of|maybe|slightly|perhaps|possibly|if possible|small thing|minor)\b/gi;

export function lintFeedback(st: FeedbackState): Lint[] {
  const text = [st.intent, st.situation, st.behavior, st.impact, st.ask].join(" \n ");
  const out: Lint[] = [];
  for (const r of RULES) {
    const m = text.match(r.re);
    if (m) out.push({ level: r.level, msg: r.msg(m[0]) });
  }
  const downs = text.match(DOWNGRADERS) ?? [];
  const senior = /manager|leader/i.test(st.recipient);
  if (downs.length >= 3)
    out.push({
      level: "warn",
      msg: `${downs.length} downgraders (${[...new Set(downs.map((d) => d.toLowerCase()))].slice(0, 4).join(", ")}). ${senior ? "Some softening suits a senior audience, but this many can bury the message." : "With a peer, this much softening may hide how important it is."}`,
    });
  if (!st.intent.trim()) out.push({ level: "warn", msg: "Aim to assist: say how this helps them or the team. Without it, feedback reads as criticism." });
  if (!st.behavior.trim()) out.push({ level: "bad", msg: "No specific behavior. Feedback without one can't be acted on." });
  if (!st.ask.trim()) out.push({ level: "bad", msg: "Actionable: what should they do differently? Add a concrete ask." });
  else if (!/\b(could|can|try|please|next time|let's|would you|start|stop|lead|send|share|cut|move|add|write|ask|check)\b/i.test(st.ask))
    out.push({ level: "warn", msg: "Your ask has no clear action verb. Phrase it as something they can do." });
  return out;
}

export function assembleFeedback(st: FeedbackState) {
  const senior = /manager|leader/i.test(st.recipient);
  const opener = senior ? "Do you have five minutes? I'd like to share an observation. I think it could help." : "Can I share some feedback?";
  const intent = st.intent.trim();
  const situation = st.situation.trim();
  const behavior = st.behavior.trim();
  const impact = st.impact.trim();
  const ask = st.ask.trim();
  const sit = situation && (/^(in|at|during|on|when|while|after|before|yesterday|today|last|this)\b/i.test(situation) ? situation : `in ${situation}`);
  const parts = [
    opener,
    intent && sentence(intent),
    sit && behavior ? sentence(`${sit}, ${lowerFirst(behavior)}`) : sit ? sentence(sit) : behavior && sentence(behavior),
    impact && sentence(`as a result, ${lowerFirst(impact)}`),
    ask && sentence(ask),
  ];
  return parts.filter(Boolean).join(" ");
}

/** Capitalise the first letter and make sure the text ends like a sentence. */
function sentence(text: string) {
  const t = text.trim().replace(/\s+/g, " ");
  if (!t) return "";
  const capped = t.charAt(0).toUpperCase() + t.slice(1);
  return /[.?!…]["”’)]?$/.test(capped) ? capped : `${capped}.`;
}

/** Lower-case the first letter unless it starts an acronym or the pronoun "I". */
function lowerFirst(text: string) {
  if (/^(I\b|[A-Z]{2})/.test(text)) return text;
  return text.charAt(0).toLowerCase() + text.slice(1);
}

export function Feedback4ATool() {
  const [st, setSt] = usePersisted<FeedbackState>("tool.feedback-4a", feedbackDefault);
  const [copied, setCopied] = useState(false);
  const set = (p: Partial<FeedbackState>) => setSt((s) => ({ ...s, ...p }));
  const lints = lintFeedback(st);
  const senior = /manager|leader/i.test(st.recipient);
  const msg = assembleFeedback(st);

  return (
    <div className="space-y-4">
      <Segmented
        label="Mode"
        value={st.mode}
        onChange={(v) => set({ mode: v })}
        options={[
          { value: "give", label: "Give feedback" },
          { value: "receive", label: "Receive feedback" },
        ]}
      />
      {st.mode === "give" ? (
        <>
          <Select label="Recipient" value={st.recipient} onChange={(v) => set({ recipient: v })} options={RECIPIENTS.map((r) => ({ value: r, label: r }))} />
          <TextField label="Aim to assist: why this helps them or the team" value={st.intent} onChange={(e) => set({ intent: e.target.value })} placeholder="I want the leadership review to land for you, so…" />
          <TextField label="Situation" value={st.situation} onChange={(e) => set({ situation: e.target.value })} placeholder="in yesterday's ads roadmap review" />
          <TextArea label="Specific behavior (what you saw or heard)" rows={2} value={st.behavior} onChange={(e) => set({ behavior: e.target.value })} placeholder="the trade-offs slide came after twelve slides of context" />
          <TextArea label="Impact" rows={2} value={st.impact} onChange={(e) => set({ impact: e.target.value })} placeholder="the VP asked for the decision twice and we ran out of time" />
          <TextArea label="Actionable ask" rows={2} value={st.ask} onChange={(e) => set({ ask: e.target.value })} placeholder="next time, could we lead with the decision and two options?" />
          <div className="rounded-xl border border-pm-line bg-pm-bg p-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-pm-ink-2">4A check</p>
            {lints.length === 0 ? (
              <p className="mt-2 flex items-center gap-2 text-[15px]">
                <Pill tone="good">Clean</Pill> Specific, actionable, aimed at assisting.
              </p>
            ) : (
              <ul className="mt-2 space-y-2 text-[14.5px] leading-relaxed">
                {lints.map((l) => (
                  <li key={l.msg} className="flex items-start gap-2">
                    <span className="flex w-14 shrink-0"><Pill tone={l.level === "bad" ? "bad" : "warn"}>{l.level === "bad" ? "Fix" : "Check"}</Pill></span>
                    <span>{l.msg}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="rounded-xl bg-pm-surface-2 p-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-pm-ink-2">Draft to say out loud (then make it yours)</p>
            <p className="mt-2 text-[15.5px] leading-relaxed">{msg}</p>
            <div className="mt-3 flex gap-2">
              <Button
                size="sm"
                onClick={async () => {
                  setCopied(await copyText(msg));
                  setTimeout(() => setCopied(false), 1500);
                }}
              >
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setSt({ ...feedbackDefault, recipient: st.recipient })}>
                Clear
              </Button>
            </div>
          </div>
          {senior && (
            <p className="text-sm leading-relaxed text-pm-ink-2">
              <strong className="text-pm-ink">Upward calibration:</strong> say it 1:1, not in a group. Ask permission first, anchor it to a goal you share, and offer to try it once rather than demanding a permanent change.
            </p>
          )}
        </>
      ) : (
        <>
          <ol className="list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed">
            <li>
              <strong>Appreciate:</strong> thank them before you respond. Your face and your first sentence decide whether they'll ever give you feedback again.
            </li>
            <li>
              <strong>Ask, don't defend:</strong> “Can you give me an example?” “What did it cost you?”
            </li>
            <li>
              <strong>Accept or discard:</strong> you don't have to act on everything, but you do have to decide, and tell them.
            </li>
          </ol>
          <TextArea label="What I heard (in their words)" rows={2} value={st.heard} onChange={(e) => set({ heard: e.target.value })} />
          <TextField label="My clarifying question" value={st.question} onChange={(e) => set({ question: e.target.value })} placeholder="Can you give me an example from this sprint?" />
          <TextArea label="Accept or discard, and why" rows={2} value={st.decision} onChange={(e) => set({ decision: e.target.value })} />
          <TextField label="What I'll do, and when I'll close the loop" value={st.followUp} onChange={(e) => set({ followUp: e.target.value })} placeholder="Freeze scope at sprint start; check back in two sprints" />
        </>
      )}
    </div>
  );
}

export function feedbackMd(st: FeedbackState) {
  if (st.mode === "receive")
    return [`- Heard: ${st.heard}`, `- Asked: ${st.question}`, `- Accept/discard: ${st.decision}`, `- Follow-up: ${st.followUp}`].join("\n");
  return `**To ${st.recipient}:** ${assembleFeedback(st)}`;
}

/* =========================== Dissent Farm =========================== */

interface Voter {
  id: string;
  name: string;
  rating: number;
  comment: string;
  talked: boolean;
}
interface DissentState {
  title: string;
  date: string;
  bet: string;
  voters: Voter[];
  decision: "pending" | "go" | "test" | "no";
  reasoning: string;
  kill: string;
  outcome: "pending" | "success" | "failure";
  wrong: string;
  learned: string;
  next: string;
}

export const dissentDefault: DissentState = {
  title: "End-of-day summary push for owners",
  date: "",
  bet: "A one-screen summary pushed after closing, with the one driver of today vs last week, will make reviewing the day a habit for owners who aren't on premises.",
  voters: [
    { id: "v1", name: "EM", rating: 6, comment: "Feasible in a sprint. Worried about data latency at 11 pm.", talked: true },
    { id: "v2", name: "Designer", rating: 4, comment: "Like it. The one-driver logic must be trustworthy.", talked: true },
    { id: "v3", name: "Partner support lead", rating: -4, comment: "Owners already complain about too many notifications.", talked: false },
  ],
  decision: "pending",
  reasoning: "",
  kill: "",
  outcome: "pending",
  wrong: "",
  learned: "",
  next: "",
};

export function dissentWarnings(st: DissentState): string[] {
  const w: string[] = [];
  const rs = st.voters.map((v) => v.rating);
  if (st.voters.length < 4) w.push("Fewer than four voices. Add someone close to partners (support, account management) and someone who'll pay the cost (finance, ops).");
  if (rs.length && Math.min(...rs) >= 0) w.push("Nobody rated below zero. Either it's a great idea or you asked the wrong people. Usually the second: go and find the strongest skeptic.");
  const lowest = [...st.voters].sort((a, b) => a.rating - b.rating)[0];
  if (lowest && lowest.rating < 0 && !lowest.talked) w.push(`Your lowest score (${lowest.name || "unnamed"}, ${lowest.rating}) hasn't been heard in person. Talk to them before you decide.`);
  if (rs.length >= 3) {
    const spread = Math.max(...rs) - Math.min(...rs);
    if (spread >= 12) w.push("Wide disagreement. Good: you've surfaced real dissent. Consider a test instead of a big bet.");
  }
  return w;
}

export function sunshineMemo(st: DissentState) {
  return `## Sunshine memo: ${st.title}

**The bet.** ${st.bet}

**What happened.** [Results with numbers, no spin.]

**What I got wrong.** ${st.wrong || "[First person: your judgment, not the team's execution.]"}

**What we learned.** ${st.learned || "[Insights that change future decisions.]"}

**What's next.** ${st.next || "[Kill / iterate / pivot, and when we'll decide.]"}

Dissent I heard before deciding: ${st.voters.filter((v) => v.rating < 0).map((v) => `${v.name} (${v.rating}): ${v.comment}`).join("; ") || "none recorded"}.`;
}

export function DissentFarmTool() {
  const [st, setSt] = usePersisted<DissentState>("tool.dissent-farm", dissentDefault);
  const [copied, setCopied] = useState(false);
  const set = (p: Partial<DissentState>) => setSt((s) => ({ ...s, ...p }));
  const upd = (id: string, p: Partial<Voter>) => setSt((s) => ({ ...s, voters: s.voters.map((v) => (v.id === id ? { ...v, ...p } : v)) }));
  const rs = st.voters.map((v) => v.rating);
  const avg = rs.length ? rs.reduce((a, b) => a + b, 0) / rs.length : 0;
  const warnings = dissentWarnings(st);
  const memo = sunshineMemo(st);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
        <TextField label="Decision" value={st.title} onChange={(e) => set({ title: e.target.value })} />
        <TextField label="Decide by" type="date" value={st.date} onChange={(e) => set({ date: e.target.value })} />
      </div>
      <TextArea label="The bet (problem, proposal, expected effect)" rows={3} value={st.bet} onChange={(e) => set({ bet: e.target.value })} />
      <p className="text-sm text-pm-ink-2">
        Captain: <strong className="text-pm-ink">you</strong>. Everyone else gives input, rated from −10 (strongly against) to +10 (strongly for).
      </p>
      <div className="space-y-3">
        {st.voters.map((v) => (
          <div key={v.id} className="space-y-2 rounded-xl border border-pm-line bg-pm-bg p-3">
            <div className="flex gap-2">
              <div className="flex-1">
                <TextField aria-label="Name or role" placeholder="Name / role" value={v.name} onChange={(e) => upd(v.id, { name: e.target.value })} />
              </div>
              <button
                type="button"
                aria-label={`Remove ${v.name}`}
                onClick={() => setSt((s) => ({ ...s, voters: s.voters.filter((x) => x.id !== v.id) }))}
                className="pm-press flex h-11 w-10 items-center justify-center rounded-lg text-pm-ink-2 hover:bg-pm-surface-2 hover:text-pm-bad"
              >
                ✕
              </button>
            </div>
            <Range label="Rating" value={v.rating} min={-10} max={10} onChange={(r) => upd(v.id, { rating: r })} left="−10 against" right="+10 for" format={(r) => (r > 0 ? `+${r}` : String(r))} />
            <TextField aria-label="Comment" placeholder="Their reasoning, in their words" value={v.comment} onChange={(e) => upd(v.id, { comment: e.target.value })} />
            <Check checked={v.talked} onChange={(x) => upd(v.id, { talked: x })}>
              Heard them out in person
            </Check>
          </div>
        ))}
        <Button onClick={() => setSt((s) => ({ ...s, voters: [...s.voters, { id: uid(), name: "", rating: 0, comment: "", talked: false }] }))}>+ Add a voice</Button>
      </div>
      {st.voters.length > 0 && (
        <div className="rounded-xl border border-pm-line bg-pm-bg p-3">
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-semibold">Spread of opinion</span>
            <span className="tabular-nums text-pm-ink-2">
              mean {avg > 0 ? "+" : ""}
              {avg.toFixed(1)} · range {Math.min(...rs)} to {Math.max(...rs) > 0 ? "+" : ""}
              {Math.max(...rs)}
            </span>
          </div>
          <RatingStrip ratings={st.voters} />
        </div>
      )}
      {warnings.length > 0 && (
        <ul className="space-y-1.5 text-sm">
          {warnings.map((w) => (
            <li key={w} className="flex gap-2">
              <span className="text-pm-warn" aria-hidden>
                ⚠
              </span>
              <span>{w}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="space-y-3 border-t border-pm-line pt-4">
        <p className="text-sm font-semibold">Your call as captain</p>
        <Segmented
          label="Decision"
          value={st.decision}
          onChange={(v) => set({ decision: v })}
          options={[
            { value: "pending", label: "Not yet" },
            { value: "go", label: "Go" },
            { value: "test", label: "Test first" },
            { value: "no", label: "No-go" },
          ]}
        />
        <TextArea label="Reasoning, including the dissent you didn't follow and why" rows={2} value={st.reasoning} onChange={(e) => set({ reasoning: e.target.value })} />
        <TextField label="Kill criteria (agreed before launch)" value={st.kill} onChange={(e) => set({ kill: e.target.value })} placeholder="Mute rate > 8% or no change in habitual share by day 42" />
      </div>
      <div className="space-y-3 border-t border-pm-line pt-4">
        <p className="text-sm font-semibold">After the bet</p>
        <Segmented
          label="Outcome"
          value={st.outcome}
          onChange={(v) => set({ outcome: v })}
          options={[
            { value: "pending", label: "Running" },
            { value: "success", label: "Worked → celebrate" },
            { value: "failure", label: "Didn't → sunshine" },
          ]}
        />
        {st.outcome === "failure" && (
          <>
            <TextArea label="What I got wrong (first person)" rows={2} value={st.wrong} onChange={(e) => set({ wrong: e.target.value })} />
            <TextArea label="What we learned" rows={2} value={st.learned} onChange={(e) => set({ learned: e.target.value })} />
            <TextField label="What's next" value={st.next} onChange={(e) => set({ next: e.target.value })} />
            <div className="relative">
              <pre className="whitespace-pre-wrap rounded-xl bg-pm-surface-2 p-4 font-body text-[14.5px] leading-relaxed">{memo}</pre>
              <Button
                size="sm"
                className="absolute top-2 right-2"
                onClick={async () => {
                  setCopied(await copyText(memo));
                  setTimeout(() => setCopied(false), 1500);
                }}
              >
                {copied ? "Copied" : "Copy memo"}
              </Button>
            </div>
          </>
        )}
        {st.outcome === "success" && (
          <p className="text-[15px] text-pm-ink/90">
            Celebrate specifically: name who made it work and what they did. Then share the numbers as openly as you'd share a failure. That's what makes future sunshine memos credible.
          </p>
        )}
      </div>
      <Button variant="ghost" onClick={() => setSt(dissentDefault)}>
        Reset to example
      </Button>
    </div>
  );
}

export function dissentMd(st: DissentState) {
  return [
    `**Decision:** ${st.title}${st.date ? ` (by ${st.date})` : ""}`,
    `**Bet:** ${st.bet}`,
    ...st.voters.map((v) => `- ${v.name || "?"}: ${v.rating > 0 ? "+" : ""}${v.rating}. ${v.comment}${v.talked ? "" : " _(not yet heard in person)_"}`),
    `**Call:** ${st.decision}. ${st.reasoning}`,
    st.kill && `**Kill criteria:** ${st.kill}`,
    st.outcome === "failure" ? `\n${sunshineMemo(st)}` : st.outcome === "success" ? "**Outcome:** worked, celebrated." : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/* =========================== Context vs Control =========================== */

interface Area {
  id: string;
  name: string;
  cost: number;
  irreversible: number;
  judgment: number;
  innovation: number;
  coupling: number;
}
interface CtxState {
  areas: Area[];
  selected: string;
  goal: string;
  metrics: string;
  constraints: string;
  principles: string;
  rights: string;
  hear: string;
}

export const ctxDefault: CtxState = {
  areas: [
    { id: "c1", name: "Payout settlement & deductions", cost: 5, irreversible: 4, judgment: 4, innovation: 2, coupling: 4 },
    { id: "c2", name: "Insights screen layout & copy", cost: 2, irreversible: 1, judgment: 4, innovation: 5, coupling: 1 },
    { id: "c3", name: "Partner notification cadence", cost: 3, irreversible: 2, judgment: 3, innovation: 3, coupling: 4 },
    { id: "c4", name: "Ads pricing defaults", cost: 4, irreversible: 3, judgment: 3, innovation: 4, coupling: 3 },
  ],
  selected: "c2",
  goal: "",
  metrics: "",
  constraints: "",
  principles: "",
  rights: "",
  hear: "",
};

export function ctxMode(a: Area): { mode: "Control" | "Context + checkpoints" | "Context"; tone: "bad" | "warn" | "good"; why: string } {
  const risk = (a.cost + a.irreversible + a.coupling) / 3;
  if (risk >= 4 || (risk >= 3 && a.judgment <= 2))
    return { mode: "Control", tone: "bad", why: "Errors here are costly, hard to undo or affect many teams. Keep explicit rules and approvals, and explain why they exist." };
  if (risk <= 2.5 && a.judgment >= 3)
    return { mode: "Context", tone: "good", why: "Reversible, with capable people. Give context and let the team decide. Approvals here are pure drag." };
  return {
    mode: "Context + checkpoints",
    tone: "warn",
    why:
      a.innovation >= 4
        ? "Innovation matters, but so does the risk. Give full context plus one or two agreed checkpoints (e.g. a pre-launch review of money-related copy)."
        : "Medium risk. Use context with guardrails (limits, alerts) instead of approvals, and revisit as trust grows.",
  };
}

export function contextBrief(st: CtxState) {
  const a = st.areas.find((x) => x.id === st.selected) ?? st.areas[0];
  const m = a ? ctxMode(a) : null;
  return `## Context brief: ${a?.name ?? ""}
Mode: ${m?.mode ?? ""}

1. **Goal, and why now:** ${st.goal || "…"}
2. **Success metrics & guardrails:** ${st.metrics || "…"}
3. **Constraints:** ${st.constraints || "…"}
4. **Trade-off principles:** ${st.principles || "…"}
5. **Decision rights:** ${st.rights || "…"}
6. **What I want to hear about:** ${st.hear || "…"}`;
}

export function ContextControlTool() {
  const [st, setSt] = usePersisted<CtxState>("tool.context-control", ctxDefault);
  const [copied, setCopied] = useState(false);
  const set = (p: Partial<CtxState>) => setSt((s) => ({ ...s, ...p }));
  const upd = (id: string, p: Partial<Area>) => setSt((s) => ({ ...s, areas: s.areas.map((a) => (a.id === id ? { ...a, ...p } : a)) }));
  const sel = st.areas.find((a) => a.id === st.selected) ?? st.areas[0];
  const brief = contextBrief(st);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Decision areas">
        {st.areas.map((a) => {
          const m = ctxMode(a);
          return (
            <button
              key={a.id}
              type="button"
              role="tab"
              aria-selected={a.id === sel?.id}
              onClick={() => set({ selected: a.id })}
              className={`pm-press flex min-h-11 items-center gap-2 rounded-xl border px-3 text-left text-sm ${a.id === sel?.id ? "border-pm-ink bg-pm-surface-2" : "border-pm-line"}`}
            >
              <span className="font-semibold">{a.name || "Untitled"}</span>
              <Pill tone={m.tone}>{m.mode}</Pill>
            </button>
          );
        })}
        <Button
          size="sm"
          onClick={() => {
            const id = uid();
            setSt((s) => ({ ...s, selected: id, areas: [...s.areas, { id, name: "New area", cost: 3, irreversible: 3, judgment: 3, innovation: 3, coupling: 3 }] }));
          }}
        >
          + Area
        </Button>
      </div>
      {sel && (
        <div className="space-y-3 rounded-xl border border-pm-line bg-pm-bg p-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <TextField label="Decision area" value={sel.name} onChange={(e) => upd(sel.id, { name: e.target.value })} />
            </div>
            <button
              type="button"
              aria-label={`Remove ${sel.name}`}
              onClick={() => setSt((s) => ({ ...s, areas: s.areas.filter((a) => a.id !== sel.id), selected: s.areas.find((a) => a.id !== sel.id)?.id ?? "" }))}
              className="pm-press mt-7 flex h-11 w-10 items-center justify-center rounded-lg text-pm-ink-2 hover:bg-pm-surface-2 hover:text-pm-bad"
            >
              ✕
            </button>
          </div>
          <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            <Range label="Cost of a mistake to partners" value={sel.cost} min={1} max={5} onChange={(v) => upd(sel.id, { cost: v })} left="trivial" right="severe" />
            <Range label="How hard to reverse" value={sel.irreversible} min={1} max={5} onChange={(v) => upd(sel.id, { irreversible: v })} left="1-click rollback" right="permanent" />
            <Range label="Team's proven judgment here" value={sel.judgment} min={1} max={5} onChange={(v) => upd(sel.id, { judgment: v })} left="new" right="expert" />
            <Range label="Need for innovation / speed" value={sel.innovation} min={1} max={5} onChange={(v) => upd(sel.id, { innovation: v })} left="steady state" right="must explore" />
            <Range label="Coupling (other teams affected)" value={sel.coupling} min={1} max={5} onChange={(v) => upd(sel.id, { coupling: v })} left="just us" right="many" />
          </div>
          {(() => {
            const m = ctxMode(sel);
            return (
              <p className="flex flex-wrap items-center gap-2 text-[15px]">
                <Pill tone={m.tone}>{m.mode}</Pill>
                <span>{m.why}</span>
              </p>
            );
          })()}
        </div>
      )}
      <div className="space-y-3">
        <p className="text-sm font-semibold">Context brief for “{sel?.name}”</p>
        <TextArea label="Goal, and why now" rows={2} value={st.goal} onChange={(e) => set({ goal: e.target.value })} />
        <TextArea label="Success metrics & guardrails" hint="Include the partner-benefit metric in ₹" rows={2} value={st.metrics} onChange={(e) => set({ metrics: e.target.value })} />
        <TextField label="Constraints" value={st.constraints} onChange={(e) => set({ constraints: e.target.value })} />
        <TextArea label="Trade-off principles" hint="e.g. Accuracy beats speed for money numbers" rows={2} value={st.principles} onChange={(e) => set({ principles: e.target.value })} />
        <TextArea label="Decision rights" hint="What the team decides / what needs a chat / what needs approval" rows={2} value={st.rights} onChange={(e) => set({ rights: e.target.value })} />
        <TextField label="What I want to hear about" value={st.hear} onChange={(e) => set({ hear: e.target.value })} />
        <Button
          onClick={async () => {
            setCopied(await copyText(brief));
            setTimeout(() => setCopied(false), 1500);
          }}
        >
          {copied ? "Copied" : "Copy brief as Markdown"}
        </Button>
      </div>
    </div>
  );
}

export function ctxMd(st: CtxState) {
  return [...st.areas.map((a) => `- ${a.name}: **${ctxMode(a).mode}**`), "", contextBrief(st)].join("\n");
}
