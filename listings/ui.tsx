"use client";

import type { CSSProperties, ReactNode } from "react";

export const SANS = "system-ui, -apple-system, 'Helvetica Neue', sans-serif";
export const MONO = "'SF Mono', 'Fira Mono', 'Consolas', monospace";

export const T = { xs: 12, sm: 13, base: 14, md: 15 } as const;

export const D = {
  page:        "var(--c-page)",
  panel:       "var(--c-panel)",
  panelAlt:    "var(--c-panel-alt)",
  bar:         "var(--c-bar)",
  bd:          "var(--c-bd)",
  bdStr:       "var(--c-bd-str)",
  text:        "var(--c-text)",
  t2:          "var(--c-t2)",
  t3:          "var(--c-t3)",
  sel:         "var(--c-sel)",
  selText:     "var(--c-sel-text)",
  hover:       "var(--c-hover)",
  disabled:    "var(--c-disabled)",
  act:         "var(--c-act)",
  actText:     "var(--c-act-text)",
  green:       "var(--c-green)",
  greenBg:     "var(--c-success-bg)",
  red:         "var(--c-red)",
  redBg:       "var(--c-danger-bg)",
  dangerBd:    "var(--c-danger-bd)",
  amber:       "var(--c-amber)",
  amberBg:     "var(--c-amber-bg)",
  rowSel:      "var(--c-row-selected)",
  rowPending:  "var(--c-row-pending)",
  rowOverlimit: "var(--c-row-overlimit)",
  chartGrid:   "var(--c-chart-grid)",
  shareHigh:   "var(--c-share-high)",
  shareMed:    "var(--c-share-med)",
  shareLow:    "var(--c-share-low)",
  badgeNew:    "var(--c-badge-new-bg)",
} as const;

export function SL({ children, mb = 6, style }: { children: ReactNode; mb?: number; style?: CSSProperties }) {
  return (
    <div style={{ fontSize: T.sm, fontWeight: 600, color: D.t3, textTransform: "uppercase", letterSpacing: "0.09em", lineHeight: 1.2, marginBottom: mb, fontFamily: SANS, ...style }}>
      {children}
    </div>
  );
}

export function Panel({ children, p = 20, style }: { children: ReactNode; p?: number; style?: CSSProperties }) {
  return (
    <div style={{ background: D.panel, border: `1px solid ${D.bd}`, borderRadius: 2, padding: p, ...style }}>
      {children}
    </div>
  );
}

export type BtnVariant = "primary" | "secondary" | "ghost" | "danger";

export function Btn({
  children,
  variant = "secondary",
  isPending,
  disabled,
  onClick,
  type = "button",
}: {
  children: ReactNode;
  variant?: BtnVariant;
  isPending?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: "submit" | "button" | "reset";
}) {
  const s: Record<BtnVariant, CSSProperties> = {
    primary:   { background: D.act, color: D.actText, border: `1px solid ${D.act}` },
    secondary: { background: D.panel, color: D.text, border: `1px solid ${D.bdStr}` },
    ghost:     { background: "none", color: D.t2, border: "1px solid transparent" },
    danger:    { background: D.panel, color: D.red, border: `1px solid ${D.red}` },
  };
  const isDisabled = isPending || disabled;
  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      style={{
        ...s[variant],
        padding: "9px 16px",
        borderRadius: 2,
        fontSize: T.md,
        fontWeight: 500,
        cursor: isDisabled ? "not-allowed" : "pointer",
        opacity: isDisabled ? 0.45 : undefined,
        fontFamily: SANS,
      }}
    >
      {children}
    </button>
  );
}
