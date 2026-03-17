import React from "react";

interface WrappingProps {
  color: string;
  stripe: string;
}

export const BouquetWrapping: React.FC<WrappingProps> = ({ color, stripe }) => (
  <g>
    <defs>
      <clipPath id="wclip2">
        <polygon points="105,275 215,275 242,385 78,385" />
      </clipPath>
    </defs>
    <polygon points="105,275 215,275 242,385 78,385" fill={color} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <line
        key={i}
        x1={118 + i * 22}
        y1={275}
        x2={95 + i * 22}
        y2={385}
        stroke={stripe}
        strokeWidth={8}
        opacity={0.28}
        clipPath="url(#wclip2)"
      />
    ))}
    <path
      d="M 105 275 Q 160 268 215 275"
      fill="none"
      stroke={stripe}
      strokeWidth={1.5}
      opacity={0.5}
    />
    <path
      d="M 118 292 Q 160 282 202 292"
      fill="none"
      stroke={stripe}
      strokeWidth={3.5}
      strokeLinecap="round"
      opacity={0.8}
    />
    <path
      d="M 148 290 C 132 272 115 276 126 288 C 136 298 150 293 148 290Z"
      fill={stripe}
      opacity={0.85}
    />
    <path
      d="M 172 290 C 188 272 205 276 194 288 C 184 298 170 293 172 290Z"
      fill={stripe}
      opacity={0.85}
    />
    <circle cx={160} cy={290} r={5.5} fill={stripe} />
    <circle cx={160} cy={290} r={3} fill={color} />
  </g>
);
