import { useEffect } from "react";
import { go } from "../../router";
import { moduleLabel, neighbours } from "../content";
import { usePersisted } from "../storage";
import type { Module } from "../types";
import { Blocks, slug } from "../ui/Blocks";
import { Quiz } from "../ui/Quiz";
import { Button, Check, Rich, SectionTitle, TextArea } from "../ui/kit";

export function ModulePage({ module: m }: { module: Module }) {
  const [progress, setProgress] = usePersisted<Record<string, boolean>>("progress", {});
  const [, setLast] = usePersisted<string>("last", "");
  const [, setVisited] = usePersisted<Record<string, boolean>>("visited", {});
  const [reflect, setReflect] = usePersisted<string[]>(`reflect.${m.id}`, []);
  const [actions, setActions] = usePersisted<boolean[]>(`actions.${m.id}`, []);
  const { prev, next } = neighbours(m.id);
  const done = !!progress[m.id];
  const headings = m.blocks.filter((b): b is { t: "h"; text: string } => b.t === "h").map((b) => b.text);

  useEffect(() => {
    setLast(m.id);
    setVisited((v) => (v[m.id] ? v : { ...v, [m.id]: true }));
  }, [m.id, setLast, setVisited]);

  const accent = m.book === "hooked" ? "bg-pm-hooked text-[#1c1a17]" : m.book === "nrr" ? "bg-[#141414] text-white" : "bg-pm-surface-2 text-pm-ink";

  return (
    <article>
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] ${accent}`}>{moduleLabel(m)}</span>
          <span className="text-xs text-pm-ink-2">{m.minutes} min read</span>
          {done && <span className="text-xs font-bold text-pm-good">✓ Done</span>}
        </div>
        <h1 className="mt-3 font-display text-[40px] leading-[1.04] text-pm-ink sm:text-[50px]">{m.title}</h1>
        <p className="mt-4 text-[18px] leading-relaxed text-pm-ink/85">
          <Rich text={m.thesis} />
        </p>
        <nav aria-label="On this page" className="-mx-4 mt-5 overflow-x-auto px-4 pb-1">
          <ul className="flex gap-2">
            {[...headings, "Practice", "Reflect", "This week"].map((h) => (
              <li key={h}>
                <a
                  href={`#${slug(h)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(slug(h))?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="block whitespace-nowrap rounded-full border border-pm-line bg-pm-surface px-3 py-1.5 text-xs font-semibold text-pm-ink-2 hover:text-pm-ink"
                >
                  {h}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <Blocks blocks={m.blocks} />

      <SectionTitle id="practice">Practice</SectionTitle>
      <p className="mb-4 text-[15px] text-pm-ink-2">Pick an answer. Every option gets an explanation, because the traps teach as much as the right answer.</p>
      <Quiz moduleId={m.id} scenarios={m.quiz} />

      <SectionTitle id="reflect">Reflect</SectionTitle>
      <div className="space-y-4">
        {m.reflect.map((q, i) => (
          <TextArea
            key={i}
            label={q}
            rows={3}
            value={reflect[i] ?? ""}
            onChange={(e) => {
              const v = e.target.value;
              setReflect((r) => {
                const nextR = [...r];
                nextR[i] = v;
                return nextR;
              });
            }}
            placeholder="Your answer is saved on this device and included in Notes & export."
          />
        ))}
      </div>

      <SectionTitle id="this-week">This week</SectionTitle>
      <div className="rounded-2xl border border-pm-line bg-pm-surface p-2">
        {m.actions.map((a, i) => (
          <Check
            strike
            key={i}
            checked={!!actions[i]}
            onChange={(v) =>
              setActions((cur) => {
                const nextA = [...cur];
                nextA[i] = v;
                return nextA;
              })
            }
          >
            {a}
          </Check>
        ))}
      </div>

      <details className="mt-6 rounded-2xl border border-pm-line bg-pm-surface p-4">
        <summary className="cursor-pointer font-semibold">
          {m.cards.length} flashcards added to your Review deck
        </summary>
        <ul className="mt-3 space-y-2 text-[15px]">
          {m.cards.map((c) => (
            <li key={c.q}>
              <strong>{c.q}</strong> <span className="text-pm-ink-2">{c.a}</span>
            </li>
          ))}
        </ul>
      </details>

      <div className="mt-10 flex flex-col gap-3 border-t border-pm-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Button variant={done ? "soft" : "primary"} onClick={() => setProgress((p) => ({ ...p, [m.id]: !done }))}>
          {done ? "✓ Marked done (undo)" : "Mark module as done"}
        </Button>
        <div className="flex gap-2">
          {prev && (
            <Button variant="ghost" onClick={() => go(`/pm/m/${prev.id}`)}>
              ← {prev.short}
            </Button>
          )}
          {next && (
            <Button onClick={() => go(`/pm/m/${next.id}`)}>
              {next.short} →
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
