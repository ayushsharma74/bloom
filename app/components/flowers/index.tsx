import React from "react";
import { shadeColor, rad } from "../utils";

export interface FlowerProps {
  color: string;
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
}

const Stem: React.FC<{ height?: number; lean?: number }> = ({ height = 85, lean = 0 }) => {
  const cx = lean * height * 0.3;
  return (
    <g>
      <path
        d={`M 0 0 Q ${cx * 0.5} ${height * 0.5} ${cx} ${height}`}
        fill="none"
        stroke="#4a7c35"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <path
        d={`M ${cx * 0.3} ${height * 0.38} C ${cx * 0.3 - 18} ${height * 0.22} ${cx * 0.3 - 26} ${height * 0.44} ${cx * 0.3 - 10} ${height * 0.5}`}
        fill="#5c9442"
      />
    </g>
  );
};

export const Rose: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => {
  const c2 = shadeColor(color, -35);
  const c3 = shadeColor(color, -55);
  return (
    <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
      <Stem height={92} lean={rotation > 0 ? 0.15 : -0.1} />
      {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -13 -22 -15 -52 0 -62 C 15 -52 13 -22 0 0"
            fill={color}
            opacity={0.88}
          />
        </g>
      ))}
      {[20, 60, 100, 140, 180, 220, 260, 300, 340].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -8 -15 -9 -36 0 -42 C 9 -36 8 -15 0 0"
            fill={c2}
            opacity={0.92}
          />
        </g>
      ))}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -4 -8 -5 -20 0 -23 C 5 -20 4 -8 0 0"
            fill={c3}
            opacity={0.95}
          />
        </g>
      ))}
      <circle r={8} fill={c3} />
    </g>
  );
};

export const Tulip: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => {
  const dark = shadeColor(color, -25);
  const light = shadeColor(color, 20);
  return (
    <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
      <Stem height={105} lean={rotation * 0.012} />
      <path
        d="M 0 0 C -28 -18 -32 -68 -12 -86 C -2 -96 0 -62 0 0"
        fill={dark}
        opacity={0.82}
      />
      <path
        d="M 0 0 C 28 -18 32 -68 12 -86 C 2 -96 0 -62 0 0"
        fill={dark}
        opacity={0.82}
      />
      <path d="M 0 0 C -22 -14 -24 -68 0 -80 C 24 -68 22 -14 0 0" fill={color} />
      <path
        d="M 0 0 C -7 -10 -5 -68 0 -78 C 5 -68 7 -10 0 0"
        fill={light}
        opacity={0.55}
      />
    </g>
  );
};

export const Daisy: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
    <Stem height={88} />
    {Array.from({ length: 14 }, (_, i) => i * (360 / 14)).map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <ellipse cx={0} cy={-33} rx={7} ry={19} fill={color} opacity={0.9} />
      </g>
    ))}
    <circle r={13} fill="#f5c518" />
    <circle r={9} fill="#e6a800" />
    {Array.from({ length: 8 }, (_, i) => i * 45).map((a) => (
      <circle
        key={a}
        cx={Math.cos(rad(a)) * 5}
        cy={Math.sin(rad(a)) * 5}
        r={1.8}
        fill="#b87800"
      />
    ))}
  </g>
);

export const Sunflower: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
    <Stem height={115} />
    {Array.from({ length: 18 }, (_, i) => i * 20).map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <ellipse cx={0} cy={-55} rx={9} ry={26} fill={color} opacity={0.85} />
      </g>
    ))}
    {Array.from({ length: 9 }, (_, i) => i * 40 + 10).map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <ellipse
          cx={0}
          cy={-42}
          rx={7}
          ry={18}
          fill={shadeColor(color, -18)}
          opacity={0.65}
        />
      </g>
    ))}
    <circle r={22} fill="#3d1f00" />
    <circle r={17} fill="#522900" />
    {Array.from({ length: 16 }, (_, i) => i * 22.5).map((a) => (
      <circle
        key={a}
        cx={Math.cos(rad(a)) * 10}
        cy={Math.sin(rad(a)) * 10}
        r={2.5}
        fill="#2a1000"
      />
    ))}
  </g>
);

export const CherryBlossom: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => {
  const c2 = shadeColor(color, -20);
  return (
    <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
      <Stem height={80} />
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -14 -12 -16 -40 -4 -52 C 4 -58 12 -52 8 -38 C 16 -38 22 -28 14 -18 C 8 -10 0 0 0 0"
            fill={color}
            opacity={0.88}
          />
          <path d="M 0 -10 L 0 -45" stroke={c2} strokeWidth={1} opacity={0.5} />
        </g>
      ))}
      <circle r={6} fill="#ffe8f0" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <line
          key={a}
          x1={0}
          y1={0}
          x2={Math.cos(rad(a)) * 8}
          y2={Math.sin(rad(a)) * 8}
          stroke="#ffb3cc"
          strokeWidth={1}
        />
      ))}
    </g>
  );
};

export const Peony: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => {
  const c2 = shadeColor(color, -22);
  const c3 = shadeColor(color, -42);
  const c4 = shadeColor(color, 18);
  return (
    <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
      <Stem height={95} />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -18 -15 -20 -55 0 -68 C 20 -55 18 -15 0 0"
            fill={color}
            opacity={0.7}
          />
        </g>
      ))}
      {[15, 55, 95, 135, 175, 215, 255, 295, 335].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -13 -12 -14 -42 0 -52 C 14 -42 13 -12 0 0"
            fill={c2}
            opacity={0.82}
          />
        </g>
      ))}
      {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -8 -8 -9 -28 0 -35 C 9 -28 8 -8 0 0"
            fill={c3}
            opacity={0.9}
          />
        </g>
      ))}
      {[20, 60, 100, 140, 180, 220, 260, 300, 340].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -5 -5 -5 -18 0 -22 C 5 -18 5 -5 0 0"
            fill={c4}
            opacity={0.8}
          />
        </g>
      ))}
      <circle r={7} fill={c3} />
    </g>
  );
};

export const Lavender: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
    <line x1={0} y1={0} x2={0} y2={105} stroke="#4a7c35" strokeWidth={2.5} strokeLinecap="round" />
    {[-35, -25, -15, -5, 5, 15, 25, 35, 45, 55].map((yOff, i) => (
      <g key={i}>
        <ellipse cx={i % 2 === 0 ? -9 : 9} cy={yOff} rx={5} ry={8} fill={color} opacity={0.85} />
        <ellipse
          cx={i % 2 === 0 ? -9 : 9}
          cy={yOff - 3}
          rx={3.5}
          ry={5}
          fill={shadeColor(color, 20)}
          opacity={0.5}
        />
      </g>
    ))}
    {[-55, -30, -5].map((y2, i) => (
      <path
        key={i}
        d={`M 0 ${y2 + 100} C ${i % 2 === 0 ? -20 : 20} ${y2 + 85} ${i % 2 === 0 ? -25 : 25} ${y2 + 95} 0 ${y2 + 100}`}
        fill="#5c9442"
        opacity={0.7}
      />
    ))}
  </g>
);

export const Orchid: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => {
  const c2 = shadeColor(color, -30);
  const c3 = shadeColor(color, 25);
  return (
    <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
      <Stem height={100} />
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -12 -18 -10 -55 0 -65 C 10 -55 12 -18 0 0"
            fill={c2}
            opacity={0.75}
          />
        </g>
      ))}
      {[60, 300].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -16 -10 -22 -42 -8 -58 C 2 -68 14 -55 10 -38 C 18 -30 14 -12 0 0"
            fill={color}
            opacity={0.88}
          />
        </g>
      ))}
      <path
        d="M -14 -8 C -18 -25 -12 -48 0 -52 C 12 -48 18 -25 14 -8 C 8 -2 -8 -2 -14 -8"
        fill={c3}
      />
      <circle r={5} fill={shadeColor(color, -10)} cx={0} cy={-20} />
    </g>
  );
};

export const Poppy: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => {
  const c2 = shadeColor(color, -28);
  return (
    <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
      <Stem height={98} />
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -28 -15 -35 -60 0 -72 C 35 -60 28 -15 0 0"
            fill={color}
            opacity={0.82}
          />
        </g>
      ))}
      {[45, 135, 225, 315].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -20 -12 -25 -48 0 -58 C 25 -48 20 -12 0 0"
            fill={c2}
            opacity={0.65}
          />
        </g>
      ))}
      <circle r={14} fill="#1a1a2e" />
      <circle r={10} fill="#2d2d44" />
      {Array.from({ length: 10 }, (_, i) => i * 36).map((a) => (
        <circle
          key={a}
          cx={Math.cos(rad(a)) * 6}
          cy={Math.sin(rad(a)) * 6}
          r={1.5}
          fill="#4a4a6a"
        />
      ))}
    </g>
  );
};

export const Wildflower: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => {
  const c2 = shadeColor(color, -20);
  return (
    <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
      <Stem height={90} />
      {[0, 50, 105, 155, 210, 265, 310].map((a, i) => (
        <g key={a} transform={`rotate(${a})`}>
          <ellipse
            cx={0}
            cy={-28 - (i % 3) * 6}
            rx={6 + (i % 2) * 3}
            ry={16 + (i % 3) * 4}
            fill={i % 2 === 0 ? color : c2}
            opacity={0.85}
          />
        </g>
      ))}
      <circle r={9} fill="#ffec6e" />
      <circle r={6} fill="#f5c518" />
    </g>
  );
};

export const Magnolia: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => {
  const ci = shadeColor(color, 28);
  return (
    <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
      <Stem height={100} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -22 -15 -26 -60 0 -75 C 26 -60 22 -15 0 0"
            fill={color}
            opacity={0.8}
          />
        </g>
      ))}
      {[30, 150, 270].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -14 -10 -16 -48 0 -58 C 16 -48 14 -10 0 0"
            fill={ci}
            opacity={0.88}
          />
        </g>
      ))}
      <circle r={12} fill="#f5e6c8" />
      {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
        <line
          key={a}
          x1={0}
          y1={0}
          x2={Math.cos(rad(a)) * 10}
          y2={Math.sin(rad(a)) * 10}
          stroke="#d4b896"
          strokeWidth={1}
          opacity={0.7}
        />
      ))}
      <circle r={5} fill="#c8a87a" />
    </g>
  );
};

export const Cosmos: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => {
  const c2 = shadeColor(color, -18);
  return (
    <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
      <Stem height={82} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
        <g key={a} transform={`rotate(${a})`}>
          <path
            d="M 0 0 C -10 -12 -12 -40 0 -50 C 12 -40 10 -12 0 0"
            fill={i % 2 === 0 ? color : c2}
            opacity={0.87}
          />
          <path
            d="M -4 -46 C -5 -52 0 -56 0 -56 C 0 -56 5 -52 4 -46"
            fill={i % 2 === 0 ? c2 : color}
            opacity={0.7}
          />
        </g>
      ))}
      <circle r={11} fill="#ffe066" />
      <circle r={7} fill="#f5c000" />
    </g>
  );
};

export const Anemone: React.FC<FlowerProps> = ({ color, x, y, scale = 1, rotation = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rotation}) scale(${scale})`}>
    <Stem height={88} />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <path
          d="M 0 0 C -20 -12 -24 -52 0 -64 C 24 -52 20 -12 0 0"
          fill={color}
          opacity={0.85}
        />
      </g>
    ))}
    <circle r={18} fill="#1a0a2e" />
    <circle r={14} fill="#2d1544" />
    {Array.from({ length: 16 }, (_, i) => i * 22.5).map((a) => (
      <circle
        key={a}
        cx={Math.cos(rad(a)) * 8}
        cy={Math.sin(rad(a)) * 8}
        r={2}
        fill="#c0a0e0"
      />
    ))}
    {Array.from({ length: 8 }, (_, i) => i * 45).map((a) => (
      <circle
        key={a}
        cx={Math.cos(rad(a)) * 4}
        cy={Math.sin(rad(a)) * 4}
        r={1.5}
        fill="#e8d0ff"
      />
    ))}
  </g>
);

export const FLOWER_COMPONENTS = {
  rose: Rose,
  tulip: Tulip,
  daisy: Daisy,
  sunflower: Sunflower,
  cherry: CherryBlossom,
  peony: Peony,
  lavender: Lavender,
  orchid: Orchid,
  poppy: Poppy,
  wildflower: Wildflower,
  magnolia: Magnolia,
  cosmos: Cosmos,
  anemone: Anemone,
};
