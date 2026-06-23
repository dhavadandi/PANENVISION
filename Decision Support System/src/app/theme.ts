// PANENVISION design tokens — government-tech / supply-chain control tower.
export const C = {
  bg: "#070B14",
  surface: "#0D1321",
  surface2: "#121A2B",
  surface3: "#16203400",
  border: "#1E2A3E",
  borderSoft: "#16203A",
  teal: "#2DD4BF",
  emerald: "#10B981",
  sky: "#38BDF8",
  amber: "#F59E0B",
  coral: "#FB7185",
  critical: "#EF4444",
  violet: "#A78BFA",
  text: "#F8FAFC",
  textSec: "#94A3B8",
  muted: "#64748B",
  mapRoute: "#4FD1C5",
  mapSupply: "#22C55E",
  mapDeficit: "#F43F5E",
  mapWatch: "#FBBF24",
} as const;

export const COMMODITY_COLOR: Record<string, string> = {
  Padi: "#22C55E",
  Jagung: "#F59E0B",
  Kedelai: "#EF4444",
  "Kacang Hijau": "#10B981",
  "Kacang Tanah": "#A78BFA",
  "Ubi Kayu": "#38BDF8",
  "Ubi Jalar": "#FB923C",
};

export const FONT = {
  head: "'IBM Plex Sans', system-ui, sans-serif",
  body: "'Inter', system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
} as const;

export const statusColor = (s: "surplus" | "deficit" | "watchlist"): string =>
  s === "surplus" ? C.mapSupply : s === "deficit" ? C.mapDeficit : C.mapWatch;
