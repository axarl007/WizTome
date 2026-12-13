import { useEffect, useState, type ReactNode } from "react";
import { back, go } from "../router";
import { usePersisted } from "./storage";
import { Icon } from "./ui/icons";
import { LearnHome } from "./pages/LearnHome";
import { ModulePage } from "./pages/ModulePage";
import { ToolsPage, ToolPage } from "./pages/ToolsPages";
import { ReviewPage, useDueCount } from "./pages/ReviewPage";
import { PlanPage } from "./pages/PlanPage";
import { NotesPage } from "./pages/NotesPage";
import { SearchPage } from "./pages/SearchPage";
import { getModule } from "./content";
import { getTool } from "./tools/registry";

type Tab = "learn" | "tools" | "review" | "plan" | "notes";
type Theme = "system" | "light" | "dark";

const TABS: { id: Tab; label: string; path: string; icon: ReactNode }[] = [
  { id: "learn", label: "Learn", path: "/pm", icon: Icon.learn },
  { id: "tools", label: "Tools", path: "/pm/tools", icon: Icon.tools },
  { id: "review", label: "Review", path: "/pm/review", icon: Icon.review },
  { id: "plan", label: "30 days", path: "/pm/plan", icon: Icon.plan },
  { id: "notes", label: "Notes", path: "/pm/notes", icon: Icon.notes },
];

function useOnline() {
  const [online, setOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}

export function PmApp({ path }: { path: string }) {
  const seg = path.split("?")[0].split("/").filter(Boolean); // ["pm", ...]
  const [theme, setTheme] = usePersisted<Theme>("theme", "system");
  const online = useOnline();
  const due = useDueCount();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [path]);

  let tab: Tab = "learn";
  let page: ReactNode;
  let title = "PM Playbook";
  let depth = 1;

  if (seg[1] === "m" && seg[2]) {
    const m = getModule(seg[2]);
    page = m ? <ModulePage module={m} /> : <NotFound />;
    title = m?.short ?? "Not found";
    depth = 2;
  } else if (seg[1] === "tools" && seg[2]) {
    const t = getTool(seg[2]);
    page = t ? <ToolPage tool={t} /> : <NotFound />;
    title = t?.title ?? "Not found";
    tab = "tools";
    depth = 2;
  } else if (seg[1] === "tools") {
    page = <ToolsPage />;
    title = "Tools";
    tab = "tools";
  } else if (seg[1] === "review") {
    page = <ReviewPage />;
    title = "Review";
    tab = "review";
  } else if (seg[1] === "plan") {
    page = <PlanPage />;
    title = "30-day plan";
    tab = "plan";
  } else if (seg[1] === "notes") {
    page = <NotesPage />;
    title = "Notes & export";
    tab = "notes";
  } else if (seg[1] === "search") {
    page = <SearchPage />;
    title = "Search";
    depth = 2;
  } else {
    page = <LearnHome />;
  }

  const nextTheme: Record<Theme, Theme> = { system: "light", light: "dark", dark: "system" };
  const themeIcon = theme === "light" ? Icon.sun : theme === "dark" ? Icon.moon : Icon.auto;

  return (
    <div className="pm pm-grain min-h-screen" data-theme={theme === "system" ? undefined : theme}>
      <a href="#pm-main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-pm-ink focus:px-3 focus:py-2 focus:text-pm-bg">
        Skip to content
      </a>
      <div className="lg:grid lg:grid-cols-[264px_1fr]">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen flex-col border-r border-pm-line bg-pm-surface/70 px-4 py-6 backdrop-blur lg:flex">
          <button type="button" onClick={() => go("/")} className="mb-1 text-left text-xs font-semibold text-pm-ink-2 hover:text-pm-ink">
            ← WizTome library
          </button>
          <button type="button" onClick={() => go("/pm")} className="text-left">
            <span className="block font-display text-[34px] leading-none text-pm-ink">PM Playbook</span>
            <span className="mt-1 block text-xs font-semibold text-pm-ink-2">Hooked × No Rules Rules</span>
          </button>
          <nav className="mt-8 space-y-1" aria-label="Primary">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => go(t.path)}
                aria-current={tab === t.id && depth === 1 ? "page" : undefined}
                className={`pm-press flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-[15px] font-semibold ${
                  tab === t.id ? "bg-pm-ink text-pm-bg" : "text-pm-ink-2 hover:bg-pm-surface-2 hover:text-pm-ink"
                }`}
              >
                {t.icon}
                <span className="flex-1 text-left">{t.label}</span>
                {t.id === "review" && due > 0 && <span className="rounded-full bg-pm-nrr px-2 text-xs font-bold text-white">{due}</span>}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go("/pm/search")}
              className="pm-press flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-[15px] font-semibold text-pm-ink-2 hover:bg-pm-surface-2 hover:text-pm-ink"
            >
              {Icon.search}
              <span>Search</span>
            </button>
          </nav>
          <div className="mt-auto space-y-3">
            {!online && <OfflinePill />}
            <button
              type="button"
              onClick={() => setTheme(nextTheme[theme])}
              className="pm-press flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-pm-ink-2 hover:bg-pm-surface-2 hover:text-pm-ink"
            >
              {themeIcon} Theme: {theme}
            </button>
          </div>
        </aside>

        <div className="min-w-0">
          {/* Mobile header */}
          <header className="sticky top-0 z-30 flex h-14 items-center gap-1 border-b border-pm-line bg-pm-bg/85 px-2 backdrop-blur-md lg:hidden">
            {depth > 1 ? (
              <button type="button" aria-label="Back" onClick={() => back("/pm")} className="pm-press flex h-11 w-11 items-center justify-center rounded-xl text-pm-ink">
                {Icon.back}
              </button>
            ) : (
              <button type="button" aria-label="WizTome library" onClick={() => go("/")} className="pm-press flex h-11 w-11 items-center justify-center rounded-xl text-pm-ink-2">
                {Icon.back}
              </button>
            )}
            <p className="min-w-0 flex-1 truncate text-[15px] font-bold text-pm-ink">{title}</p>
            {!online && <OfflinePill compact />}
            <button type="button" aria-label="Search" onClick={() => go("/pm/search")} className="pm-press flex h-11 w-11 items-center justify-center rounded-xl text-pm-ink-2">
              {Icon.search}
            </button>
            <button
              type="button"
              aria-label={`Theme: ${theme}. Switch.`}
              onClick={() => setTheme(nextTheme[theme])}
              className="pm-press flex h-11 w-11 items-center justify-center rounded-xl text-pm-ink-2"
            >
              {themeIcon}
            </button>
          </header>

          <main id="pm-main" key={path} className="pm-enter mx-auto w-full max-w-[760px] px-4 pt-6 pb-32 sm:px-6 lg:pt-12 lg:pb-20">
            {page}
          </main>
        </div>
      </div>

      {/* Mobile tab bar */}
      <nav className="pm-safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-pm-line bg-pm-surface/92 backdrop-blur-md lg:hidden" aria-label="Primary">
        <div className="mx-auto flex max-w-lg">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => go(t.path)}
              aria-current={tab === t.id ? "page" : undefined}
              className={`pm-press relative flex min-h-[60px] flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${tab === t.id ? "text-pm-ink" : "text-pm-ink-2"}`}
            >
              {tab === t.id && <span className="absolute top-0 h-[3px] w-8 rounded-b-full bg-pm-ink" />}
              {t.icon}
              {t.label}
              {t.id === "review" && due > 0 && (
                <span className="absolute top-2 left-1/2 ml-2 min-w-5 rounded-full bg-pm-nrr px-1.5 text-[10px] leading-5 text-white">{due}</span>
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function OfflinePill({ compact }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-pm-surface-2 px-2.5 py-1 text-xs font-semibold text-pm-ink-2" role="status">
      <span className="h-1.5 w-1.5 rounded-full bg-pm-warn" />
      {compact ? "Offline" : "Offline · everything still works"}
    </span>
  );
}

function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="font-display text-4xl">Not here</p>
      <button type="button" onClick={() => go("/pm")} className="mt-4 font-semibold underline">
        Back to the playbook
      </button>
    </div>
  );
}
