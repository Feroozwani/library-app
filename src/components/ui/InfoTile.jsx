import { tokens } from "../../styles/tokens";

export function InfoTile({ label, value, center = false }) {
  return (
    <div
      style={{
        background: tokens.colors.surface,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: tokens.radii.sm,
        padding: "10px 14px",
        textAlign: center ? "center" : "left",
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: tokens.colors.textSubtle,
          fontWeight: 600,
          marginBottom: 3,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          fontFamily: tokens.fonts.body,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: center ? 18 : 13,
          color: tokens.colors.text,
          fontFamily: center ? tokens.fonts.display : tokens.fonts.body,
          fontWeight: center ? 700 : 500,
        }}
      >
        {value}
      </div>
    </div>
  );
}
