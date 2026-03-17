import React, { useState, useCallback } from "react";
import type { FlowerSlot, Wrapping } from "../types";
import { BouquetSVG } from "../ui";
import { FLOWER_META, COLORS, WRAPPING_PRESETS, ARRANGEMENTS, DEFAULT_FLOWERS } from "../constants";

interface BouquetBuilderProps {
  flowers: FlowerSlot[];
  arrangement: string;
  wrapping: Wrapping;
  selectedSlot: number;
  onSelectSlot: (i: number) => void;
  onUpdateFlower: (field: keyof FlowerSlot, value: string) => void;
  onArrangementChange: (arr: string) => void;
  onWrappingChange: (wrap: Wrapping) => void;
  onNext: () => void;
}

type Tab = "flower" | "color" | "wrap" | "layout";

export const BouquetBuilder: React.FC<BouquetBuilderProps> = ({
  flowers,
  arrangement,
  wrapping,
  selectedSlot,
  onSelectSlot,
  onUpdateFlower,
  onArrangementChange,
  onWrappingChange,
  onNext,
}) => {
  const [activeTab, setActiveTab] = useState<Tab>("flower");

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

  const fBtn = (a: boolean): React.CSSProperties => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 3,
    padding: "8px 2px",
    borderRadius: 10,
    border: a ? "1.5px solid #1e1820" : "1.5px solid #ede5e8",
    background: a ? "#f2ecf0" : "#fff",
    cursor: "pointer",
    fontSize: 16,
    transition: "all 0.15s",
  });

  const sw = (a: boolean, c: string): React.CSSProperties => ({
    width: 28,
    height: 28,
    borderRadius: "50%",
    background: c,
    border: a ? "2.5px solid #1e1820" : "2.5px solid transparent",
    outline: a ? "2px solid #fff" : "none",
    outlineOffset: -4,
    cursor: "pointer",
    transition: "all 0.15s",
    boxShadow: c === "#ffffff" ? "inset 0 0 0 1px #e5dfe3" : "none",
  });

  const tab = (a: boolean): React.CSSProperties => ({
    flex: 1,
    padding: "8px 0",
    fontSize: 9.5,
    letterSpacing: 1.8,
    textTransform: "uppercase",
    color: a ? "#1e1820" : "#b0a8ac",
    background: "none",
    border: "none",
    borderBottom: a ? "2px solid #1e1820" : "2px solid transparent",
    cursor: "pointer",
    fontFamily: "'Jost',sans-serif",
    transition: "all 0.18s",
  });

  const cur = flowers[selectedSlot];

  return (
    <>
      {/* Left: Bouquet Preview */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 9 }}>
        <div
          style={{
            background: "#fff",
            borderRadius: 18,
            boxShadow: "0 2px 20px rgba(40,20,30,0.08)",
            padding: 7,
          }}
        >
          <BouquetSVG
            flowers={flowers}
            arrangement={arrangement}
            wrapping={wrapping}
            selectedSlot={selectedSlot}
            onSelectSlot={onSelectSlot}
            width={295}
            height={380}
          />
        </div>
        <span style={{ ...lbl, marginBottom: 0 }}>tap a flower to select</span>
        <div style={{ display: "flex", gap: 5 }}>
          {flowers.map((f, i) => (
            <button
              key={i}
              onClick={() => onSelectSlot(i)}
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: f.color,
                border: selectedSlot === i ? "2.5px solid #1e1820" : "2.5px solid transparent",
                outline: selectedSlot === i ? "2px solid #fff" : "none",
                outlineOffset: -4,
                cursor: "pointer",
                boxShadow:
                  f.color === "#ffffff" ? "inset 0 0 0 1.5px #e5dfe3" : "none",
                fontSize: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.15s",
              }}
            >
              {selectedSlot === i ? "·" : ""}
            </button>
          ))}
        </div>
      </div>

      {/* Right: Controls */}
      <div style={{ display: "flex", flexDirection: "column", minWidth: 262, maxWidth: 310, flex: 1 }}>
        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid rgba(0,0,0,0.07)", marginBottom: 20 }}>
          {(["flower", "color", "wrap", "layout"] as const).map((id) => (
            <button key={id} style={tab(activeTab === id)} onClick={() => setActiveTab(id)}>
              {id === "flower" ? "Flower" : id === "color" ? "Color" : id === "wrap" ? "Wrap" : "Layout"}
            </button>
          ))}
        </div>

        {/* Flower Tab */}
        {activeTab === "flower" && (
          <div style={{ marginBottom: 22 }}>
            <span style={lbl}>Flower #{selectedSlot + 1}</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 5 }}>
              {FLOWER_META.map(({ type, label, icon, defaultColor }) => (
                <button
                  key={type}
                  style={fBtn(cur.type === type)}
                  onClick={() => {
                    onUpdateFlower("type", type);
                    onUpdateFlower("color", defaultColor);
                  }}
                >
                  <span>{icon}</span>
                  <span
                    style={{
                      fontSize: 8,
                      letterSpacing: 1,
                      textTransform: "uppercase",
                      color: cur.type === type ? "#1e1820" : "#b0a8ac",
                      fontFamily: "'Jost',sans-serif",
                    }}
                  >
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Color Tab */}
        {activeTab === "color" && (
          <div style={{ marginBottom: 22 }}>
            <span style={lbl}>Flower #{selectedSlot + 1} — color</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 16 }}>
              {COLORS.map((c) => (
                <div
                  key={c}
                  style={sw(cur.color === c, c)}
                  onClick={() => onUpdateFlower("color", c)}
                />
              ))}
            </div>
            <span style={lbl}>Custom</span>
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <input
                type="color"
                value={cur.color.startsWith("#") ? cur.color : "#e8476a"}
                onChange={(e) => onUpdateFlower("color", e.target.value)}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 7,
                  border: "1px solid #ede5e8",
                  cursor: "pointer",
                  padding: 2,
                  background: "white",
                }}
              />
              <span style={{ fontSize: 11, color: "#a09098", fontFamily: "monospace" }}>
                {cur.color}
              </span>
            </div>
          </div>
        )}

        {/* Wrapping Tab */}
        {activeTab === "wrap" && (
          <div style={{ marginBottom: 22 }}>
            <span style={lbl}>Wrapping</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {WRAPPING_PRESETS.map((w) => (
                <button
                  key={w.name}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 4,
                    padding: "7px 10px",
                    borderRadius: 8,
                    border: wrapping.name === w.name ? "1.5px solid #1e1820" : "1.5px solid #ede5e8",
                    background: wrapping.name === w.name ? "#f2ecf0" : "#fff",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                  onClick={() => onWrappingChange(w)}
                >
                  <div
                    style={{
                      width: 22,
                      height: 13,
                      borderRadius: 3,
                      background: w.color,
                      border: "1px solid #ede5e8",
                    }}
                  />
                  <span
                    style={{
                      fontSize: 7.5,
                      letterSpacing: 1,
                      textTransform: "uppercase",
                      color: wrapping.name === w.name ? "#1e1820" : "#b0a8ac",
                      fontFamily: "'Jost',sans-serif",
                    }}
                  >
                    {w.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Layout Tab */}
        {activeTab === "layout" && (
          <div style={{ marginBottom: 22 }}>
            <span style={lbl}>Arrangement</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {Object.keys(ARRANGEMENTS).map((k) => (
                <button
                  key={k}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 7,
                    border: arrangement === k ? "1.5px solid #1e1820" : "1.5px solid #ede5e8",
                    background: arrangement === k ? "#f2ecf0" : "#fff",
                    color: arrangement === k ? "#1e1820" : "#a09098",
                    cursor: "pointer",
                    fontSize: 9.5,
                    letterSpacing: 1.8,
                    textTransform: "uppercase",
                    fontFamily: "'Jost',sans-serif",
                    transition: "all 0.15s",
                  }}
                  onClick={() => onArrangementChange(k)}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <button
          className="bloom-btn"
          style={cta}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = "0.72")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = "1")}
          onClick={onNext}
        >
          Next — Write a Letter →
        </button>
      </div>
    </>
  );
};
