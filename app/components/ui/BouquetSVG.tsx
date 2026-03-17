import React from "react";
import type { FlowerSlot, Wrapping } from "../types";
import { ARRANGEMENTS } from "../constants";
import { FLOWER_COMPONENTS } from "../flowers";
import { Rose } from "../flowers";
import { BouquetWrapping } from "./Wrapping";

interface BouquetSVGProps {
  flowers: FlowerSlot[];
  arrangement: string;
  wrapping: Wrapping;
  selectedSlot?: number | null;
  onSelectSlot?: (i: number) => void;
  width?: number;
  height?: number;
}

export const BouquetSVG: React.FC<BouquetSVGProps> = ({
  flowers,
  arrangement,
  wrapping,
  selectedSlot = null,
  onSelectSlot,
  width = 320,
  height = 400,
}) => {
  const positions = ARRANGEMENTS[arrangement] || ARRANGEMENTS.Classic;

  return (
    <svg width={width} height={height} viewBox="0 0 320 400">
      <defs>
        <radialGradient id="bsvgbg2" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#fffcfa" />
          <stop offset="100%" stopColor="#f7f0eb" />
        </radialGradient>
      </defs>
      <rect width={320} height={400} fill="url(#bsvgbg2)" rx={16} />
      {[...positions]
        .map((pos, i) => ({ pos, flower: flowers[i] || flowers[0], i }))
        .sort((a, b) => a.pos.y - b.pos.y)
        .reverse()
        .map(({ pos, flower, i }) => {
          const F = FLOWER_COMPONENTS[flower.type] || Rose;
          return (
            <g
              key={i}
              onClick={() => onSelectSlot?.(i)}
              style={{ cursor: onSelectSlot ? "pointer" : "default" }}
            >
              {selectedSlot === i && (
                <circle
                  cx={pos.x}
                  cy={pos.y - 38}
                  r={50}
                  fill="rgba(30,24,32,0.04)"
                  stroke="#1e1820"
                  strokeWidth={1}
                  strokeDasharray="4 4"
                  opacity={0.45}
                />
              )}
              <F {...pos} color={flower.color} />
            </g>
          );
        })}
      <BouquetWrapping color={wrapping.color} stripe={wrapping.stripe} />
    </svg>
  );
};
