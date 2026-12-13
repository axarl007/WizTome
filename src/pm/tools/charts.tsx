import { useState } from "react";

/* Shared chart frame. Single-series charts: marks in --pm-series, text in ink tokens,
   hairline solid grid, dashed reference lines in secondary ink (see dataviz skill). */

const W = 600;
const H = 360;
const M = { top: 20, right: 20, bottom: 48, left: 92 };
const PW = W - M.left - M.right;
const PH = H - M.top - M.bottom;

/* ---------------- Habit zone ---------------- */

export const FREQ_LABELS = ["Rarely", "Monthly", "Weekly", "Few×/week", "Daily", "Many×/day"];
export const ZONE_T = 0.35;
export const BORDER_T = 0.25;

export function zoneScore(freq: number, utility: number) {
  return (utility / 10) * (freq / 5);
}

export interface ZonePoint {
  id: string;
  n: number;
  label: string;
  freq: number;
  utility: number;
  verdict: string;
}

export function HabitZoneChart({ points }: { points: ZonePoint[] }) {
  const [active, setActive] = useState<string | null>(null);
  const x = (u: number) => M.left + (u / 10) * PW;
  const y = (f: number) => M.top + PH - (f / 5) * PH;

  // Zone boundary: utility/10 * freq/5 = ZONE_T  ->  f = 5 * ZONE_T * 10 / u
  const curve: [number, number][] = [];
  for (let u = 10 * ZONE_T; u <= 10.0001; u += 0.1) curve.push([u, Math.min(5, (5 * ZONE_T * 10) / u)]);
  const boundary = curve.map(([u, f], i) => `${i ? "L" : "M"}${x(u).toFixed(1)},${y(f).toFixed(1)}`).join(" ");
  const region = `${boundary} L${x(10)},${y(5)} L${x(10 * ZONE_T)},${y(5)} Z`;

  // Nudge overlapping points so each stays visible and hoverable.
  const seen = new Map<string, number>();
  const placed = points.map((p) => {
    const key = `${p.freq}:${p.utility}`;
    const k = seen.get(key) ?? 0;
    seen.set(key, k + 1);
    return { ...p, cx: x(p.utility) + k * 14, cy: y(p.freq) };
  });
  const act = placed.find((p) => p.id === active);

  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Habit zone chart: frequency against perceived utility">
        {FREQ_LABELS.map((l, f) => (
          <g key={l}>
            <line x1={M.left} x2={W - M.right} y1={y(f)} y2={y(f)} className="stroke-pm-line" strokeWidth={1} />
            <text x={M.left - 10} y={y(f) + 4} textAnchor="end" className="fill-pm-ink-2 text-[12px]">
              {l}
            </text>
          </g>
        ))}
        {[0, 2, 4, 6, 8, 10].map((u) => (
          <text key={u} x={x(u)} y={H - M.bottom + 20} textAnchor="middle" className="fill-pm-ink-2 text-[12px] tabular-nums">
            {u}
          </text>
        ))}
        <text x={M.left + PW / 2} y={H - 8} textAnchor="middle" className="fill-pm-ink-2 text-[12px] font-semibold">
          Perceived utility →
        </text>
        <path d={region} className="fill-pm-series" fillOpacity={0.1} />
        <path d={boundary} fill="none" className="stroke-pm-ink-2" strokeWidth={1.5} strokeDasharray="6 4" />
        <text x={x(9.8)} y={y(4.75)} textAnchor="end" className="fill-pm-ink text-[13px] font-bold">
          Habit zone
        </text>
        <text x={x(9.8)} y={y(4.75) + 16} textAnchor="end" className="fill-pm-ink-2 text-[11px]">
          illustrative boundary
        </text>
        {placed.map((p) => (
          <g
            key={p.id}
            tabIndex={0}
            role="button"
            aria-label={`${p.n}. ${p.label}: ${FREQ_LABELS[p.freq]}, utility ${p.utility}. ${p.verdict}`}
            onMouseEnter={() => setActive(p.id)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(p.id)}
            onBlur={() => setActive(null)}
            className="cursor-pointer outline-none"
          >
            <circle cx={p.cx} cy={p.cy} r={16} fill="transparent" />
            <circle cx={p.cx} cy={p.cy} r={active === p.id ? 8 : 6} className="fill-pm-series stroke-pm-surface" strokeWidth={2} />
            <text x={p.cx + 10} y={p.cy - 8} className="fill-pm-ink text-[12px] font-bold">
              {p.n}
            </text>
          </g>
        ))}
      </svg>
      {act && (
        <div
          className="pointer-events-none absolute z-10 max-w-[220px] -translate-x-1/2 -translate-y-full rounded-xl border border-pm-line bg-pm-surface px-3 py-2 text-xs shadow-lg"
          style={{ left: `${(act.cx / W) * 100}%`, top: `${(act.cy / H) * 100 - 3}%` }}
        >
          <p className="font-bold text-pm-ink">
            {act.n}. {act.label}
          </p>
          <p className="text-pm-ink-2">
            {FREQ_LABELS[act.freq]} · utility {act.utility}/10
          </p>
          <p className="mt-1 text-pm-ink">{act.verdict}</p>
        </div>
      )}
    </figure>
  );
}

/* ---------------- Fogg behavior model ---------------- */

export const ACTION_LINE_K = 16; // motivation × ability needed to cross the line (illustrative)

export function FoggChart({ ability, motivation }: { ability: number; motivation: number }) {
  const [hover, setHover] = useState(false);
  const x = (a: number) => M.left + (a / 10) * PW;
  const y = (m: number) => M.top + PH - (m / 10) * PH;
  const pts: string[] = [];
  for (let a = ACTION_LINE_K / 10; a <= 10.0001; a += 0.1) pts.push(`${pts.length ? "L" : "M"}${x(a).toFixed(1)},${y(ACTION_LINE_K / a).toFixed(1)}`);
  const above = ability * motivation >= ACTION_LINE_K;

  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Fogg behavior model chart. Your action: ability ${ability.toFixed(1)}, motivation ${motivation}. ${above ? "Above" : "Below"} the action line.`}>
        {[0, 2, 4, 6, 8, 10].map((v) => (
          <g key={v}>
            <line x1={M.left} x2={W - M.right} y1={y(v)} y2={y(v)} className="stroke-pm-line" strokeWidth={1} />
            <text x={M.left - 10} y={y(v) + 4} textAnchor="end" className="fill-pm-ink-2 text-[12px] tabular-nums">
              {v}
            </text>
            <text x={x(v)} y={H - M.bottom + 20} textAnchor="middle" className="fill-pm-ink-2 text-[12px] tabular-nums">
              {v}
            </text>
          </g>
        ))}
        <text x={M.left + PW / 2} y={H - 8} textAnchor="middle" className="fill-pm-ink-2 text-[12px] font-semibold">
          Ability (hard → easy) →
        </text>
        <text x={20} y={M.top + PH / 2} textAnchor="middle" transform={`rotate(-90 20 ${M.top + PH / 2})`} className="fill-pm-ink-2 text-[12px] font-semibold">
          Motivation →
        </text>
        <path d={pts.join(" ")} fill="none" className="stroke-pm-ink-2" strokeWidth={1.5} strokeDasharray="6 4" />
        <text x={x(9.8)} y={y(2.2)} textAnchor="end" className="fill-pm-ink-2 text-[12px]">
          action line
        </text>
        <text x={x(9.6)} y={y(9.2)} textAnchor="end" className="fill-pm-ink text-[13px] font-bold">
          Trigger works
        </text>
        <text x={x(0.4)} y={y(0.6)} className="fill-pm-ink text-[13px] font-bold">
          Trigger fails
        </text>
        <g onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <circle cx={x(ability)} cy={y(motivation)} r={16} fill="transparent" />
          <circle cx={x(ability)} cy={y(motivation)} r={hover ? 9 : 7} className="fill-pm-series stroke-pm-surface" strokeWidth={2} />
          <text x={x(ability) + (ability > 7 ? -12 : 12)} y={y(motivation) - 10} textAnchor={ability > 7 ? "end" : "start"} className="fill-pm-ink text-[12px] font-bold">
            Your action
          </text>
        </g>
      </svg>
      <figcaption className="sr-only">
        Ability {ability.toFixed(1)} out of 10, motivation {motivation} out of 10.
      </figcaption>
    </figure>
  );
}

/* ---------------- Dissent rating strip (−10..+10) ---------------- */

export function RatingStrip({ ratings }: { ratings: { id: string; name: string; rating: number }[] }) {
  const [active, setActive] = useState<string | null>(null);
  const SW = 600;
  const SH = 96;
  const L = 24;
  const R = 24;
  const x = (r: number) => L + ((r + 10) / 20) * (SW - L - R);
  const counts = new Map<number, number>();
  const placed = ratings.map((r) => {
    const k = counts.get(r.rating) ?? 0;
    counts.set(r.rating, k + 1);
    return { ...r, cx: x(r.rating), cy: 44 - k * 14 };
  });
  const act = placed.find((p) => p.id === active);
  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${SW} ${SH}`} className="h-auto w-full" role="img" aria-label="Ratings from minus ten to plus ten">
        <line x1={L} x2={SW - R} y1={56} y2={56} className="stroke-pm-line" strokeWidth={1} />
        <line x1={x(0)} x2={x(0)} y1={8} y2={64} className="stroke-pm-ink-2" strokeWidth={1.5} strokeDasharray="6 4" />
        {[-10, -5, 0, 5, 10].map((v) => (
          <text key={v} x={x(v)} y={80} textAnchor="middle" className="fill-pm-ink-2 text-[12px] tabular-nums">
            {v > 0 ? `+${v}` : v}
          </text>
        ))}
        {placed.map((p) => (
          <g key={p.id} onMouseEnter={() => setActive(p.id)} onMouseLeave={() => setActive(null)}>
            <circle cx={p.cx} cy={p.cy} r={12} fill="transparent" />
            <circle cx={p.cx} cy={p.cy} r={6} className="fill-pm-series stroke-pm-surface" strokeWidth={2} />
          </g>
        ))}
      </svg>
      {act && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg border border-pm-line bg-pm-surface px-2.5 py-1.5 text-xs shadow-lg"
          style={{ left: `${(act.cx / SW) * 100}%`, top: `${(act.cy / SH) * 100 - 6}%` }}
        >
          <span className="font-bold text-pm-ink">{act.name || "Unnamed"}</span>{" "}
          <span className="tabular-nums text-pm-ink-2">{act.rating > 0 ? `+${act.rating}` : act.rating}</span>
        </div>
      )}
    </figure>
  );
}
