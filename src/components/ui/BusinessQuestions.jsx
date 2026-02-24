import { tokens } from "../../styles/tokens";

export function BusinessQuestions({ questions = [], accentBg }) {
  return (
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
        Business Questions
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
        }}
      >
        {questions.map((q, i) => (
          <div
            key={i}
            style={{
              background: i === 0 ? accentBg : tokens.colors.surface,
              border: `1px solid ${tokens.colors.border}`,
              borderRadius: tokens.radii.sm,
              padding: "10px 14px",
              fontSize: 13,
              color: "#374151",
              fontFamily: tokens.fonts.body,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: tokens.colors.textSubtle,
                fontWeight: 600,
                marginBottom: 2,
                fontFamily: tokens.fonts.body,
              }}
            >
              Question {i + 1}
            </div>
            {q}
          </div>
        ))}
      </div>
    </div>
  );
}
