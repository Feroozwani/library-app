import { getTypeBadge } from "../../styles/tokens";

export function TypeBadge({ type, size = "sm" }) {
  const style = getTypeBadge(type);
  const fontSize = size === "sm" ? 11 : 12;
  const padding = size === "sm" ? "1px 7px" : "2px 10px";

  return (
    <span
      style={{
        ...style,
        fontSize,
        fontWeight: 600,
        padding,
        borderRadius: 20,
        fontFamily: "'DM Sans', sans-serif",
        display: "inline-block",
      }}
    >
      {type}
    </span>
  );
}

export function Tag({ label }) {
  return (
    <span
      style={{
        background: "#F3F4F6",
        color: "#4B5563",
        fontSize: 12,
        padding: "3px 10px",
        borderRadius: 20,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {label}
    </span>
  );
}
