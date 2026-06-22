"use client";

import { CartesianGrid, ComposedChart, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatMonth } from "@/lib/format";
import { useTheme } from "@/lib/theme-context";
import type { ForecastDto } from "@/types/domain";

import { D, T, SANS, MONO } from "@/components/shared/ui";

const MARGIN_FORECAST_COLOR = "#67e8f9";

const fmt = (v: string | number) =>
  new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(Number(v));

const kK = (n: number) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : `${Math.round(n / 1_000)}к`;

const ttStyle = {
  border: `1px solid ${D.bd}`, borderRadius: 2, fontSize: T.base,
  fontFamily: MONO, background: D.panel, boxShadow: "none", padding: "6px 10px",
};

const axisBase = {
  axisLine: false as const,
  tickLine: false as const,
  tick: { fill: D.t3, fontSize: T.sm, fontFamily: MONO },
};

const gridProps = {
  strokeDasharray: "2 4" as const,
  stroke: "var(--c-chart-grid)",
  vertical: false as const,
};

const chartMargin = { top: 4, right: 44, left: 0, bottom: 0 };

// Sub-section strip shared style
const subStrip: React.CSSProperties = {
  padding: "7px 16px",
  borderTop: `1px solid ${D.bd}`,
  borderBottom: `1px solid ${D.bd}`,
  background: D.panelAlt,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const subLabel: React.CSSProperties = {
  fontSize: T.sm,
  fontWeight: 600,
  color: D.t3,
  textTransform: "uppercase",
  letterSpacing: "0.07em",
};

interface Props {
  data: ForecastDto;
}

export function ForecastOverview({ data }: Props) {
  const { theme } = useTheme();
  const marginActualColor = theme === "dark" ? "#22d3ee" : "#0891b2";
  const { points, dataMonths } = data;

  const firstForecastMonth = points.find(
    (p) => p.forecastIncome !== null && p.actualIncome === null,
  )?.month;

  const marginPoints = points.map((p) => ({
    month: p.month,
    actualMargin:
      p.actualIncome !== null && p.actualIncome > 0
        ? Number((((p.actualIncome - (p.actualExpense ?? 0)) / p.actualIncome) * 100).toFixed(1))
        : null,
    forecastMargin:
      p.forecastIncome !== null && p.forecastIncome > 0
        ? Number((((p.forecastIncome - (p.forecastExpense ?? 0)) / p.forecastIncome) * 100).toFixed(1))
        : null,
    forecastMarginFar:
      p.forecastIncomeFar !== null && p.forecastIncomeFar > 0
        ? Number((((p.forecastIncomeFar - (p.forecastExpenseFar ?? 0)) / p.forecastIncomeFar) * 100).toFixed(1))
        : null,
  }));

  if (points.length === 0) {
    return (
      <div style={{ padding: "12px 16px", fontSize: T.base, color: D.t3, border: `1px solid ${D.bd}`, borderRadius: 2, background: D.panel }}>
        Недостаточно данных для построения прогноза.
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 16, fontFamily: SANS }}>
      <div style={{ borderRadius: 2, border: `1px solid ${D.bd}`, background: D.panel, overflow: "hidden" }}>

        {/* ── Общий заголовок панели ────────────────────────────────────── */}
        <div style={{ padding: "10px 16px", borderBottom: `1px solid ${D.bd}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: T.md, fontWeight: 700, color: D.text }}>Динамика и прогноз</span>
          {/* Legend: доход · расход · прогноз (dual-color dashed) */}
          <div style={{ display: "flex", gap: 14, fontSize: T.sm, color: D.t3, fontWeight: 500, alignItems: "center" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ display: "inline-block", width: 13, height: 2.5, borderRadius: 1, background: D.green }} />
              <span style={{ display: "inline-block", width: 13, height: 2.5, borderRadius: 1, background: D.red }} />
              факт
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ display: "inline-block", width: 13, height: 2.5, borderRadius: 1, background: D.green, opacity: 0.45 }} />
              <span style={{ display: "inline-block", width: 13, height: 2.5, borderRadius: 1, background: D.red, opacity: 0.45 }} />
              прогноз
            </span>
          </div>
        </div>

        {/* ── Под-заголовок: Доходы и расходы ─────────────────────────── */}
        <div style={{ ...subStrip, borderTop: "none" }}>
          <span style={subLabel}>Доходы и расходы</span>
        </div>

        {/* ── Chart 1: income / expense ─────────────────────────────────── */}
        <div style={{ padding: "10px 4px 0" }}>
          <ResponsiveContainer width="100%" height={160}>
            <ComposedChart data={points} margin={chartMargin}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="month" height={0} tick={false} axisLine={false} tickLine={false} />
              <YAxis {...axisBase} width={40} tickFormatter={kK} />
              <YAxis yAxisId="r" orientation="right" tick={false} axisLine={false} tickLine={false} width={42} />
              {firstForecastMonth && (
                <ReferenceLine x={firstForecastMonth} stroke={D.bdStr} strokeDasharray="4 4" />
              )}
              <Tooltip
                contentStyle={ttStyle}
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null;
                  const hasActual = payload.some(
                    (e) => (e.dataKey === "actualIncome" || e.dataKey === "actualExpense") && e.value !== null,
                  );
                  const hasNear = payload.some(
                    (e) => (e.dataKey === "forecastIncome" || e.dataKey === "forecastExpense") && e.value !== null,
                  );
                  const incomeKey = (k: string) => k === "actualIncome" || k === "forecastIncome" || k === "forecastIncomeFar";
                  const rows = payload.filter((e) => {
                    if (e.value === null) return false;
                    if (hasActual && (e.dataKey === "forecastIncome" || e.dataKey === "forecastExpense" || e.dataKey === "forecastIncomeFar" || e.dataKey === "forecastExpenseFar")) return false;
                    if (hasNear && (e.dataKey === "forecastIncomeFar" || e.dataKey === "forecastExpenseFar")) return false;
                    return true;
                  });
                  if (!rows.length) return null;
                  return (
                    <div style={ttStyle}>
                      <div style={{ fontWeight: 600, marginBottom: 4, color: D.text, fontFamily: SANS, fontSize: T.sm }}>
                        {formatMonth(String(label))}
                      </div>
                      {rows.map((e) => (
                        <div key={e.dataKey as string} style={{ color: e.color, fontVariantNumeric: "tabular-nums" }}>
                          {incomeKey(e.dataKey as string) ? "доход" : "расход"}: {fmt(e.value as number)} ₽
                        </div>
                      ))}
                    </div>
                  );
                }}
              />
              <Line type="monotone" dataKey="actualIncome" stroke={D.green} strokeWidth={2}
                dot={{ r: 2.5, fill: D.green, strokeWidth: 0 }} activeDot={{ r: 4 }} connectNulls={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="actualExpense" stroke={D.red} strokeWidth={2}
                dot={{ r: 2.5, fill: D.red, strokeWidth: 0 }} activeDot={{ r: 4 }} connectNulls={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="forecastIncome" stroke={D.green} strokeWidth={1.5}
                strokeOpacity={0.45} strokeDasharray="9 4"
                dot={{ r: 2, fill: D.green, fillOpacity: 0.45, strokeWidth: 0 }} activeDot={{ r: 4 }} connectNulls={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="forecastExpense" stroke={D.red} strokeWidth={1.5}
                strokeOpacity={0.45} strokeDasharray="9 4"
                dot={{ r: 2, fill: D.red, fillOpacity: 0.45, strokeWidth: 0 }} activeDot={{ r: 4 }} connectNulls={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="forecastIncomeFar" stroke={D.green} strokeWidth={1.2}
                strokeOpacity={0.55} strokeDasharray="4 5"
                dot={{ r: 2, fill: D.green, fillOpacity: 0.55, strokeWidth: 0 }} activeDot={{ r: 3 }} connectNulls={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="forecastExpenseFar" stroke={D.red} strokeWidth={1.2}
                strokeOpacity={0.55} strokeDasharray="4 5"
                dot={{ r: 2, fill: D.red, fillOpacity: 0.55, strokeWidth: 0 }} activeDot={{ r: 3 }} connectNulls={false} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* ── Под-заголовок: Маржинальность ────────────────────────────── */}
        <div style={subStrip}>
          <span style={subLabel}>Маржинальность</span>
          <div style={{ display: "flex", gap: 12, fontSize: T.sm, color: D.t3, fontWeight: 500, alignItems: "center" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ display: "inline-block", width: 13, height: 2.5, borderRadius: 1, background: marginActualColor }} />
              факт
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ display: "inline-block", width: 13, height: 2.5, borderRadius: 1, background: MARGIN_FORECAST_COLOR, opacity: 0.7 }} />
              прогноз
            </span>
          </div>
        </div>

        {/* ── Chart 2: margin ───────────────────────────────────────────── */}
        <div style={{ padding: "8px 4px 4px" }}>
          <ResponsiveContainer width="100%" height={110}>
            <ComposedChart data={marginPoints} margin={chartMargin}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="month" {...axisBase} tickFormatter={formatMonth} />
              <YAxis {...axisBase} width={40} tickFormatter={(v) => `${v}%`} />
              <YAxis yAxisId="r" orientation="right" tick={false} axisLine={false} tickLine={false} width={42} />
              {firstForecastMonth && (
                <ReferenceLine x={firstForecastMonth} stroke={D.bdStr} strokeDasharray="4 4" />
              )}
              <Tooltip
                contentStyle={ttStyle}
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null;
                  const hasActual = payload.some((e) => e.dataKey === "actualMargin" && e.value !== null);
                  const hasNear  = payload.some((e) => e.dataKey === "forecastMargin" && e.value !== null);
                  const rows = payload.filter((e) => {
                    if (e.value === null) return false;
                    if (hasActual && (e.dataKey === "forecastMargin" || e.dataKey === "forecastMarginFar")) return false;
                    if (hasNear  && e.dataKey === "forecastMarginFar") return false;
                    return true;
                  });
                  if (!rows.length) return null;
                  return (
                    <div style={ttStyle}>
                      <div style={{ fontWeight: 600, marginBottom: 4, color: D.text, fontFamily: SANS, fontSize: T.sm }}>
                        {formatMonth(String(label))}
                      </div>
                      {rows.map((e) => (
                        <div key={e.dataKey as string} style={{ color: e.color, fontVariantNumeric: "tabular-nums" }}>
                          маржинальность: {e.value}%
                        </div>
                      ))}
                    </div>
                  );
                }}
              />
              <Line type="monotone" dataKey="actualMargin" stroke={marginActualColor} strokeWidth={2}
                dot={{ r: 2.5, fill: marginActualColor, strokeWidth: 0 }} activeDot={{ r: 4 }} connectNulls={true} isAnimationActive={false} />
              <Line type="monotone" dataKey="forecastMargin" stroke={MARGIN_FORECAST_COLOR} strokeWidth={1.5}
                strokeOpacity={0.7} strokeDasharray="9 4"
                dot={{ r: 2, fill: MARGIN_FORECAST_COLOR, strokeWidth: 0 }} activeDot={{ r: 4 }} connectNulls={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="forecastMarginFar" stroke={MARGIN_FORECAST_COLOR} strokeWidth={1.2}
                strokeOpacity={0.7} strokeDasharray="4 5"
                dot={{ r: 1.5, fill: MARGIN_FORECAST_COLOR, fillOpacity: 0.3, strokeWidth: 0 }} activeDot={{ r: 3 }} connectNulls={false} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Info strip — after charts */}
      <div style={{ padding: "9px 14px", borderRadius: 2, border: `1px solid ${D.bd}`, background: D.panelAlt, color: D.t2, fontSize: T.sm }}>
        {data.algorithmNote}. Ближние 3 мес. — уверенный прогноз, дальние 3 — ориентир.
      </div>

    </div>
  );
}
