import type { Scenario } from "../types";
import { usePersisted } from "../storage";
import { Button, Rich } from "./kit";

const VERDICT = {
  best: { label: "Strongest move", cls: "text-pm-good", ring: "border-pm-good" },
  partial: { label: "Half right", cls: "text-pm-warn", ring: "border-pm-warn" },
  wrong: { label: "Trap", cls: "text-pm-bad", ring: "border-pm-bad" },
} as const;

export function Quiz({ moduleId, scenarios }: { moduleId: string; scenarios: Scenario[] }) {
  const [answers, setAnswers] = usePersisted<Record<number, number>>(`quiz.${moduleId}`, {});
  return (
    <div className="space-y-6">
      {scenarios.map((s, si) => {
        const picked = answers[si];
        const answered = picked !== undefined;
        return (
          <div key={si} className="rounded-2xl border border-pm-line bg-pm-surface p-4 sm:p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-pm-ink-2">
              Scenario {si + 1} · {s.title}
            </p>
            <p className="mt-2 text-[16px] leading-relaxed text-pm-ink">
              <Rich text={s.prompt} />
            </p>
            <div className="mt-4 space-y-2.5" role="list">
              {s.options.map((o, oi) => {
                const v = VERDICT[o.verdict];
                const isPicked = picked === oi;
                return (
                  <div key={oi} role="listitem">
                    <button
                      type="button"
                      disabled={answered}
                      onClick={() => setAnswers((a) => ({ ...a, [si]: oi }))}
                      aria-pressed={isPicked}
                      className={`pm-press w-full rounded-xl border px-4 py-3 text-left text-[15px] leading-relaxed transition-colors ${
                        answered
                          ? isPicked
                            ? `${v.ring} bg-pm-surface-2`
                            : "border-pm-line opacity-90"
                          : "border-pm-line hover:border-pm-ink-2 hover:bg-pm-surface-2"
                      }`}
                    >
                      <span className="font-semibold text-pm-ink-2">{String.fromCharCode(65 + oi)}. </span>
                      <Rich text={o.text} />
                    </button>
                    {answered && (
                      <p className="mt-1.5 px-1 text-[14.5px] leading-relaxed text-pm-ink/85">
                        <span className={`font-bold ${v.cls}`}>
                          {o.verdict === "best" ? "✓" : o.verdict === "partial" ? "◐" : "✕"} {v.label}
                          {isPicked ? " · your pick" : ""}:{" "}
                        </span>
                        <Rich text={o.why} />
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            {answered && (
              <div className="mt-3 flex justify-end">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    setAnswers((a) => {
                      const next = { ...a };
                      delete next[si];
                      return next;
                    })
                  }
                >
                  Try again
                </Button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
