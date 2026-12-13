import type { Block, Confidence, Tone } from "../types";
import { Rich, SectionTitle } from "./kit";
import { ToolEmbed } from "../tools/registry";

const TONE_LABEL: Record<Tone, string> = {
  truth: "Uncomfortable truth",
  mistake: "Where PMs go wrong",
  evidence: "Evidence check",
  partner: "On the partner app",
  culture: "Culture calibration",
  ic: "IC PM lens",
  tip: "Note",
};

const CONF_STYLE: Record<Confidence, string> = {
  Certain: "bg-[color-mix(in_srgb,var(--pm-good)_16%,transparent)] text-pm-good",
  Likely: "bg-[color-mix(in_srgb,var(--tone-evidence)_16%,transparent)] text-[var(--tone-evidence)]",
  Contested: "bg-[color-mix(in_srgb,var(--pm-warn)_18%,transparent)] text-pm-warn",
  Guessing: "bg-[color-mix(in_srgb,var(--pm-bad)_14%,transparent)] text-pm-bad",
};

export function ConfidenceTag({ level }: { level: Confidence }) {
  return <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${CONF_STYLE[level]}`}>{level}</span>;
}

export function slug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-[16.5px] leading-[1.7] text-pm-ink/90">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}

function BlockView({ block: b }: { block: Block }) {
  switch (b.t) {
    case "h":
      return <SectionTitle id={slug(b.text)}>{b.text}</SectionTitle>;
    case "p":
      return (
        <p className="my-4">
          <Rich text={b.text} />
        </p>
      );
    case "list": {
      const Tag = b.ordered ? "ol" : "ul";
      return (
        <Tag className={`my-4 space-y-2 pl-6 ${b.ordered ? "list-decimal" : "list-disc"} marker:text-pm-ink-2`}>
          {b.items.map((it, i) => (
            <li key={i} className="pl-1">
              <Rich text={it} />
            </li>
          ))}
        </Tag>
      );
    }
    case "callout":
      return (
        <aside
          className="tone my-6 rounded-r-2xl px-4 py-4 sm:px-5"
          style={{ ["--tone" as string]: `var(--tone-${b.tone})` }}
        >
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="tone-label text-[11px] font-extrabold uppercase tracking-[0.12em]">{TONE_LABEL[b.tone]}</span>
            {b.confidence && <ConfidenceTag level={b.confidence} />}
          </div>
          <p className="font-semibold leading-snug text-pm-ink">
            <Rich text={b.title} />
          </p>
          {b.text && (
            <p className="mt-2 text-[15.5px] leading-relaxed text-pm-ink/85">
              <Rich text={b.text} />
            </p>
          )}
          {b.items && (
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15.5px] leading-relaxed text-pm-ink/85 marker:text-pm-ink-2">
              {b.items.map((it, i) => (
                <li key={i}>
                  <Rich text={it} />
                </li>
              ))}
            </ul>
          )}
        </aside>
      );
    case "compare":
      return (
        <div className="my-6 grid gap-3 sm:grid-cols-2">
          {[b.left, b.right].map((side, i) => (
            <div
              key={i}
              className={`rounded-2xl border p-4 ${
                i === 0 ? "border-[color-mix(in_srgb,var(--pm-bad)_35%,transparent)]" : "border-[color-mix(in_srgb,var(--pm-good)_40%,transparent)]"
              } bg-pm-surface`}
            >
              <p className={`mb-2 text-xs font-extrabold uppercase tracking-[0.12em] ${i === 0 ? "text-pm-bad" : "text-pm-good"}`}>
                {i === 0 ? "✕ " : "✓ "}
                {side.label}
              </p>
              <ul className="space-y-2 text-[15px] leading-relaxed">
                {side.items.map((it, j) => (
                  <li key={j}>
                    <Rich text={it} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="my-6 overflow-x-auto rounded-2xl border border-pm-line bg-pm-surface">
          <table className="w-full min-w-[520px] border-collapse text-left text-[14.5px] leading-snug">
            <thead>
              <tr className="bg-pm-surface-2">
                {b.head.map((h, i) => (
                  <th key={i} scope="col" className="px-3 py-2.5 font-bold text-pm-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-t border-pm-line align-top">
                  {r.map((c, j) => (
                    <td key={j} className={`px-3 py-2.5 ${j === 0 ? "font-semibold text-pm-ink" : "text-pm-ink/85"}`}>
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "script":
      return (
        <div className="my-6 rounded-2xl border border-pm-line bg-pm-surface p-4 sm:p-5">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-pm-ink-2">{b.title}</p>
          <div className="space-y-3">
            {b.lines.map((l, i) => (
              <div key={i} className="flex gap-3">
                <span className="w-20 shrink-0 pt-0.5 text-xs font-bold uppercase tracking-wide text-pm-ink-2">{l.who}</span>
                <p className="text-[15.5px] leading-relaxed">
                  <Rich text={l.text} />
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    case "steps":
      return (
        <ol className="my-6 space-y-3">
          {b.items.map((s, i) => (
            <li key={i} className="flex gap-3 rounded-2xl border border-pm-line bg-pm-surface p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pm-ink font-display text-lg text-pm-bg">{i + 1}</span>
              <div>
                <p className="font-semibold leading-snug text-pm-ink">
                  <Rich text={s.title} />
                </p>
                <p className="mt-1 text-[15.5px] leading-relaxed text-pm-ink/85">
                  <Rich text={s.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "tool":
      return <ToolEmbed id={b.id} />;
  }
}
