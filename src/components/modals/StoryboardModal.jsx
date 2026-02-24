import { ModalHeader } from "./ModalHeader";
import { InfoTile } from "../ui/InfoTile";
import { BusinessQuestions } from "../ui/BusinessQuestions";
import { tokens } from "../../styles/tokens";

const DEFAULT_QUESTIONS = [
  "What story does this data tell?",
  "Which affiliates underperform?",
  "Where should we focus efforts?",
  "What actions are recommended?",
];

export function StoryboardModal({ asset }) {
  const affiliateValue = Array.isArray(asset.affiliates)
    ? asset.affiliates.join(", ")
    : asset.affiliates || "Universal";

  const tiles = [
    { label: "Coupled KPIs", value: "12 KPIs" },
    { label: "Applicable Affiliates", value: affiliateValue },
    { label: "Access", value: "Request Required" },
  ];

  return (
    <div style={{ padding: "8px 0" }}>
      <ModalHeader asset={asset} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 10,
          marginBottom: 20,
        }}
      >
        {tiles.map(({ label, value }) => (
          <InfoTile key={label} label={label} value={value} center />
        ))}
      </div>

      <BusinessQuestions
        questions={asset.businessQuestions || DEFAULT_QUESTIONS}
        accentBg={tokens.colors.warningBg}
      />

      {/* Access warning */}
      <div
        style={{
          background: tokens.colors.warningBg,
          border: `1px solid ${tokens.colors.warningBorder}`,
          borderRadius: tokens.radii.md,
          padding: "12px 16px",
          marginBottom: 4,
        }}
      >
        <p
          style={{
            fontSize: 13,
            color: "#C2410C",
            fontFamily: tokens.fonts.body,
            margin: 0,
          }}
        >
          ⚠️ You may not have access to this storyboard. Use the{" "}
          <strong>Request</strong> button to submit access.
        </p>
      </div>
    </div>
  );
}
