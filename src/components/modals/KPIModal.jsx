import { ModalHeader } from "./ModalHeader";
import { InfoTile } from "../ui/InfoTile";
import { BusinessQuestions } from "../ui/BusinessQuestions";
import { tokens } from "../../styles/tokens";

export function KPIModal({ asset }) {
  const tiles = [
    { label: "Metric ID", value: asset.metricId || "—" },
    { label: "Visuals Available", value: (asset.visuals || []).join(", ") || "—" },
    { label: "Affiliate Applicability", value: asset.affiliates || "Universal" },
    { label: "Calculation", value: asset.calculation || "—" },
  ];

  return (
    <div style={{ padding: "8px 0" }}>
      <ModalHeader asset={asset} />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {tiles.map(({ label, value }) => (
          <InfoTile key={label} label={label} value={value} />
        ))}
      </div>
      <BusinessQuestions
        questions={asset.businessQuestions}
        accentBg={tokens.colors.accentBg}
      />
    </div>
  );
}
