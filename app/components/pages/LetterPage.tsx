import React from "react";
import type { FlowerSlot, Wrapping } from "../types";
import { BouquetSVG } from "../ui";

interface LetterPageProps {
  flowers: FlowerSlot[];
  arrangement: string;
  wrapping: Wrapping;
  recipientName: string;
  senderName: string;
  letterText: string;
  activeFont: "cursive" | "serif";
  onRecipientNameChange: (name: string) => void;
  onSenderNameChange: (name: string) => void;
  onLetterTextChange: (text: string) => void;
  onFontChange: (font: "cursive" | "serif") => void;
  onNext: () => void;
  onBack: () => void;
}

export const LetterPage: React.FC<LetterPageProps> = ({
  flowers,
  arrangement,
  wrapping,
  recipientName,
  senderName,
  letterText,
  activeFont,
  onRecipientNameChange,
  onSenderNameChange,
  onLetterTextChange,
  onFontChange,
  onNext,
  onBack,
}) => {
  const lbl: React.CSSProperties = {
    fontSize: 9.5,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: "#a09098",
    marginBottom: 11,
    display: "block",
    fontFamily: "'Jost',sans-serif",
  };

  const cta: React.CSSProperties = {
    marginTop: 24,
    width: "100%",
    padding: "14px",
    background: "#1e1820",
    color: "#fdf8f5",
    border: "none",
    borderRadius: 11,
    fontSize: 10,
    letterSpacing: 2.5,
    textTransform: "uppercase",
    fontFamily: "'Jost',sans-serif",
    cursor: "pointer",
    transition: "opacity 0.2s",
  };

  return (
    <>
      {/* Left: Preview */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 9 }}>
        <div
          style={{
            background: "#fff",
            borderRadius: 18,
            boxShadow: "0 2px 18px rgba(40,20,30,0.07)",
            padding: 7,
            opacity: 0.88,
          }}
        >
          <BouquetSVG
            flowers={flowers}
            arrangement={arrangement}
            wrapping={wrapping}
            width={220}
            height={275}
          />
        </div>
        <button
          onClick={onBack}
          style={{
            fontSize: 10,
            color: "#a09098",
            letterSpacing: 1.5,
            textTransform: "uppercase",
            fontFamily: "'Jost',sans-serif",
            background: "none",
            border: "none",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          ← Edit bouquet
        </button>
      </div>

      {/* Right: Letter Form */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          minWidth: 262,
          maxWidth: 360,
          flex: 1,
          gap: 14,
        }}
      >
        {/* To */}
        <div>
          <span style={lbl}>To</span>
          <input
            type="text"
            placeholder="Their name…"
            value={recipientName}
            onChange={(e) => onRecipientNameChange(e.target.value)}
            style={{
              width: "100%",
              padding: "11px 14px",
              borderRadius: 10,
              border: "1.5px solid #ede5e8",
              background: "#fff",
              fontSize: 14,
              fontFamily: "'Cormorant Garamond',serif",
              fontStyle: "italic",
              color: "#1e1820",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* From */}
        <div>
          <span style={lbl}>From</span>
          <input
            type="text"
            placeholder="Your name…"
            value={senderName}
            onChange={(e) => onSenderNameChange(e.target.value)}
            style={{
              width: "100%",
              padding: "11px 14px",
              borderRadius: 10,
              border: "1.5px solid #ede5e8",
              background: "#fff",
              fontSize: 14,
              fontFamily: "'Cormorant Garamond',serif",
              fontStyle: "italic",
              color: "#1e1820",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Letter Text */}
        <div>
          <div
            style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}
          >
            <span style={lbl}>Your letter</span>
            <div style={{ display: "flex", gap: 5 }}>
              {(["cursive", "serif"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => onFontChange(f)}
                  style={{
                    padding: "3px 9px",
                    borderRadius: 6,
                    fontSize: 9,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    border: activeFont === f ? "1.5px solid #1e1820" : "1.5px solid #ede5e8",
                    background: activeFont === f ? "#1e1820" : "#fff",
                    color: activeFont === f ? "#fff" : "#a09098",
                    fontFamily: "'Jost',sans-serif",
                    cursor: "pointer",
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <textarea
            placeholder={"Write something from the heart…\n\nEvery word counts. ✨"}
            value={letterText}
            onChange={(e) => onLetterTextChange(e.target.value)}
            rows={7}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: 12,
              border: "1.5px solid #ede5e8",
              background: "#fff",
              fontSize: activeFont === "cursive" ? 17 : 15,
              fontFamily: activeFont === "cursive" ? "'Brush Script MT',cursive" : "'Cormorant Garamond',serif",
              fontStyle: "italic",
              color: "#1e1820",
              lineHeight: 1.8,
              resize: "vertical",
              outline: "none",
              boxSizing: "border-box",
              boxShadow: "inset 0 1px 4px rgba(0,0,0,0.03)",
            }}
          />
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 4 }}>
            <span style={{ fontSize: 10, color: "#c0b8bc", fontFamily: "'Jost',sans-serif" }}>
              {letterText.length} chars
            </span>
          </div>
        </div>

        {/* Quick Phrases */}
        <div>
          <span style={lbl}>Quick phrases</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {[
              "You mean the world to me 🌍",
              "Thank you for everything 💕",
              "I'm so lucky to have you ✨",
              "You make every day brighter 🌸",
              "Forever grateful for you 🌷",
            ].map((p) => (
              <button
                key={p}
                onClick={() => onLetterTextChange(letterText + (letterText ? "\n\n" : "") + p)}
                style={{
                  padding: "5px 10px",
                  borderRadius: 20,
                  fontSize: 10,
                  border: "1px solid #ede5e8",
                  background: "#fff",
                  color: "#666",
                  cursor: "pointer",
                  fontFamily: "'Jost',sans-serif",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.borderColor = "#d4547a";
                  (e.target as HTMLElement).style.color = "#d4547a";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.borderColor = "#ede5e8";
                  (e.target as HTMLElement).style.color = "#666";
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <button
          className="bloom-btn"
          style={cta}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = "0.72")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = "1")}
          onClick={onNext}
        >
          Next — Pick a Theme →
        </button>
      </div>
    </>
  );
};
