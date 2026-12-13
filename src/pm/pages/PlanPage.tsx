import { go } from "../../router";
import { PLAN } from "../content";
import { usePersisted } from "../storage";
import { Check } from "../ui/kit";

export function PlanPage() {
  const [plan, setPlan] = usePersisted<Record<string, boolean>>("plan", {});
  const total = PLAN.reduce((a, w) => a + w.items.length, 0);
  const done = PLAN.reduce((a, w) => a + w.items.filter((i) => plan[i.id]).length, 0);
  const pct = Math.round((done / total) * 100);
  return (
    <div>
      <h1 className="font-display text-[44px] leading-none text-pm-ink">30-day plan</h1>
      <p className="mt-3 text-[16px] leading-relaxed text-pm-ink-2">
        Reading changes nothing on its own. This turns both books into four weeks of small, real moves in your actual job. Each step links to the module or tool it needs.
      </p>
      <div className="mt-5">
        <div className="mb-1 flex justify-between text-xs text-pm-ink-2">
          <span>Progress</span>
          <span className="tabular-nums">
            {done}/{total}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--pm-series)_18%,transparent)]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-pm-series transition-[width] duration-300" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div className="mt-8 space-y-6">
        {PLAN.map((w) => (
          <section key={w.title} className="rounded-3xl border border-pm-line bg-pm-surface p-4 sm:p-5">
            <h2 className="font-display text-[28px] leading-tight text-pm-ink">{w.title}</h2>
            <p className="mt-1 text-[15px] text-pm-ink-2">{w.goal}</p>
            <div className="mt-3">
              {w.items.map((it) => (
                <div key={it.id} className="flex items-start gap-2">
                  <div className="flex-1">
                    <Check strike checked={!!plan[it.id]} onChange={(v) => setPlan((p) => ({ ...p, [it.id]: v }))}>
                      {it.text}
                    </Check>
                  </div>
                  {it.link && (
                    <button type="button" onClick={() => go(it.link!)} className="pm-press mt-2 shrink-0 rounded-lg border border-pm-line px-2.5 py-1.5 text-xs font-bold text-pm-ink-2 hover:text-pm-ink">
                      {it.linkLabel} →
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
