import { useState } from "react";
import { ModalHeader } from "./ModalHeader";
import { tokens } from "../../styles/tokens";

// Mini sparkline mock chart using SVG
function MockChart({ chartType }) {
  const linePoints = "20,80 60,55 100,65 140,35 180,45 220,20 260,30 300,15";
  const areaPoints = `20,80 60,55 100,65 140,35 180,45 220,20 260,30 300,15 300,90 20,90`;

  if (chartType === "Gauge") {
    return (
      <svg viewBox="0 0 300 160" width="100%" style={{ display: "block" }}>
        {/* Background arc */}
        <path d="M 30 130 A 120 120 0 0 1 270 130" fill="none" stroke="#E5E7EB" strokeWidth="18" strokeLinecap="round" />
        {/* Value arc (78%) */}
        <path d="M 30 130 A 120 120 0 0 1 214 55" fill="none" stroke="#4F46E5" strokeWidth="18" strokeLinecap="round" />
        {/* Target marker */}
        <path d="M 248 72 A 120 120 0 0 1 257 84" fill="none" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
        {/* Center text */}
        <text x="150" y="120" textAnchor="middle" fontSize="32" fontWeight="700" fill="#111827" fontFamily="DM Serif Display, serif">78%</text>
        <text x="150" y="142" textAnchor="middle" fontSize="12" fill="#9CA3AF" fontFamily="DM Sans, sans-serif">vs 85% target</text>
        {/* Labels */}
        <text x="24" y="148" textAnchor="middle" fontSize="11" fill="#9CA3AF" fontFamily="DM Sans, sans-serif">0%</text>
        <text x="276" y="148" textAnchor="middle" fontSize="11" fill="#9CA3AF" fontFamily="DM Sans, sans-serif">100%</text>
      </svg>
    );
  }

  if (chartType === "Area Chart") {
    return (
      <svg viewBox="0 0 320 100" width="100%" style={{ display: "block" }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <polygon points={areaPoints} fill="url(#areaGrad)" />
        <polyline points={linePoints} fill="none" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Competitor line */}
        <polyline points="20,70 60,68 100,72 140,60 180,64 220,55 260,58 300,50" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5,3" strokeLinecap="round" />
        <circle cx="300" cy="15" r="4" fill="#4F46E5" />
      </svg>
    );
  }

  if (chartType === "Waterfall") {
    const bars = [
      { x: 20, y: 20, h: 60, color: "#4F46E5", label: "Start" },
      { x: 68, y: 35, h: 25, color: "#EF4444", label: "Price" },
      { x: 116, y: 50, h: 15, color: "#EF4444", label: "Vol." },
      { x: 164, y: 20, h: 30, color: "#10B981", label: "Upsell" },
      { x: 212, y: 30, h: 20, color: "#10B981", label: "New" },
      { x: 260, y: 20, h: 50, color: "#6B7280", label: "End" },
    ];
    return (
      <svg viewBox="0 0 320 110" width="100%" style={{ display: "block" }}>
        {bars.map((b) => (
          <g key={b.label}>
            <rect x={b.x} y={b.y} width="38" height={b.h} rx="3" fill={b.color} opacity="0.85" />
            <text x={b.x + 19} y="105" textAnchor="middle" fontSize="9" fill="#9CA3AF" fontFamily="DM Sans, sans-serif">{b.label}</text>
          </g>
        ))}
      </svg>
    );
  }

  // Default: Line chart
  return (
    <svg viewBox="0 0 320 100" width="100%" style={{ display: "block" }}>
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[25, 50, 75].map((y) => (
        <line key={y} x1="10" y1={y} x2="310" y2={y} stroke="#F3F4F6" strokeWidth="1" />
      ))}
      <polygon points={`20,80 60,55 100,65 140,35 180,45 220,20 260,30 300,15 300,95 20,95`} fill="url(#lineGrad)" />
      <polyline points={linePoints} fill="none" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Data point highlight */}
      <circle cx="220" cy="20" r="5" fill="#4F46E5" />
      <circle cx="220" cy="20" r="9" fill="#4F46E5" opacity="0.15" />
    </svg>
  );
}

export function DataVizModal({ asset }) {
  const [activeKpi, setActiveKpi] = useState(asset.applicableKpis?.[0] || null);
  const [interacted, setInteracted] = useState(false);

  return (
    <div style={{ padding: "8px 0" }}>
      <ModalHeader asset={asset} />

      {/* Chart type badge */}
      <div style={{ marginBottom: 16 }}>
        <span
          style={{
            background: "#F5F3FF",
            color: "#6D28D9",
            fontSize: 12,
            fontWeight: 600,
            padding: "3px 12px",
            borderRadius: 20,
            fontFamily: tokens.fonts.body,
          }}
        >
          📊 {asset.chartType}
        </span>
      </div>

      {/* Interactive chart area */}
      <div
        style={{
          background: tokens.colors.surface,
          border: `1px solid ${tokens.colors.border}`,
          borderRadius: tokens.radii.lg,
          padding: "16px 16px 10px",
          marginBottom: 16,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Chart header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: tokens.colors.textMuted,
              fontFamily: tokens.fonts.body,
            }}
          >
            {activeKpi || asset.name}
          </span>
          <span
            style={{
              fontSize: 11,
              color: tokens.colors.textSubtle,
              fontFamily: tokens.fonts.body,
            }}
          >
            Last 12 months
          </span>
        </div>

        {/* SVG Chart */}
        <MockChart chartType={asset.chartType} />

        {/* Interact overlay */}
        {!interacted && (
          <button
            onClick={() => setInteracted(true)}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(249,250,251,0.7)",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              backdropFilter: "blur(1px)",
            }}
          >
            <span style={{ fontSize: 22 }}>🖱️</span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: tokens.colors.accent,
                fontFamily: tokens.fonts.body,
              }}
            >
              Click to interact with chart
            </span>
          </button>
        )}
      </div>

      {/* Interaction note */}
      {interacted && (
        <div
          style={{
            background: "#EEF2FF",
            border: `1px solid #C7D2FE`,
            borderRadius: tokens.radii.sm,
            padding: "10px 14px",
            marginBottom: 16,
            fontSize: 13,
            color: "#3730A3",
            fontFamily: tokens.fonts.body,
          }}
        >
          💡 {asset.interactionNote}
        </div>
      )}

      {/* Applicable KPI Favorites */}
      <div style={{ marginBottom: 16 }}>
        <h3
          style={{
            fontWeight: 600,
            fontSize: 15,
            color: tokens.colors.text,
            marginBottom: 8,
            fontFamily: tokens.fonts.body,
          }}
        >
          Applicable KPI Favorites
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {(asset.applicableKpis || []).map((kpi) => (
            <button
              key={kpi}
              onClick={() => setActiveKpi(kpi)}
              style={{
                padding: "7px 14px",
                borderRadius: tokens.radii.full,
                border: `1.5px solid ${activeKpi === kpi ? tokens.colors.accent : tokens.colors.border}`,
                background: activeKpi === kpi ? tokens.colors.accentBg : tokens.colors.white,
                color: activeKpi === kpi ? tokens.colors.accent : tokens.colors.textMuted,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: tokens.fonts.body,
                transition: "all 0.15s",
              }}
            >
              ★ {kpi}
            </button>
          ))}
        </div>
      </div>

      {/* Asset info context */}
      <div style={{ marginBottom: 20 }}>
        <h3
          style={{
            fontWeight: 600,
            fontSize: 15,
            color: tokens.colors.text,
            marginBottom: 8,
            fontFamily: tokens.fonts.body,
          }}
        >
          Asset Info & Context
        </h3>
        <div
          style={{
            background: tokens.colors.surface,
            border: `1px solid ${tokens.colors.border}`,
            borderRadius: tokens.radii.sm,
            padding: "12px 14px",
            fontSize: 13,
            color: "#374151",
            lineHeight: 1.6,
            fontFamily: tokens.fonts.body,
          }}
        >
          {asset.assetContext}
        </div>
      </div>
    </div>
  );
}
