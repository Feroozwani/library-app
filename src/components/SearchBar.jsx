import { SearchIcon, CloseIcon, ClockIcon } from "./ui/Icons";
import { TypeIcon } from "./ui/Icons";
import { tokens } from "../styles/tokens";

export function SearchBar({
  value,
  onChange,
  onSubmit,
  onFocus,
  onBlur,
  showDropdown,
  recentSearches,
  filteredSearch,
  onClearSearches,
  onSelectRecent,
  onSelectAsset,
  onRequestOpen,
}) {
  return (
    <div style={{ padding: "0 24px", position: "relative" }}>
      {/* Input */}
      <div style={{ position: "relative" }}>
        <span
          style={{
            position: "absolute",
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
          }}
        >
          <SearchIcon />
        </span>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          onKeyDown={(e) => e.key === "Enter" && onSubmit()}
          placeholder="Type to search..."
          style={{
            width: "100%",
            border: `1.5px solid ${tokens.colors.border}`,
            borderRadius: tokens.radii.md,
            padding: "11px 40px 11px 40px",
            fontSize: 14,
            fontFamily: tokens.fonts.body,
            outline: "none",
            boxSizing: "border-box",
            transition: "border-color 0.15s",
          }}
          onMouseEnter={(e) =>
            (e.target.style.borderColor = tokens.colors.borderHover)
          }
          onMouseLeave={(e) => {
            if (document.activeElement !== e.target)
              e.target.style.borderColor = tokens.colors.border;
          }}
        />
        {value && (
          <button
            onClick={() => onChange("")}
            style={{
              position: "absolute",
              right: 12,
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 2,
            }}
          >
            <CloseIcon size={14} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            left: 24,
            right: 24,
            background: tokens.colors.white,
            border: `1px solid ${tokens.colors.border}`,
            borderRadius: tokens.radii.lg,
            boxShadow: tokens.shadows.dropdown,
            zIndex: 100,
            overflow: "hidden",
          }}
        >
          {/* Recent searches */}
          {recentSearches.length > 0 && (
            <div style={{ padding: "10px 14px 6px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: tokens.colors.textSubtle,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    fontFamily: tokens.fonts.body,
                  }}
                >
                  Recent Searches
                </span>
                <button
                  onClick={onClearSearches}
                  style={{
                    fontSize: 11,
                    color: tokens.colors.textMuted,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: tokens.fonts.body,
                  }}
                >
                  Clear
                </button>
              </div>
              {recentSearches.map((s, i) => (
                <button
                  key={i}
                  onMouseDown={() => onSelectRecent(s)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    width: "100%",
                    padding: "6px 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 13,
                    color: "#374151",
                    fontFamily: tokens.fonts.body,
                  }}
                >
                  <ClockIcon />
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Live results */}
          {filteredSearch.length > 0 && (
            <div
              style={{
                borderTop:
                  recentSearches.length > 0
                    ? `1px solid ${tokens.colors.surface}`
                    : "none",
                padding: "6px 0",
              }}
            >
              {filteredSearch.slice(0, 5).map((a) => (
                <button
                  key={a.id}
                  onMouseDown={() => onSelectAsset(a)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    width: "100%",
                    padding: "8px 14px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "background 0.1s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = tokens.colors.surface)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "none")
                  }
                >
                  <span style={{ color: "#9CA3AF" }}>
                    <TypeIcon type={a.type} size={18} />
                  </span>
                  <div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: tokens.colors.text,
                        fontFamily: tokens.fonts.body,
                      }}
                    >
                      {a.name}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: tokens.colors.textSubtle,
                        fontFamily: tokens.fonts.body,
                      }}
                    >
                      {a.type}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* No results */}
          {value && filteredSearch.length === 0 && (
            <div
              style={{
                padding: 14,
                fontSize: 13,
                color: tokens.colors.textSubtle,
                fontFamily: tokens.fonts.body,
                textAlign: "center",
              }}
            >
              No results for "{value}" —{" "}
              <button
                onMouseDown={onRequestOpen}
                style={{
                  color: tokens.colors.accent,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontFamily: tokens.fonts.body,
                }}
              >
                request it
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
