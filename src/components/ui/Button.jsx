import { tokens } from "../../styles/tokens";

export function Button({
  children,
  onClick,
  variant = "primary",
  fullWidth = false,
  style: extraStyle = {},
}) {
  const base = {
    border: "none",
    borderRadius: tokens.radii.md,
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    fontFamily: tokens.fonts.body,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    transition: "opacity 0.15s",
    width: fullWidth ? "100%" : undefined,
    padding: "12px 20px",
  };

  const variants = {
    primary: {
      background: tokens.colors.primary,
      color: tokens.colors.white,
    },
    ghost: {
      background: tokens.colors.surface,
      color: tokens.colors.textMuted,
      border: `1px solid ${tokens.colors.border}`,
    },
  };

  return (
    <button
      onClick={onClick}
      style={{ ...base, ...variants[variant], ...extraStyle }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
    >
      {children}
    </button>
  );
}

export function IconButton({ children, onClick, title, active = false }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        background: "#F9FAFB",
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: tokens.radii.sm,
        width: 34,
        height: 34,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: active ? tokens.colors.success : tokens.colors.textSubtle,
        transition: "color 0.2s",
      }}
    >
      {children}
    </button>
  );
}
