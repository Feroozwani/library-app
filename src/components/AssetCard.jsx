import { TypeIcon } from "./ui/Icons";
import { TypeBadge } from "./ui/Badge";
import { tokens } from "../styles/tokens";

export function AssetCard({ asset, onClick }) {
  return (
    <button
      onClick={() => onClick(asset)}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 14,
        background: tokens.colors.white,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: tokens.radii.lg,
        padding: 16,
        textAlign: "left",
        cursor: "pointer",
        width: "100%",
        transition: "box-shadow 0.15s, border-color 0.15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = tokens.shadows.hover;
        e.currentTarget.style.borderColor = tokens.colors.borderHover;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = tokens.colors.border;
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: tokens.radii.md,
          background: tokens.colors.surfaceAlt,
          border: `1px solid ${tokens.colors.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          color: "#94A3B8",
        }}
      >
        <TypeIcon type={asset.type} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginBottom: 2,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontWeight: 600,
              fontSize: 14,
              color: tokens.colors.text,
              fontFamily: tokens.fonts.body,
            }}
          >
            {asset.name}
          </span>
          <TypeBadge type={asset.type} size="sm" />
        </div>
        <p
          style={{
            fontSize: 12.5,
            color: tokens.colors.textMuted,
            margin: "0 0 6px",
            lineHeight: 1.4,
            fontFamily: tokens.fonts.body,
          }}
        >
          {asset.description}
        </p>
        {asset.date && (
          <span
            style={{
              fontSize: 11,
              color: tokens.colors.textSubtle,
              fontFamily: tokens.fonts.body,
            }}
          >
            {asset.date}
          </span>
        )}
      </div>
    </button>
  );
}
