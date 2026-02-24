import { useState } from "react";
import { TypeIcon } from "../ui/Icons";
import { IconButton, Button } from "../ui/Button";
import { LinkIcon, CloseIcon, HeartIcon } from "../ui/Icons";
import { tokens } from "../../styles/tokens";

export function ModalShell({ asset, onClose, children }) {
  const [favorited, setFavorited] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 24,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: tokens.colors.white,
          borderRadius: tokens.radii.xl,
          width: "100%",
          maxWidth: 580,
          maxHeight: "85vh",
          display: "flex",
          flexDirection: "column",
          boxShadow: tokens.shadows.modal,
          overflow: "hidden",
        }}
      >
        {/* Header controls */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 20px 0",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: tokens.radii.md,
              background: tokens.colors.surfaceAlt,
              border: `1px solid ${tokens.colors.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#94A3B8",
            }}
          >
            <TypeIcon type={asset.type} />
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <IconButton onClick={handleCopy} title="Copy link" active={copied}>
              <LinkIcon size={15} color={copied ? tokens.colors.success : tokens.colors.textSubtle} />
            </IconButton>
            <IconButton onClick={onClose}>
              <CloseIcon size={15} />
            </IconButton>
          </div>
        </div>

        {/* Scrollable content */}
        <div
          style={{ flex: 1, overflowY: "auto", padding: "12px 20px 0" }}
        >
          {children}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "16px 20px",
            flexShrink: 0,
            borderTop: `1px solid #F3F4F6`,
          }}
        >
          <Button
            onClick={() => setFavorited((f) => !f)}
            fullWidth
            style={{ gap: 8 }}
          >
            <HeartIcon size={16} filled={favorited} />
            {favorited ? "Favorited" : "Favorite Item"}
          </Button>
        </div>
      </div>
    </div>
  );
}
