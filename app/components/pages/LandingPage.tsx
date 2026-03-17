import React, { useState, useEffect } from "react";
import type { FlowerSlot } from "../types";

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [mounted, setMounted] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
    setTimeout(() => setShowDemo(true), 800);
  }, []);

  const demoFlowers: FlowerSlot[] = [
    { type: "rose", color: "#e8476a" },
    { type: "peony", color: "#f4a0b5" },
    { type: "daisy", color: "#ffffff" },
    { type: "tulip", color: "#c084e8" },
    { type: "cherry", color: "#ffb3cc" },
    { type: "cosmos", color: "#fb923c" },
    { type: "lavender", color: "#a78bfa" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f9f9f9",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Ambient background orbs */}
      <div
        style={{
          position: "fixed",
          top: "-20%",
          right: "-10%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(244,161,181,0.18) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: "-10%",
          left: "-5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(168,139,250,0.14) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "40%",
          left: "30%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(251,191,36,0.08) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Nav */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px 40px",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span
            style={{
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: 28,
              color: "#1e1820",
              letterSpacing: 0.5,
            }}
          >
            Bloom
          </span>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          maxWidth: 1100,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* Center copy */}
        <div style={{ maxWidth: 600 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: 32,
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(16px)",
              transition: "all 0.7s 0.5s",
            }}
          >
            <section
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "40px 80px",
                flexDirection: "column",
                maxWidth: 1100,
                margin: "0 auto",
                textAlign: "center",
              }}
            >
              <h1
                style={{
                  fontSize: 68,
                  fontWeight: 300,
                  color: "#1e1820",
                  lineHeight: 1.1,
                  marginBottom: 20,
                  fontStyle: "italic",
                }}
              >
                Craft a bouquet
                <br />
                <span style={{ color: "#d4547a" }}>worth a thousand words</span>
              </h1>
              <p
                style={{
                  fontSize: 18,
                  color: "#666",
                  maxWidth: 440,
                  lineHeight: 1.7,
                  marginBottom: 32,
                }}
              >
                Design a custom floral arrangement, write a heartfelt letter, and share it via a
                stunning animated link. Perfect for birthdays, anniversaries, or just because.
              </p>
              <button
                onClick={onStart}
                className="bloom-btn"
                style={{
                  padding: "16px 36px",
                  background: "#1e1820",
                  color: "#fdf8f5",
                  border: "none",
                  borderRadius: 12,
                  fontSize: 12,
                  letterSpacing: 2.5,
                  textTransform: "uppercase",
                  fontFamily: "'Jost',sans-serif",
                  cursor: "pointer",
                  transition: "all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              >
                Start Creating →
              </button>
            </section>
          </div>
        </div>

      </section>
    </div>
  );
};
