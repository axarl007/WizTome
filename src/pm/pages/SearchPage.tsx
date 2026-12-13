import { useEffect, useMemo, useRef, useState } from "react";
import { go } from "../../router";
import { MODULES, moduleLabel } from "../content";
import type { Block } from "../types";
import { TOOLS } from "../tools/registry";

function blockText(b: Block): string {
  switch (b.t) {
    case "p":
    case "h":
      return b.text;
    case "list":
      return b.items.join(" ");
    case "callout":
      return [b.title, b.text ?? "", ...(b.items ?? [])].join(" ");
    case "compare":
      return [...b.left.items, ...b.right.items].join(" ");
    case "table":
      return [...b.head, ...b.rows.flat()].join(" ");
    case "script":
      return b.lines.map((l) => l.text).join(" ");
    case "steps":
      return b.items.map((s) => `${s.title} ${s.text}`).join(" ");
    case "tool":
      return "";
  }
}

const strip = (s: string) => s.replace(/\*\*|`/g, "");

interface Hit {
  key: string;
  path: string;
  kicker: string;
  title: string;
  snippet: string;
  score: number;
}

const INDEX = [
  ...MODULES.map((m) => ({
    key: m.id,
    path: `/pm/m/${m.id}`,
    kicker: moduleLabel(m),
    title: m.title,
    head: `${m.title} ${m.short} ${m.thesis}`,
    body: strip([...m.blocks.map(blockText), ...m.cards.map((c) => `${c.q} ${c.a}`), ...m.quiz.map((q) => `${q.title} ${q.prompt}`)].join(" ")),
  })),
  ...TOOLS.map((t) => ({ key: `tool-${t.id}`, path: `/pm/tools/${t.id}`, kicker: "Tool", title: t.title, head: `${t.title} ${t.blurb}`, body: t.blurb })),
];

export function SearchPage() {
  const [q, setQ] = useState(() => sessionStorage.getItem("wt.pm.q") ?? "");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => inputRef.current?.focus(), []);
  useEffect(() => sessionStorage.setItem("wt.pm.q", q), [q]);

  const hits = useMemo<Hit[]>(() => {
    const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
    if (!terms.length) return [];
    const res: Hit[] = [];
    for (const d of INDEX) {
      const head = d.head.toLowerCase();
      const body = d.body.toLowerCase();
      if (!terms.every((t) => head.includes(t) || body.includes(t))) continue;
      const score = terms.reduce((a, t) => a + (head.includes(t) ? 5 : 0) + Math.min(body.split(t).length - 1, 5), 0);
      const first = body.indexOf(terms[0]);
      const start = Math.max(0, first - 70);
      const snippet = first >= 0 ? `${start > 0 ? "…" : ""}${d.body.slice(start, first + 130)}…` : d.body.slice(0, 160);
      res.push({ key: d.key, path: d.path, kicker: d.kicker, title: d.title, snippet, score });
    }
    return res.sort((a, b) => b.score - a.score);
  }, [q]);

  return (
    <div>
      <label className="block">
        <span className="sr-only">Search the playbook</span>
        <input
          ref={inputRef}
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search: keeper test, variable reward, payout…"
          className="w-full rounded-2xl border border-pm-line bg-pm-surface px-4 py-3.5 text-[17px] text-pm-ink placeholder:text-pm-ink-2/70 focus:border-pm-series focus:outline-none"
        />
      </label>
      {q.trim().length > 1 && (
        <p className="mt-3 text-sm text-pm-ink-2" role="status">
          {hits.length} result{hits.length === 1 ? "" : "s"}
        </p>
      )}
      <ul className="mt-3 space-y-2">
        {hits.map((h) => (
          <li key={h.key}>
            <button type="button" onClick={() => go(h.path)} className="pm-press w-full rounded-2xl border border-pm-line bg-pm-surface p-4 text-left hover:border-pm-ink-2">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-pm-ink-2">{h.kicker}</span>
              <span className="mt-0.5 block font-semibold text-pm-ink">{h.title}</span>
              <span className="mt-1 line-clamp-3 block text-sm leading-relaxed text-pm-ink-2">{h.snippet}</span>
            </button>
          </li>
        ))}
      </ul>
      {!q.trim() && (
        <div className="mt-6 flex flex-wrap gap-2">
          {["internal trigger", "scarcest resource", "dealer", "informed captain", "4A", "keeper test", "sunshine", "context brief", "downgraders", "payout"].map((s) => (
            <button key={s} type="button" onClick={() => setQ(s)} className="pm-press rounded-full border border-pm-line bg-pm-surface px-3 py-1.5 text-sm text-pm-ink-2 hover:text-pm-ink">
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
