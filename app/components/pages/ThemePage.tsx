import React from "react";
import type { FlowerSlot, Wrapping, Theme } from "../types";
import { BouquetSVG } from "../ui";
import { THEMES } from "../constants";

interface ThemePageProps {
  flowers: FlowerSlot[];
  arrangement: string;
  wrapping: Wrapping;
  letterText: string;
  senderName: string;
  selectedTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ThemePage: React.FC<ThemePageProps> = ({
  flowers,
  arrangement,
  wrapping,
  letterText,
  senderName,
  selectedTheme,
  onThemeChange,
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
            background: selectedTheme.bg,
            borderRadius: 22,
            padding: 18,
            boxShadow: "0 4px 28px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              background: selectedTheme.card,
              borderRadius: 14,
              padding: 8,
              boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
              marginBottom: 12,
            }}
          >
            <BouquetSVG
              flowers={flowers}
              arrangement={arrangement}
              wrapping={wrapping}
              width={180}
              height={225}
            />
          </div>
          {letterText && (
            <div style={{ background: selectedTheme.card, borderRadius: 10, padding: "12px 16px", maxWidth: 220 }}>
              <p
                style={{
                  margin: 0,
                  fontStyle: "italic",
                  fontSize: 11,
                  color: selectedTheme.text,
                  lineHeight: 1.6,
                  fontFamily: "'Cormorant Garamond',serif",
                }}
              >
                {letterText.slice(0, 80)}
                {letterText.length > 80 ? "…" : ""}
              </p>
              <p
                style={{
                  margin: "8px 0 0",
                  fontSize: 10,
                  color: selectedTheme.accent,
                  fontFamily: "'Jost',sans-serif",
                }}
              >
                — {senderName || "You"}
              </p>
            </div>
          )}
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
          ← Edit letter
        </button>
      </div>

      {/* Right: Theme Selection */}
      <div style={{ display: "flex", flexDirection: "column", minWidth: 262, maxWidth: 360, flex: 1 }}>
        <span style={{ ...lbl, marginBottom: 16 }}>Choose a theme</span>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {THEMES.map((t) => (
            <button
              key={t.id}
              className="step-card"
              onClick={() => onThemeChange(t)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 16px",
                borderRadius: 14,
                border: selectedTheme.id === t.id ? "1.5px solid #1e1820" : "1.5px solid #ede5e8",
                background: selectedTheme.id === t.id ? "#f2ecf0" : "#fff",
                cursor: "pointer",
                textAlign: "left",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 30,
                  borderRadius: 8,
                  background: t.bg,
                  border: "1px solid rgba(0,0,0,0.07)",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: t.accent }} />
              </div>
              <div>
                <div style={{ fontSize: 14, color: "#1e1820", fontStyle: "italic", marginBottom: 2 }}>
                  {t.name}
                </div>
                <div
                  style={{
                    fontSize: 9,
                    letterSpacing: 1.2,
                    color: "#a09098",
                    fontFamily: "'Jost',sans-serif",
                    textTransform: "uppercase",
                  }}
                >
                  {t.id === "midnight" ? "Dark · Dramatic" : "Light · Romantic"}
                </div>
              </div>
              {selectedTheme.id === t.id && (
                <div style={{ marginLeft: "auto", color: "#1e1820", fontSize: 16 }}>✓</div>
              )}
            </button>
          ))}
        </div>
        <button
          className="bloom-btn"
          style={{ ...cta, marginTop: 24, background: "linear-gradient(135deg,#d4547a,#a855f7)", boxShadow: "0 8px 28px rgba(212,84,122,0.3)" }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = "0.85")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = "1")}
          onClick={onNext}
        >
          🌸 Open the Gift →
        </button>
      </div>
    </>
  );
};
