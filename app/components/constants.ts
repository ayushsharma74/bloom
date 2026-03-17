import type { FlowerType, Arrangement, Wrapping, Theme } from "./types";

export const COLORS = [
  "#e8476a", "#ff8fa3", "#f9a8d4", "#fce7f3", "#c084e8", "#a855f7",
  "#ddd6fe", "#818cf8", "#fbbf24", "#fb923c", "#fde68a", "#ffffff",
  "#86efac", "#6ee7b7", "#67e8f9", "#7dd3fc", "#ef4444", "#dc2626",
  "#fca5a5", "#fda4af",
];

export const WRAPPING_PRESETS: Wrapping[] = [
  { name: "Blush", color: "#ffd6e7", stripe: "#f4a0b8" },
  { name: "Sage", color: "#d4edda", stripe: "#98c9a3" },
  { name: "Ivory", color: "#fef9ef", stripe: "#e8d5b7" },
  { name: "Lilac", color: "#e8d5f5", stripe: "#c4a0d8" },
  { name: "Sky", color: "#dbeafe", stripe: "#93c5fd" },
  { name: "Champagne", color: "#f5e6c8", stripe: "#d4a96a" },
  { name: "Ash", color: "#e2e8f0", stripe: "#94a3b8" },
];

export const THEMES: Theme[] = [
  { id: "blush", name: "Blush Garden", bg: "linear-gradient(135deg,#fff0f5 0%,#ffe4ec 100%)", accent: "#d4547a", text: "#3d1a28", card: "rgba(255,255,255,0.88)" },
  { id: "midnight", name: "Midnight Rose", bg: "linear-gradient(135deg,#0d0a1a 0%,#1a0d2e 100%)", accent: "#e879a0", text: "#f5e6f0", card: "rgba(30,15,45,0.92)" },
  { id: "meadow", name: "Summer Meadow", bg: "linear-gradient(135deg,#f0faf0 0%,#e8f5e0 100%)", accent: "#5a8a3c", text: "#1a2d15", card: "rgba(255,255,255,0.88)" },
  { id: "golden", name: "Golden Hour", bg: "linear-gradient(135deg,#fff8e8 0%,#fff0c8 100%)", accent: "#c8860a", text: "#3d2a05", card: "rgba(255,255,255,0.88)" },
  { id: "lavender", name: "Lavender Mist", bg: "linear-gradient(135deg,#f5f0ff 0%,#ede0ff 100%)", accent: "#7c4dbd", text: "#2a1550", card: "rgba(255,255,255,0.88)" },
  { id: "ocean", name: "Ocean Breeze", bg: "linear-gradient(135deg,#e8f4ff 0%,#d0eaff 100%)", accent: "#2980b9", text: "#0a2540", card: "rgba(255,255,255,0.88)" },
];

export const FLOWER_META: { type: FlowerType; label: string; icon: string; defaultColor: string }[] = [
  { type: "rose", label: "Rose", icon: "🌹", defaultColor: "#e8476a" },
  { type: "peony", label: "Peony", icon: "🌸", defaultColor: "#f4a0b5" },
  { type: "tulip", label: "Tulip", icon: "🌷", defaultColor: "#e85d8a" },
  { type: "orchid", label: "Orchid", icon: "🌺", defaultColor: "#c084e8" },
  { type: "daisy", label: "Daisy", icon: "🌼", defaultColor: "#ffffff" },
  { type: "cosmos", label: "Cosmos", icon: "✿", defaultColor: "#f472b6" },
  { type: "cherry", label: "Cherry", icon: "🌸", defaultColor: "#ffb3cc" },
  { type: "anemone", label: "Anemone", icon: "❀", defaultColor: "#a855f7" },
  { type: "magnolia", label: "Magnolia", icon: "⚘", defaultColor: "#fce7f3" },
  { type: "poppy", label: "Poppy", icon: "❁", defaultColor: "#ef4444" },
  { type: "wildflower", label: "Wild", icon: "✽", defaultColor: "#fb923c" },
  { type: "lavender", label: "Lavender", icon: "꩜", defaultColor: "#a78bfa" },
  { type: "sunflower", label: "Sunflower", icon: "🌻", defaultColor: "#fbbf24" },
];

export const ARRANGEMENTS: Record<string, Arrangement[]> = {
  Classic: [
    { x: 160, y: 185, scale: 1.1, rotation: -8 },
    { x: 218, y: 198, scale: 1.0, rotation: 12 },
    { x: 102, y: 202, scale: 0.95, rotation: -18 },
    { x: 192, y: 225, scale: 0.88, rotation: 18 },
    { x: 130, y: 228, scale: 0.88, rotation: -6 },
    { x: 160, y: 218, scale: 0.8, rotation: 3 },
    { x: 245, y: 232, scale: 0.78, rotation: 28 },
  ],
  Cascade: [
    { x: 160, y: 145, scale: 1.18, rotation: 0 },
    { x: 98, y: 192, scale: 1.02, rotation: -22 },
    { x: 222, y: 192, scale: 1.02, rotation: 22 },
    { x: 65, y: 252, scale: 0.88, rotation: -38 },
    { x: 255, y: 252, scale: 0.88, rotation: 38 },
    { x: 38, y: 305, scale: 0.74, rotation: -52 },
    { x: 282, y: 305, scale: 0.74, rotation: 52 },
  ],
  Tight: [
    { x: 160, y: 175, scale: 0.92, rotation: 0 },
    { x: 128, y: 192, scale: 0.87, rotation: -14 },
    { x: 192, y: 192, scale: 0.87, rotation: 14 },
    { x: 112, y: 215, scale: 0.8, rotation: -28 },
    { x: 208, y: 215, scale: 0.8, rotation: 28 },
    { x: 142, y: 215, scale: 0.75, rotation: -8 },
    { x: 178, y: 215, scale: 0.75, rotation: 8 },
  ],
  Arch: [
    { x: 160, y: 148, scale: 1.15, rotation: 0 },
    { x: 110, y: 168, scale: 1.0, rotation: -18 },
    { x: 210, y: 168, scale: 1.0, rotation: 18 },
    { x: 72, y: 208, scale: 0.9, rotation: -34 },
    { x: 248, y: 208, scale: 0.9, rotation: 34 },
    { x: 50, y: 258, scale: 0.78, rotation: -48 },
    { x: 270, y: 258, scale: 0.78, rotation: 48 },
  ],
  Asymmetric: [
    { x: 130, y: 160, scale: 1.2, rotation: -5 },
    { x: 195, y: 185, scale: 0.95, rotation: 15 },
    { x: 88, y: 210, scale: 1.0, rotation: -22 },
    { x: 240, y: 220, scale: 0.82, rotation: 28 },
    { x: 158, y: 215, scale: 0.88, rotation: 5 },
    { x: 68, y: 262, scale: 0.74, rotation: -38 },
    { x: 210, y: 255, scale: 0.7, rotation: 20 },
  ],
};

export const DEFAULT_FLOWERS = [
  { type: "rose" as FlowerType, color: "#e8476a" },
  { type: "peony" as FlowerType, color: "#f4a0b5" },
  { type: "daisy" as FlowerType, color: "#ffffff" },
  { type: "tulip" as FlowerType, color: "#c084e8" },
  { type: "cherry" as FlowerType, color: "#ffb3cc" },
  { type: "cosmos" as FlowerType, color: "#fb923c" },
  { type: "lavender" as FlowerType, color: "#a78bfa" },
];
