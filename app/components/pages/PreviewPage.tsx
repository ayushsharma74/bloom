import React, { useState, useEffect } from "react";
import type { FlowerSlot, Wrapping, Theme } from "../types";
import { BouquetSVG, PetalRain, HeartsBurst, ConfettiBurst, SparkleStars } from "../ui";

interface PreviewPageProps {
  flowers: FlowerSlot[];
  arrangement: string;
  wrapping: Wrapping;
  letter: string;
  recipientName: string;
  senderName: string;
  theme: Theme;
  onBack: () => void;
  onSave?: () => void;
  isSaving?: boolean;
}

type Phase = "envelope" | "open" | "bouquet" | "letter" | "done";

export const PreviewPage: React.FC<PreviewPageProps> = ({
  flowers,
  arrangement,
  wrapping,
  letter,
  recipientName,
  senderName,
  theme,
  onBack,
  onSave,
  isSaving = false,
}) => {
  const [phase, setPhase] = useState<Phase>("envelope");
  const [showRain, setShowRain] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);

  const isDark = theme.id === "midnight";

  useEffect(() => {
    const ts = [
      setTimeout(() => setPhase("open"), 700),
      setTimeout(() => setPhase("bouquet"), 2000),
      setTimeout(() => {
        setPhase("letter");
        setShowRain(true);
        setShowSparkles(true);
      }, 3400),
      setTimeout(() => setShowHearts(true), 4200),
      setTimeout(() => {
        setShowConfetti(true);
      }, 4800),
      setTimeout(() => {
        setShowRain(false);
        setPhase("done");
      }, 6500),
      setTimeout(() => {
        setShowHearts(false);
        setShowConfetti(false);
        setShowSparkles(false);
      }, 8000),
    ];
    return () => ts.forEach(clearTimeout);
  }, []);

  const replayEffects = () => {
    setShowRain(true);
    setShowHearts(true);
    setShowConfetti(true);
    setShowSparkles(true);
    setTimeout(() => {
      setShowRain(false);
      setShowHearts(false);
      setShowConfetti(false);
      setShowSparkles(false);
    }, 5000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        fontFamily: "'Cormorant Garamond',Georgia,serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <PetalRain flowers={flowers} active={showRain} />
      <HeartsBurst active={showHearts} />
      <ConfettiBurst active={showConfetti} />
      <SparkleStars active={showSparkles} />

      {/* Envelope */}
      {(phase === "envelope" || phase === "open") && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            animation:
              phase === "envelope" ? "envelopeWobble 1.2s ease-in-out infinite" : "none",
          }}
        >
          <div style={{ width: 240, height: 175, position: "relative", perspective: 800 }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isDark ? "#2a1540" : "#fff8f0",
                borderRadius: 14,
                border: `2px solid ${theme.accent}25`,
                boxShadow: isDark
                  ? `0 12px 50px rgba(232,121,160,0.25)`
                  : `0 12px 50px rgba(180,80,120,0.18)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "55%",
                background: isDark ? "#3a1f55" : "#ffe8f0",
                clipPath: "polygon(0 0,100% 0,50% 100%)",
                transformOrigin: "top center",
                animation:
                  phase === "open"
                    ? "lidOpen 0.9s cubic-bezier(0.68,-0.55,0.27,1.55) forwards"
                    : "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "52%",
                background: isDark ? "#321855" : "#ffdded",
                clipPath: "polygon(0 100%,50% 0,100% 100%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                width: 38,
                height: 38,
                borderRadius: "50%",
                background: theme.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                boxShadow: `0 4px 16px ${theme.accent}60`,
                animation: "pulse 1.5s ease-in-out infinite",
              }}
            >
              🌸
            </div>
          </div>
          <p
            style={{
              color: theme.accent,
              fontSize: 14,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              margin: 0,
              fontFamily: "'Jost',sans-serif",
              animation: "fadeIn 0.6s ease",
            }}
          >
            {phase === "open" ? "Opening…" : `For ${recipientName || "You"} ✨`}
          </p>
        </div>
      )}

      {/* Bouquet + Letter */}
      {(phase === "bouquet" || phase === "letter" || phase === "done") && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            animation: "bloomIn 0.8s cubic-bezier(0.34,1.56,0.64,1) forwards",
            maxWidth: 680,
            width: "100%",
          }}
        >
          {/* Recipient */}
          <div style={{ textAlign: "center", animation: "slideUp 0.6s ease 0.15s both" }}>
            <p
              style={{
                fontStyle: "italic",
                fontSize: 13,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: theme.accent,
                margin: "0 0 10px",
                fontFamily: "'Jost',sans-serif",
              }}
            >
              A gift for
            </p>
            <h1
              style={{
                fontStyle: "italic",
                fontWeight: 300,
                fontSize: 52,
                color: theme.text,
                margin: 0,
                letterSpacing: 1,
                animation: "float 3.5s ease-in-out infinite",
              }}
            >
              {recipientName || "You"}
            </h1>
          </div>

          {/* Bouquet */}
          <div
            style={{
              background: theme.card,
              borderRadius: 28,
              padding: 16,
              boxShadow: isDark
                ? "0 20px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.07)"
                : "0 20px 70px rgba(80,30,50,0.14)",
              animation: "float 4s ease-in-out 0.3s infinite",
            }}
          >
            <BouquetSVG
              flowers={flowers}
              arrangement={arrangement}
              wrapping={wrapping}
              width={280}
              height={350}
            />
          </div>

          {/* Letter */}
          {(phase === "letter" || phase === "done") && letter && (
            <div
              style={{
                background: theme.card,
                borderRadius: 22,
                padding: "32px 36px",
                maxWidth: 460,
                width: "100%",
                boxShadow: isDark ? "0 8px 40px rgba(0,0,0,0.5)" : "0 8px 40px rgba(80,30,50,0.12)",
                animation: "letterUnfold 0.7s ease forwards",
                transformOrigin: "top center",
                position: "relative",
              }}
            >
              {Array.from({ length: 8 }, (_, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: 36,
                    right: 36,
                    top: `${80 + i * 30}px`,
                    height: 1,
                    background: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
                  }}
                />
              ))}
              <div
                style={{
                  fontSize: 64,
                  fontFamily: "Georgia,serif",
                  color: theme.accent,
                  opacity: 0.15,
                  position: "absolute",
                  top: 4,
                  left: 16,
                  lineHeight: 1,
                }}
              >
                "
              </div>
              <p
                style={{
                  fontStyle: "italic",
                  fontSize: 17,
                  lineHeight: 1.88,
                  color: theme.text,
                  margin: "0 0 24px",
                  position: "relative",
                  zIndex: 1,
                  whiteSpace: "pre-wrap",
                  fontFamily: "'Cormorant Garamond',serif",
                }}
              >
                {letter}
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)"}`,
                  paddingTop: 18,
                }}
              >
                <span style={{ fontSize: 20 }}>
                  {flowers[0]?.type === "rose"
                    ? "🌹"
                    : flowers[0]?.type === "lavender"
                      ? "💜"
                      : "🌸"}
                </span>
                <span
                  style={{
                    fontStyle: "italic",
                    fontSize: 14,
                    color: theme.accent,
                    fontFamily: "'Cormorant Garamond',serif",
                  }}
                >
                  with love, {senderName || "Someone special"}
                </span>
              </div>
            </div>
          )}

          {/* Actions */}
          {phase === "done" && (
            <div
              style={{
                display: "flex",
                gap: 10,
                flexWrap: "wrap",
                justifyContent: "center",
                animation: "slideUp 0.5s ease forwards",
              }}
            >
              <button
                className="bloom-btn"
                onClick={onBack}
                style={{
                  padding: "12px 26px",
                  background: "none",
                  border: `1.5px solid ${theme.accent}`,
                  borderRadius: 50,
                  color: theme.accent,
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  fontFamily: "'Jost',sans-serif",
                  cursor: "pointer",
                }}
              >
                ← Edit
              </button>
              <button
                className="bloom-btn"
                onClick={replayEffects}
                style={{
                  padding: "12px 26px",
                  background: theme.accent,
                  border: `1.5px solid ${theme.accent}`,
                  borderRadius: 50,
                  color: isDark ? "#000" : "#fff",
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  fontFamily: "'Jost',sans-serif",
                  cursor: "pointer",
                  boxShadow: `0 4px 20px ${theme.accent}50`,
                }}
              >
                🌸 Replay magic
              </button>
              {onSave && (
                <button
                  className="bloom-btn"
                  onClick={onSave}
                  disabled={isSaving}
                  style={{
                    padding: "12px 26px",
                    background: "#d4547a",
                    border: "1.5px solid #d4547a",
                    borderRadius: 50,
                    color: "#fff",
                    fontSize: 10,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    fontFamily: "'Jost',sans-serif",
                    cursor: isSaving ? "not-allowed" : "pointer",
                    opacity: isSaving ? 0.7 : 1,
                    boxShadow: "0 4px 20px rgba(212,84,122,0.5)",
                  }}
                >
                  {isSaving ? "Saving..." : "💾 Save Bouquet"}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
