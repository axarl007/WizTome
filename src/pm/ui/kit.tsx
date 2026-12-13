import type { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes } from "react";

/** Inline formatting: **bold** and `code`. Content is authored in this repo, never user HTML. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**"))
          return (
            <strong key={i} className="font-semibold text-pm-ink">
              {part.slice(2, -2)}
            </strong>
          );
        if (part.startsWith("`") && part.endsWith("`"))
          return (
            <code key={i} className="rounded bg-pm-surface-2 px-1 py-0.5 font-code text-[0.9em]">
              {part.slice(1, -1)}
            </code>
          );
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-pm-line bg-pm-surface p-4 shadow-[0_1px_0_rgba(0,0,0,0.03),0_8px_24px_-12px_rgba(0,0,0,0.12)] sm:p-5 ${className}`}>
      {children}
    </div>
  );
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "soft"; size?: "sm" | "md" };

export function Button({ variant = "soft", size = "md", className = "", ...rest }: BtnProps) {
  const base = "pm-press inline-flex items-center justify-center gap-2 rounded-xl font-semibold disabled:opacity-40 disabled:pointer-events-none";
  const sizes = size === "sm" ? "min-h-9 px-3 text-sm" : "min-h-11 px-4 text-[15px]";
  const variants = {
    primary: "bg-pm-ink text-pm-bg hover:opacity-90",
    soft: "bg-pm-surface-2 text-pm-ink hover:bg-pm-line",
    ghost: "text-pm-ink-2 hover:text-pm-ink hover:bg-pm-surface-2",
  }[variant];
  return <button type="button" className={`${base} ${sizes} ${variants} ${className}`} {...rest} />;
}

export function Label({ children, hint }: { children: ReactNode; hint?: string }) {
  return (
    <span className="mb-1.5 block text-sm font-semibold text-pm-ink">
      {children}
      {hint && <span className="mt-0.5 block text-xs font-normal text-pm-ink-2">{hint}</span>}
    </span>
  );
}

const fieldCls =
  "w-full rounded-xl border border-pm-line bg-pm-bg px-3 py-2.5 text-[15px] text-pm-ink placeholder:text-pm-ink-2/70 focus:border-pm-series focus:outline-none";

export function TextField({ label, hint, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string }) {
  return (
    <label className="block">
      {label && <Label hint={hint}>{label}</Label>}
      <input className={fieldCls} {...rest} />
    </label>
  );
}

export function TextArea({ label, hint, rows = 3, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; hint?: string }) {
  return (
    <label className="block">
      {label && <Label hint={hint}>{label}</Label>}
      <textarea rows={rows} className={`${fieldCls} resize-y leading-relaxed`} {...rest} />
    </label>
  );
}

export function Select({
  label,
  hint,
  value,
  onChange,
  options,
}: {
  label?: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block">
      {label && <Label hint={hint}>{label}</Label>}
      <select className={fieldCls} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`pm-press min-h-10 rounded-full border px-3.5 text-sm font-semibold ${
              on ? "border-pm-ink bg-pm-ink text-pm-bg" : "border-pm-line bg-pm-surface text-pm-ink-2 hover:text-pm-ink"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Range({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  left,
  right,
  format,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  left?: string;
  right?: string;
  format?: (v: number) => string;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold text-pm-ink">{label}</span>
        <span className="tabular-nums text-pm-ink-2">{format ? format(value) : value}</span>
      </span>
      <input
        type="range"
        className="h-8 w-full"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      {(left || right) && (
        <span className="flex justify-between text-xs text-pm-ink-2">
          <span>{left}</span>
          <span>{right}</span>
        </span>
      )}
    </label>
  );
}

export function Check({ checked, onChange, children, strike = false }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode; strike?: boolean }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl px-1 py-2 hover:bg-pm-surface-2/60">
      <input
        type="checkbox"
        className="mt-1 h-5 w-5 shrink-0 accent-[var(--pm-series)]"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className={`text-[15px] leading-relaxed ${checked && strike ? "text-pm-ink-2 line-through decoration-pm-ink-2/50" : "text-pm-ink"}`}>{children}</span>
    </label>
  );
}

export function Pill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "good" | "warn" | "bad" | "hooked" | "nrr" }) {
  const map = {
    neutral: "bg-pm-surface-2 text-pm-ink-2",
    good: "bg-[color-mix(in_srgb,var(--pm-good)_14%,transparent)] text-pm-good",
    warn: "bg-[color-mix(in_srgb,var(--pm-warn)_16%,transparent)] text-pm-warn",
    bad: "bg-[color-mix(in_srgb,var(--pm-bad)_14%,transparent)] text-pm-bad",
    hooked: "bg-pm-hooked text-[#1c1a17]",
    nrr: "bg-pm-nrr text-white",
  }[tone];
  return <span className={`inline-flex h-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold ${map}`}>{children}</span>;
}

export function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mt-10 mb-3 scroll-mt-20 font-display text-[28px] leading-tight text-pm-ink sm:text-[32px]">
      {children}
    </h2>
  );
}

/** Download text as a file. Works offline (Blob URL), including from file://. */
export function downloadText(filename: string, text: string, type = "text/markdown") {
  const blob = new Blob([text], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}
