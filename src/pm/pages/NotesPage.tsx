import { useMemo, useRef, useState } from "react";
import { go } from "../../router";
import { MODULES, PLAN, moduleLabel } from "../content";
import { allKeys, clearAll, readJSON, todayISO, useStorageVersion, writeJSON } from "../storage";
import { TOOLS } from "../tools/registry";
import { Button, copyText, downloadText } from "../ui/kit";

function buildMarkdown(): string {
  const out: string[] = [`# PM Playbook notes: Hooked × No Rules Rules`, `_Exported ${todayISO()}_`, ""];
  const progress = readJSON<Record<string, boolean>>("progress", {});
  out.push(`Modules done: ${MODULES.filter((m) => progress[m.id]).length}/${MODULES.length}`, "");

  const modParts: string[] = [];
  for (const m of MODULES) {
    const reflect = readJSON<string[]>(`reflect.${m.id}`, []);
    const actions = readJSON<boolean[]>(`actions.${m.id}`, []);
    const quiz = readJSON<Record<number, number>>(`quiz.${m.id}`, {});
    const answered = Object.keys(quiz).length;
    const best = Object.entries(quiz).filter(([si, oi]) => m.quiz[Number(si)]?.options[oi]?.verdict === "best").length;
    const hasReflect = reflect.some((r) => r && r.trim());
    const hasAction = actions.some(Boolean);
    if (!hasReflect && !hasAction && !answered) continue;
    modParts.push(`### ${moduleLabel(m)}: ${m.title}`);
    if (answered) modParts.push(`Scenarios: ${best}/${answered} strongest moves`);
    m.reflect.forEach((q, i) => {
      if (reflect[i]?.trim()) modParts.push(`**${q}**`, "", reflect[i].trim(), "");
    });
    if (hasAction) {
      modParts.push("This week:");
      m.actions.forEach((a, i) => modParts.push(`- [${actions[i] ? "x" : " "}] ${a}`));
    }
    modParts.push("");
  }
  if (modParts.length) out.push("## Reflections & actions", "", ...modParts);

  const toolParts: string[] = [];
  for (const t of TOOLS) {
    const md = t.md();
    if (md) toolParts.push(`### ${t.title}`, "", md, "");
  }
  if (toolParts.length) out.push("## Tool outputs", "", ...toolParts);

  const plan = readJSON<Record<string, boolean>>("plan", {});
  out.push("## 30-day plan", "");
  for (const w of PLAN) {
    out.push(`**${w.title}**`);
    w.items.forEach((i) => out.push(`- [${plan[i.id] ? "x" : " "}] ${i.text}`));
    out.push("");
  }
  return out.join("\n");
}

export function NotesPage() {
  // Rebuild whenever anything in storage changes.
  const version = useStorageVersion();
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const md = useMemo(() => buildMarkdown(), [version]);

  const flash = (m: string) => {
    setMsg(m);
    setTimeout(() => setMsg(""), 2500);
  };

  const backup = () => {
    const data: Record<string, unknown> = {};
    for (const k of allKeys()) data[k] = readJSON(k, null);
    downloadText(`pm-playbook-backup-${todayISO()}.json`, JSON.stringify({ app: "wiztome-pm", version: 1, data }, null, 2), "application/json");
  };

  const restore = async (file: File) => {
    try {
      const parsed = JSON.parse(await file.text());
      if (parsed?.app !== "wiztome-pm" || typeof parsed.data !== "object") throw new Error("bad file");
      for (const [k, v] of Object.entries(parsed.data as Record<string, unknown>)) writeJSON(k, v);
      flash("Restored. Your notes and progress are back.");
    } catch {
      flash("That file isn't a PM Playbook backup.");
    }
  };

  return (
    <div>
      <h1 className="font-display text-[44px] leading-none text-pm-ink">Notes & export</h1>
      <p className="mt-3 text-[16px] leading-relaxed text-pm-ink-2">
        Everything you wrote (reflections, checklists, tool outputs, plan progress) gathered into one Markdown document. Paste it into your notes app, a doc, or a 1:1 with your manager.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button variant="primary" onClick={() => downloadText(`pm-playbook-notes-${todayISO()}.md`, md)}>
          Download .md
        </Button>
        <Button onClick={async () => flash((await copyText(md)) ? "Copied to clipboard." : "Copy failed. Use download instead.")}>Copy</Button>
      </div>
      {msg && (
        <p role="status" className="mt-3 text-sm font-semibold text-pm-good">
          {msg}
        </p>
      )}
      <pre className="mt-5 max-h-[60vh] overflow-auto whitespace-pre-wrap rounded-2xl border border-pm-line bg-pm-surface p-4 font-code text-[13px] leading-relaxed text-pm-ink">{md}</pre>

      <section className="mt-10 rounded-2xl border border-pm-line bg-pm-surface p-4 sm:p-5">
        <h2 className="font-display text-[26px] text-pm-ink">Backup & move devices</h2>
        <p className="mt-1 text-[15px] leading-relaxed text-pm-ink-2">
          Your data lives only in this browser. The installed app and the single-file offline copy keep separate data. Use a backup file to move between them.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={backup}>Download backup (.json)</Button>
          <Button onClick={() => fileRef.current?.click()}>Restore from backup</Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) restore(f);
              e.target.value = "";
            }}
          />
          <Button
            variant="ghost"
            className="text-pm-bad"
            onClick={() => {
              if (window.confirm("Erase all progress, notes and tool data on this device? This can't be undone.")) {
                clearAll();
                flash("Everything was reset.");
                go("/pm");
              }
            }}
          >
            Reset everything
          </Button>
        </div>
      </section>
    </div>
  );
}
