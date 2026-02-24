import { TypeBadge, Tag } from "../ui/Badge";
import { tokens } from "../../styles/tokens";

export function ModalHeader({ asset }) {
  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 4,
        }}
      >
        <span
          style={{
            fontWeight: 700,
            fontSize: 22,
            color: tokens.colors.text,
            fontFamily: tokens.fonts.display,
          }}
        >
          {asset.name}
        </span>
        <TypeBadge type={asset.type} size="md" />
      </div>
      <p
        style={{
          color: tokens.colors.textMuted,
          fontSize: 13,
          marginBottom: 12,
          fontFamily: tokens.fonts.body,
        }}
      >
        {asset.description}
      </p>
      {asset.tags && asset.tags.length > 0 && (
        <div
          style={{
            display: "flex",
            gap: 6,
            flexWrap: "wrap",
            marginBottom: 20,
          }}
        >
          {asset.tags.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>
      )}
    </>
  );
}
