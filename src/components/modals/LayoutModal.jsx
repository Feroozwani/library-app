import { ModalHeader } from "./ModalHeader";
import { InfoTile } from "../ui/InfoTile";
import { BusinessQuestions } from "../ui/BusinessQuestions";
import { tokens } from "../../styles/tokens";

export function LayoutModal({ asset }) {
  const stats = [
    { label: "Used", value: asset.used ? `${asset.used}` : "—" },
    { label: "Type", value: asset.affiliateType || "Universal" },
    { label: "Pages No.", value: asset.pages ? `${asset.pages}` : "—" },
    { label: "Last Updated", value: asset.date || "—" },
  ];

  return (
    <div style={{ padding: "8px 0" }}>
      <ModalHeader asset={asset} />

      {/* Stats row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 10,
          marginBottom: 20,
        }}
      >
        {stats.map(({ label, value }) => (
          <InfoTile key={label} label={label} value={value} center />
        ))}
      </div>

      {/* Preview placeholder */}
      <div
        style={{
          background: tokens.colors.surface,
          border: `1px solid ${tokens.colors.border}`,
          borderRadius: tokens.radii.md,
          height: 140,
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#D1D5DB",
          fontSize: 13,
          fontFamily: tokens.fonts.body,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Mock layout grid preview */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 6, width: "80%", height: "80%" }}>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                background: "#E5E7EB",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5" width="16" height="16">
                <path d="M3 17l4-8 4 5 3-3 4 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      {/* KPIs being used */}
      {asset.kpisUsed && asset.kpisUsed.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <h3
            style={{
              fontWeight: 600,
              fontSize: 15,
              color: tokens.colors.text,
              marginBottom: 10,
              fontFamily: tokens.fonts.body,
            }}
          >
            KPIs Being Used
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {asset.kpisUsed.map((kpi) => (
              <span
                key={kpi}
                style={{
                  background: tokens.colors.accentBg,
                  color: tokens.colors.accent,
                  border: `1px solid #C7D2FE`,
                  fontSize: 12,
                  fontWeight: 600,
                  padding: "4px 12px",
                  borderRadius: tokens.radii.full,
                  fontFamily: tokens.fonts.body,
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="11" height="11">
                  <path d="M3 17l4-8 4 5 3-3 4 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {kpi}
              </span>
            ))}
          </div>
        </div>
      )}

      <BusinessQuestions
        questions={asset.businessQuestions}
        accentBg={tokens.colors.successBg}
      />
    </div>
  );
}
