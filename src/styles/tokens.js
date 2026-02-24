export const tokens = {
  colors: {
    primary: "#1E293B",
    primaryHover: "#0F172A",
    accent: "#4F46E5",
    accentBg: "#EEF2FF",
    success: "#16A34A",
    successBg: "#F0FDF4",
    warning: "#EA580C",
    warningBg: "#FFF7ED",
    warningBorder: "#FED7AA",
    border: "#E5E7EB",
    borderHover: "#C7D2FE",
    surface: "#F9FAFB",
    surfaceAlt: "#F8FAFC",
    text: "#111827",
    textMuted: "#6B7280",
    textSubtle: "#9CA3AF",
    white: "#ffffff",
    background: "#F0F2F5",
  },
  fonts: {
    display: "'DM Serif Display', serif",
    body: "'DM Sans', sans-serif",
  },
  radii: {
    sm: "8px",
    md: "10px",
    lg: "12px",
    xl: "16px",
    xxl: "20px",
    full: "9999px",
  },
  shadows: {
    card: "0 4px 24px rgba(0,0,0,0.07)",
    modal: "0 20px 60px rgba(0,0,0,0.18)",
    dropdown: "0 8px 24px rgba(0,0,0,0.12)",
    hover: "0 4px 16px rgba(0,0,0,0.08)",
  },
};

export const typeBadgeStyles = {
  KPI: { background: tokens.colors.accentBg, color: tokens.colors.accent },
  Layout: { background: tokens.colors.successBg, color: tokens.colors.success },
  Storyboard: { background: tokens.colors.warningBg, color: tokens.colors.warning },
  "Data Viz": { background: "#F5F3FF", color: "#6D28D9" },
  default: { background: tokens.colors.surface, color: tokens.colors.textMuted },
};

export const getTypeBadge = (type) =>
  typeBadgeStyles[type] || typeBadgeStyles.default;
