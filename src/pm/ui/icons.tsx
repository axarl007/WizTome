const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const Icon = {
  learn: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden {...base}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
      <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
      <path d="M9 7h7M9 11h5" />
    </svg>
  ),
  tools: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden {...base}>
      <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
      <path d="M17.25 13.5v7.5M13.5 17.25H21" />
    </svg>
  ),
  review: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden {...base}>
      <rect x="6" y="3" width="14" height="16" rx="2.5" />
      <path d="M4 7v12.5A2.5 2.5 0 0 0 6.5 22H16" />
      <path d="M10 9.5h6M10 13h4" />
    </svg>
  ),
  plan: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden {...base}>
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
      <path d="m8.5 15 2 2 4.5-4.5" />
    </svg>
  ),
  notes: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden {...base}>
      <path d="M14 3H6.5A2.5 2.5 0 0 0 4 5.5v13A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V9z" />
      <path d="M14 3v6h6M8 13h8M8 17h5" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden {...base}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  ),
  back: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden {...base}>
      <path d="M15 5l-7 7 7 7" />
    </svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden {...base}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden {...base}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
    </svg>
  ),
  auto: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden {...base}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5v17" />
      <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden {...base} strokeWidth={2.4}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  ),
};
