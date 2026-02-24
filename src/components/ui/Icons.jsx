export const SearchIcon = ({ size = 16, color = "#9CA3AF" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" width={size} height={size}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" strokeLinecap="round" />
  </svg>
);

export const CloseIcon = ({ size = 15, color = "#9CA3AF" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" width={size} height={size}>
    <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
  </svg>
);

export const LinkIcon = ({ size = 15, color = "#9CA3AF" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" width={size} height={size}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" strokeLinecap="round" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" strokeLinecap="round" />
  </svg>
);

export const PlusIcon = ({ size = 14, color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" width={size} height={size}>
    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
  </svg>
);

export const CheckIcon = ({ size = 24, color = "#16A34A" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" width={size} height={size}>
    <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const HeartIcon = ({ size = 16, filled = false, color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" fill={filled ? "#FBBF24" : "none"} stroke={filled ? "#FBBF24" : color} strokeWidth="2" width={size} height={size}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinecap="round" />
  </svg>
);

export const ClockIcon = ({ size = 13, color = "#9CA3AF" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" width={size} height={size}>
    <path d="M12 8v4l3 3" strokeLinecap="round" />
    <circle cx="12" cy="12" r="9" />
  </svg>
);

export const KPIIcon = ({ size = 22, color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" width={size} height={size}>
    <path d="M3 17l4-8 4 5 3-3 4 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LayoutIcon = ({ size = 22, color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" width={size} height={size}>
    <rect x="3" y="3" width="8" height="8" rx="1" />
    <rect x="13" y="3" width="8" height="8" rx="1" />
    <rect x="3" y="13" width="18" height="8" rx="1" />
  </svg>
);

export const StoryboardIcon = ({ size = 22, color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" width={size} height={size}>
    <rect x="2" y="4" width="20" height="14" rx="2" />
    <path d="M8 20h8M12 18v2" strokeLinecap="round" />
  </svg>
);

export const DefaultAssetIcon = ({ size = 22, color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" width={size} height={size}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4l3 3" strokeLinecap="round" />
  </svg>
);

export const DataVizIcon = ({ size = 22, color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" width={size} height={size}>
    <rect x="2" y="2" width="20" height="20" rx="2"/>
    <path d="M6 16l4-6 4 4 4-8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const TypeIcon = ({ type, size = 22 }) => {
  const color = "currentColor";
  if (type === "KPI") return <KPIIcon size={size} color={color} />;
  if (type === "Layout") return <LayoutIcon size={size} color={color} />;
  if (type === "Storyboard") return <StoryboardIcon size={size} color={color} />;
  if (type === "Data Viz") return <DataVizIcon size={size} color={color} />;
  return <DefaultAssetIcon size={size} color={color} />;
};
