import { go } from "../../router";
import { BOOKS, MODULES, PLAN, moduleLabel } from "../content";
import { usePersisted } from "../storage";
import type { BookId } from "../types";
import { Icon } from "../ui/icons";

const SPINE: Record<BookId, string> = {
  start: "bg-pm-surface-2 text-pm-ink",
  hooked: "bg-pm-hooked text-[#1c1a17]",
  nrr: "bg-[#141414] text-white",
  synthesis: "bg-pm-surface-2 text-pm-ink",
};

export function LearnHome() {
  const [progress] = usePersisted<Record<string, boolean>>("progress", {});
  const [last] = usePersisted<string>("last", "");
  const [plan] = usePersisted<Record<string, boolean>>("plan", {});
  const done = MODULES.filter((m) => progress[m.id]).length;
  const planTotal = PLAN.reduce((a, w) => a + w.items.length, 0);
  const planDone = PLAN.reduce((a, w) => a + w.items.filter((i) => plan[i.id]).length, 0);
  const resume = MODULES.find((m) => m.id === last && !progress[m.id]) ?? MODULES.find((m) => !progress[m.id]);

  return (
    <div>
      <header>
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-pm-ink-2">WizTome · PM Playbook</p>
        <h1 className="mt-2 font-display text-[44px] leading-[1.02] text-pm-ink sm:text-[56px]">
          Hooked <span className="italic text-pm-ink-2">×</span> No Rules Rules
        </h1>
        <p className="mt-4 max-w-[560px] text-[17px] leading-relaxed text-pm-ink/85">
          Both books, applied to a restaurant partner app and to an IC PM's squad. Every concept comes with partner-app scenarios, an evidence check, and a tool you can use at work. It all works offline.
        </p>
      </header>

      <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        <Stat label="Modules done" value={`${done}/${MODULES.length}`} />
        <Stat label="Plan steps" value={`${planDone}/${planTotal}`} />
        <Stat label="Tools" value="10" />
      </div>

      {resume && (
        <button
          type="button"
          onClick={() => go(`/pm/m/${resume.id}`)}
          className="pm-press group mt-6 flex w-full items-center gap-4 rounded-3xl bg-pm-ink p-5 text-left text-pm-bg shadow-xl"
        >
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.14em] opacity-70">{done === 0 ? "Start here" : "Continue"}</p>
            <p className="mt-1 font-display text-[28px] leading-tight">{resume.title}</p>
            <p className="mt-1 text-sm opacity-75">
              {moduleLabel(resume)} · {resume.minutes} min
            </p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pm-bg text-pm-ink transition-transform group-hover:translate-x-1">→</span>
        </button>
      )}

      {BOOKS.map((b) => {
        const mods = MODULES.filter((m) => m.book === b.id);
        const bookDone = mods.filter((m) => progress[m.id]).length;
        return (
          <section key={b.id} className="mt-12" aria-labelledby={`book-${b.id}`}>
            <div className={`flex items-end justify-between gap-3 rounded-2xl px-4 py-3 ${SPINE[b.id]}`}>
              <div>
                <h2 id={`book-${b.id}`} className="font-display text-[30px] leading-none">
                  {b.title}
                </h2>
                {b.author && <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] opacity-75">{b.author}</p>}
              </div>
              <span className="text-sm font-bold tabular-nums opacity-80">
                {bookDone}/{mods.length}
              </span>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-pm-ink-2">{b.blurb}</p>
            <ol className="mt-3 divide-y divide-pm-line overflow-hidden rounded-2xl border border-pm-line bg-pm-surface">
              {mods.map((m) => (
                <li key={m.id}>
                  <button type="button" onClick={() => go(`/pm/m/${m.id}`)} className="pm-press flex w-full items-start gap-3 px-4 py-4 text-left hover:bg-pm-surface-2">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        progress[m.id] ? "bg-pm-good text-white" : "border border-pm-line text-pm-ink-2"
                      }`}
                      aria-label={progress[m.id] ? "Done" : undefined}
                    >
                      {progress[m.id] ? Icon.check : m.book === "hooked" || m.book === "nrr" ? m.index : "•"}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug text-pm-ink">{m.title}</span>
                      <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-pm-ink-2">{m.thesis}</span>
                    </span>
                    <span className="shrink-0 pt-0.5 text-xs tabular-nums text-pm-ink-2">{m.minutes}m</span>
                  </button>
                </li>
              ))}
            </ol>
          </section>
        );
      })}

      <p className="mt-12 text-xs leading-relaxed text-pm-ink-2">
        Concepts are explained in my own words, and the examples are original: nothing is reproduced from either book. Read the books for the stories and the full argument. Partner-app details are illustrative assumptions, not internal data.
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-pm-line bg-pm-surface px-3 py-3">
      <p className="text-[22px] font-bold leading-none text-pm-ink">{value}</p>
      <p className="mt-1 text-xs text-pm-ink-2">{label}</p>
    </div>
  );
}
