import { tokens } from "../styles/tokens";
import { TABS } from "../data/assets";

export function TabNav({ activeTab, onChange }) {
  return (
    <div
      style={{
        padding: "16px 24px 0",
        borderBottom: `1px solid #F3F4F6`,
      }}
    >
      <div style={{ display: "flex" }}>
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => onChange(t)}
            style={{
              padding: "10px 20px",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: activeTab === t ? 700 : 500,
              color: activeTab === t ? tokens.colors.text : tokens.colors.textSubtle,
              borderBottom: `2px solid ${activeTab === t ? tokens.colors.text : "transparent"}`,
              transition: "all 0.15s",
              fontFamily: tokens.fonts.body,
              marginBottom: -1,
            }}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
