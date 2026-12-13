import { useEffect, useState } from "react";

/**
 * Tiny hash router. Hash routing works on GitHub Pages (no server rewrites),
 * inside an installed PWA, and from a local file:// copy of the single-file build.
 */
function readPath(): string {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw) return "/";
  return raw.startsWith("/") ? raw : `/${raw}`;
}

export function useHashPath(): string {
  const [path, setPath] = useState(readPath);
  useEffect(() => {
    const onChange = () => setPath(readPath());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return path;
}

export function go(path: string) {
  if (readPath() === path) return;
  window.location.hash = path;
}

export function back(fallback: string) {
  if (window.history.length > 1) window.history.back();
  else go(fallback);
}
