import { go } from "../../router";
import { getModule } from "../content";
import { TOOLS, type ToolDef } from "../tools/registry";

const GROUPS: { id: ToolDef["book"]; title: string }[] = [
  { id: "hooked", title: "Hooked" },
  { id: "nrr", title: "No Rules Rules" },
  { id: "synthesis", title: "Capstone" },
];

export function ToolsPage() {
  return (
    <div>
      <h1 className="font-display text-[44px] leading-none text-pm-ink">Tools</h1>
      <p className="mt-3 text-[16px] leading-relaxed text-pm-ink-2">
        Working tools, not quizzes. Everything you enter is saved on this device and can be exported from Notes.
      </p>
      {GROUPS.map((g) => (
        <section key={g.id} className="mt-8">
          <h2 className="mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-pm-ink-2">{g.title}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {TOOLS.filter((t) => t.book === g.id).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => go(`/pm/tools/${t.id}`)}
                className="pm-press flex flex-col rounded-2xl border border-pm-line bg-pm-surface p-4 text-left hover:border-pm-ink-2"
              >
                <span
                  className={`mb-3 h-1.5 w-10 rounded-full ${t.book === "hooked" ? "bg-pm-hooked" : t.book === "nrr" ? "bg-pm-nrr" : "bg-pm-ink"}`}
                  aria-hidden
                />
                <span className="font-display text-[24px] leading-tight text-pm-ink">{t.title}</span>
                <span className="mt-1.5 text-sm leading-relaxed text-pm-ink-2">{t.blurb}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function ToolPage({ tool }: { tool: ToolDef }) {
  const C = tool.Component;
  const m = getModule(tool.moduleId);
  return (
    <div>
      <h1 className="font-display text-[40px] leading-[1.05] text-pm-ink">{tool.title}</h1>
      <p className="mt-3 text-[16px] leading-relaxed text-pm-ink-2">{tool.blurb}</p>
      {m && (
        <button type="button" onClick={() => go(`/pm/m/${m.id}`)} className="mt-2 text-sm font-semibold text-pm-ink underline decoration-pm-line underline-offset-4">
          Learn the idea first: {m.title} →
        </button>
      )}
      <div className="mt-6 rounded-3xl border border-pm-line bg-pm-surface p-4 sm:p-6">
        <C />
      </div>
    </div>
  );
}
