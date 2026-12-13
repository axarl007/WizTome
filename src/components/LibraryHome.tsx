import { go } from "../router";
import { accentGradient } from "../data/accentGradients";

const ART_OF_WAR = [
  {
    path: "/aow/leaders",
    title: "Founders & Leaders",
    description: "The Art of War, retold as 13 short stories for business leaders.",
    accentColor: "amber",
  },
  {
    path: "/aow/careers",
    title: "Early Career",
    description: "The same 13 lessons, retold for navigating your career.",
    accentColor: "sky",
  },
];

export function LibraryHome() {
  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">WizTome</h1>
        <p className="mt-2 text-neutral-400">Books, turned into things you can use.</p>
      </header>

      <button
        type="button"
        onClick={() => go("/pm")}
        className="group relative mb-8 flex w-full flex-col overflow-hidden rounded-3xl bg-[#f5f1ea] p-6 text-left text-[#1c1a17] shadow-2xl ring-1 ring-white/10 transition-transform hover:scale-[1.01] sm:p-8"
      >
        <div className="absolute top-0 right-0 flex h-full w-24 flex-col sm:w-32" aria-hidden>
          <div className="flex-1 bg-[#f3d417]" />
          <div className="flex-1 bg-[#141414]">
            <div className="mx-auto mt-4 h-10 w-3 bg-[#d7262e] sm:h-14 sm:w-4" />
          </div>
        </div>
        <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#5b554b]">New · PM Playbook · works offline</span>
        <span className="mt-2 max-w-[calc(100%-6rem)] font-display text-[40px] leading-[1.02] sm:text-[52px]">
          Hooked <span className="italic text-[#5b554b]">×</span> No Rules Rules
        </span>
        <span className="mt-3 max-w-[calc(100%-7rem)] text-[15px] leading-relaxed text-[#3b372f] sm:max-w-md">
          21 deep modules, 10 working tools, scenarios, spaced-repetition review and a 30-day plan, applied to a restaurant partner app and an IC PM's squad.
        </span>
        <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#1c1a17] px-4 py-2 text-sm font-bold text-[#f5f1ea]">Open the playbook →</span>
      </button>

      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-400">The Art of War, as stories</h2>
      <div className="grid w-full gap-4 sm:grid-cols-2">
        {ART_OF_WAR.map((c) => (
          <button
            key={c.path}
            type="button"
            onClick={() => go(c.path)}
            className={`group relative flex aspect-[4/3] w-full flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br text-left shadow-lg ring-1 ring-white/10 transition-transform hover:scale-[1.02] ${accentGradient(c.accentColor)}`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="relative z-10 p-5">
              <h3 className="text-xl font-bold text-white">{c.title}</h3>
              <p className="mt-2 text-sm text-white/80">{c.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
