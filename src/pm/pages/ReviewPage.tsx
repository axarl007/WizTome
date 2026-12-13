import { useMemo, useState } from "react";
import { go } from "../../router";
import { MODULES } from "../content";
import { addDaysISO, todayISO, usePersisted } from "../storage";
import { Button, Segmented } from "../ui/kit";

interface CardState {
  box: number;
  due: string;
}
const INTERVALS = [0, 1, 3, 7, 14, 30, 60];

interface DeckCard {
  id: string;
  moduleId: string;
  moduleTitle: string;
  book: string;
  q: string;
  a: string;
}

const ALL: DeckCard[] = MODULES.flatMap((m) =>
  m.cards.map((c, i) => ({ id: `${m.id}:${i}`, moduleId: m.id, moduleTitle: m.short, book: m.book, q: c.q, a: c.a })),
);

function isDue(s: CardState | undefined) {
  return !s || s.due <= todayISO();
}

/** Cards unlock once you open their module. */
export function useDueCount() {
  const [visited] = usePersisted<Record<string, boolean>>("visited", {});
  const [states] = usePersisted<Record<string, CardState>>("cards", {});
  return ALL.filter((c) => visited[c.moduleId] && isDue(states[c.id])).length;
}

export function ReviewPage() {
  const [visited] = usePersisted<Record<string, boolean>>("visited", {});
  const [states, setStates] = usePersisted<Record<string, CardState>>("cards", {});
  const [scope, setScope] = useState<"due" | "all">("due");
  const [flipped, setFlipped] = useState(false);
  const [skipped, setSkipped] = useState<string[]>([]);

  const unlocked = useMemo(() => ALL.filter((c) => visited[c.moduleId]), [visited]);
  const queue = unlocked.filter((c) => (scope === "all" || isDue(states[c.id])) && !skipped.includes(c.id));
  const card = queue[0];

  const grade = (g: "again" | "good" | "easy") => {
    if (!card) return;
    const cur = states[card.id] ?? { box: 0, due: todayISO() };
    let box = cur.box;
    if (g === "again") box = 0;
    if (g === "good") box = Math.min(box + 1, INTERVALS.length - 1);
    if (g === "easy") box = Math.min(box + 2, INTERVALS.length - 1);
    const due = addDaysISO(INTERVALS[box]);
    setStates((s) => ({ ...s, [card.id]: { box, due } }));
    // "Again" cards stay due today; move them to the back of this session's queue.
    setSkipped((sk) => [...sk, card.id]);
    setFlipped(false);
  };

  const mastered = unlocked.filter((c) => (states[c.id]?.box ?? 0) >= 3).length;

  return (
    <div>
      <h1 className="font-display text-[44px] leading-none text-pm-ink">Review</h1>
      <p className="mt-3 text-[16px] leading-relaxed text-pm-ink-2">
        Spaced repetition: cards you know come back less often. A module's cards unlock when you open it. {unlocked.length} unlocked of {ALL.length}, {mastered} well known.
      </p>
      <div className="mt-4">
        <Segmented
          label="Which cards"
          value={scope}
          onChange={(v) => {
            setScope(v);
            setSkipped([]);
            setFlipped(false);
          }}
          options={[
            { value: "due", label: "Due now" },
            { value: "all", label: "Cram all unlocked" },
          ]}
        />
      </div>

      {unlocked.length === 0 ? (
        <Empty text="Open a module to unlock its cards." action={() => go("/pm/m/start")} label="Start with “Read this first”" />
      ) : !card ? (
        <Empty
          text={skipped.length ? "Session done. Cards you marked “Again” will come back next session." : "Nothing due. Come back tomorrow, or cram all unlocked cards."}
          action={() => {
            setSkipped([]);
            setScope("all");
          }}
          label="Cram all unlocked"
        />
      ) : (
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold text-pm-ink-2">
            {queue.length} left · from <button type="button" className="underline" onClick={() => go(`/pm/m/${card.moduleId}`)}>{card.moduleTitle}</button>
          </p>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-live="polite"
            className={`pm-press relative flex min-h-[260px] w-full flex-col justify-center rounded-3xl border-2 p-6 text-left shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)] ${
              card.book === "hooked" ? "border-pm-hooked" : card.book === "nrr" ? "border-pm-nrr" : "border-pm-ink"
            } bg-pm-surface`}
          >
            <span className="absolute top-4 left-6 text-[11px] font-extrabold uppercase tracking-[0.14em] text-pm-ink-2">{flipped ? "Answer" : "Question · tap to flip"}</span>
            <span className={`font-display leading-snug text-pm-ink ${flipped ? "text-[24px]" : "text-[30px]"}`}>{flipped ? card.a : card.q}</span>
            {flipped && <span className="mt-4 text-sm text-pm-ink-2">{card.q}</span>}
          </button>
          {flipped ? (
            <div className="mt-4 grid grid-cols-3 gap-2">
              <Button onClick={() => grade("again")}>Again</Button>
              <Button onClick={() => grade("good")}>Good</Button>
              <Button variant="primary" onClick={() => grade("easy")}>
                Easy
              </Button>
            </div>
          ) : (
            <Button variant="primary" className="mt-4 w-full" onClick={() => setFlipped(true)}>
              Show answer
            </Button>
          )}
          <p className="mt-3 text-center text-xs text-pm-ink-2">Say your answer out loud before you flip. Retrieval is what makes it stick.</p>
        </div>
      )}
    </div>
  );
}

function Empty({ text, action, label }: { text: string; action: () => void; label: string }) {
  return (
    <div className="mt-8 rounded-3xl border border-dashed border-pm-line p-8 text-center">
      <p className="text-[16px] text-pm-ink-2">{text}</p>
      <Button className="mt-4" onClick={action}>
        {label}
      </Button>
    </div>
  );
}
