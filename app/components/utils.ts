export function shadeColor(hex: string, amt: number): string {
  if (!hex || !hex.startsWith("#")) return hex || "#ccc";
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amt));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amt));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amt));
  return `rgb(${r},${g},${b})`;
}

export const rad = (deg: number) => (deg * Math.PI) / 180;
export const rnd = (min: number, max: number) => Math.random() * (max - min) + min;
