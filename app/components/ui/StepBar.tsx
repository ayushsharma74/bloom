import React from "react";
import type { AppStep } from "../types";

const STEPS_META: { id: AppStep; label: string }[] = [
  { id: "bouquet", label: "Bouquet" },
  { id: "letter", label: "Letter" },
  { id: "theme", label: "Theme" },
  { id: "preview", label: "Preview" },
];

export const StepBar: React.FC<{ current: AppStep }> = ({ current }) => {
  const idx = STEPS_META.findIndex((s) => s.id === current);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0, padding: "0 4px" }}>
      {STEPS_META.map((s, i) => (
        <React.Fragment key={s.id}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                background: i <= idx ? "#1e1820" : "#ede5e8",
                color: i <= idx ? "#fdf8f5" : "#b0a8ac",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                fontFamily: "'Jost',sans-serif",
                fontWeight: 500,
                transition: "all 0.3s",
              }}
            >
              {i + 1}
            </div>
            <span
              style={{
                fontSize: 8.5,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                color: i === idx ? "#1e1820" : "#b0a8ac",
                fontFamily: "'Jost',sans-serif",
              }}
            >
              {s.label}
            </span>
          </div>
          {i < STEPS_META.length - 1 && (
            <div
              style={{
                flex: 1,
                height: 1,
                background: i < idx ? "#1e1820" : "#ede5e8",
                margin: "0 5px",
                marginBottom: 18,
                transition: "background 0.3s",
                minWidth: 20,
              }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
