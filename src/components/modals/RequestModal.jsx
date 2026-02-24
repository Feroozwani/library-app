import { useState } from "react";
import { Button, IconButton } from "../ui/Button";
import { CloseIcon, CheckIcon } from "../ui/Icons";
import { tokens } from "../../styles/tokens";

const ASSET_TYPES = ["KPI", "Layout", "Storyboard", "Data Viz"];

export function RequestModal({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [assetType, setAssetType] = useState("KPI");
  const [reason, setReason] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (name && reason) setSubmitted(true);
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
          maxWidth: 460,
          boxShadow: tokens.shadows.modal,
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 20px 0",
          }}
        >
          <h2
            style={{
              fontWeight: 700,
              fontSize: 20,
              color: tokens.colors.text,
              margin: 0,
              fontFamily: tokens.fonts.display,
            }}
          >
            Request Access
          </h2>
          <IconButton onClick={onClose}>
            <CloseIcon size={15} />
          </IconButton>
        </div>

        {submitted ? (
          <SuccessState onClose={onClose} />
        ) : (
          <RequestForm
            name={name}
            setName={setName}
            assetType={assetType}
            setAssetType={setAssetType}
            reason={reason}
            setReason={setReason}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
}

function SuccessState({ onClose }) {
  return (
    <div style={{ padding: "32px 20px", textAlign: "center" }}>
      <div
        style={{
          width: 56,
          height: 56,
          background: tokens.colors.successBg,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 14px",
        }}
      >
        <CheckIcon size={24} color={tokens.colors.success} />
      </div>
      <h3
        style={{
          fontWeight: 700,
          fontSize: 17,
          color: tokens.colors.text,
          marginBottom: 6,
          fontFamily: tokens.fonts.display,
        }}
      >
        Request Submitted!
      </h3>
      <p
        style={{
          color: tokens.colors.textMuted,
          fontSize: 13,
          fontFamily: tokens.fonts.body,
        }}
      >
        Your request has been sent. You'll be notified when access is granted.
      </p>
      <button
        onClick={onClose}
        style={{
          marginTop: 20,
          background: tokens.colors.primary,
          color: tokens.colors.white,
          border: "none",
          borderRadius: tokens.radii.md,
          padding: "12px 28px",
          fontWeight: 600,
          fontSize: 14,
          cursor: "pointer",
          fontFamily: tokens.fonts.body,
        }}
      >
        Done
      </button>
    </div>
  );
}

function RequestForm({ name, setName, assetType, setAssetType, reason, setReason, onSubmit }) {
  const inputStyle = {
    width: "100%",
    border: `1px solid ${tokens.colors.border}`,
    borderRadius: tokens.radii.sm,
    padding: "9px 12px",
    fontSize: 13,
    fontFamily: tokens.fonts.body,
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle = {
    fontSize: 12,
    fontWeight: 600,
    color: "#374151",
    display: "block",
    marginBottom: 4,
    fontFamily: tokens.fonts.body,
  };

  return (
    <div style={{ padding: "16px 20px 20px" }}>
      <p
        style={{
          color: tokens.colors.textMuted,
          fontSize: 13,
          marginBottom: 16,
          fontFamily: tokens.fonts.body,
        }}
      >
        Can't find what you need? Submit a request and we'll add it to the library.
      </p>

      {/* Name */}
      <div style={{ marginBottom: 12 }}>
        <label style={labelStyle}>Asset Name / Description</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Gross Margin KPI"
          style={inputStyle}
        />
      </div>

      {/* Type selector */}
      <div style={{ marginBottom: 12 }}>
        <label style={labelStyle}>Asset Type</label>
        <div style={{ display: "flex", gap: 8 }}>
          {ASSET_TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setAssetType(t)}
              style={{
                flex: 1,
                padding: "8px 4px",
                borderRadius: tokens.radii.sm,
                border: `1.5px solid ${assetType === t ? tokens.colors.accent : tokens.colors.border}`,
                background: assetType === t ? tokens.colors.accentBg : tokens.colors.white,
                color: assetType === t ? tokens.colors.accent : tokens.colors.textMuted,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: tokens.fonts.body,
                transition: "all 0.15s",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Reason */}
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Reason for Request</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Explain why you need this asset and how you'll use it..."
          rows={3}
          style={{ ...inputStyle, resize: "vertical" }}
        />
      </div>

      <Button onClick={onSubmit} fullWidth>
        Submit Request
      </Button>
    </div>
  );
}
