import { useState } from "react";
import { AssetCard } from "./AssetCard";
import { tokens } from "../styles/tokens";
import { mockAssets } from "../data/assets";

const INITIAL_SHOW = 4;

function Section({ title, subtitle, assets, onSelect, onRequestOpen }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? assets : assets.slice(0, INITIAL_SHOW);
  const hasMore = assets.length > INITIAL_SHOW;

  return (
    <section style={{ marginBottom: 32 }}>
      {/* Section header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 2,
        }}
      >
        <h2
          style={{
            fontWeight: 700,
            fontSize: 20,
            color: tokens.colors.text,
            margin: 0,
            fontFamily: tokens.fonts.display,
          }}
        >
          {title}
        </h2>
        {hasMore && (
          <button
            onClick={() => setExpanded((e) => !e)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              color: tokens.colors.accent,
              fontFamily: tokens.fonts.body,
              padding: 0,
            }}
          >
            {expanded ? "Show less" : `Show all ${assets.length}`}
          </button>
        )}
      </div>

      {subtitle && (
        <p
          style={{
            color: tokens.colors.textSubtle,
            fontSize: 13,
            margin: "0 0 14px",
            fontFamily: tokens.fonts.body,
          }}
        >
          {subtitle}
        </p>
      )}

      {/* Asset cards grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
        }}
      >
        {visible.map((a) => (
          <AssetCard key={a.id} asset={a} onClick={onSelect} />
        ))}
      </div>

      {/* Expanded section footer */}
      {expanded && (
        <div
          style={{
            marginTop: 16,
            padding: "14px 16px",
            background: tokens.colors.surface,
            border: `1px dashed ${tokens.colors.border}`,
            borderRadius: tokens.radii.lg,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 13,
              color: tokens.colors.textMuted,
              fontFamily: tokens.fonts.body,
            }}
          >
            Not seeing what you need? Try search or request a new asset.
          </span>
          <button
            onClick={onRequestOpen}
            style={{
              background: "none",
              border: `1.5px solid ${tokens.colors.accent}`,
              color: tokens.colors.accent,
              borderRadius: tokens.radii.sm,
              padding: "6px 14px",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: tokens.fonts.body,
              whiteSpace: "nowrap",
              flexShrink: 0,
              marginLeft: 12,
            }}
          >
            + Request
          </button>
        </div>
      )}
    </section>
  );
}

export function AssetGrid({ tab, onSelect, onRequestOpen }) {
  if (tab === "Featured") {
    return (
      <>
        <Section
          title="Featured"
          subtitle="Curated top picks from this week"
          assets={mockAssets.featured}
          onSelect={onSelect}
          onRequestOpen={onRequestOpen}
        />
        <Section
          title="Trending"
          subtitle="Most popular by community"
          assets={mockAssets.trending}
          onSelect={onSelect}
          onRequestOpen={onRequestOpen}
        />
      </>
    );
  }

  const tabMap = {
    KPI: mockAssets.kpi,
    Layouts: mockAssets.layouts,
    Storyboards: mockAssets.storyboards,
    "Data Viz": mockAssets.dataViz,
  };

  const items = tabMap[tab] || [];

  if (items.length === 0) {
    return <EmptyState onRequestOpen={onRequestOpen} />;
  }

  return (
    <Section
      title={tab}
      assets={items}
      onSelect={onSelect}
      onRequestOpen={onRequestOpen}
    />
  );
}

function EmptyState({ onRequestOpen }) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "48px 24px",
        background: tokens.colors.surface,
        border: `1px dashed ${tokens.colors.border}`,
        borderRadius: tokens.radii.lg,
      }}
    >
      <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
      <p
        style={{
          color: tokens.colors.textMuted,
          fontFamily: tokens.fonts.body,
          fontSize: 14,
          marginBottom: 4,
        }}
      >
        Not seeing what you need?
      </p>
      <p
        style={{
          color: tokens.colors.textSubtle,
          fontFamily: tokens.fonts.body,
          fontSize: 13,
          marginBottom: 16,
        }}
      >
        Try searching above or request a new asset.
      </p>
      <button
        onClick={onRequestOpen}
        style={{
          color: tokens.colors.accent,
          background: tokens.colors.accentBg,
          border: `1.5px solid #C7D2FE`,
          borderRadius: tokens.radii.md,
          padding: "9px 20px",
          fontWeight: 600,
          fontSize: 13,
          cursor: "pointer",
          fontFamily: tokens.fonts.body,
        }}
      >
        + Request an Asset
      </button>
    </div>
  );
}

