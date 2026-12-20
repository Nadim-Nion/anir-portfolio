import { memo } from "react";
// Project a sampled surface into rows of contour lines.
function height(x: number, z: number) {
  const peak = (center: number, width: number) =>
    Math.exp(-(((x - center) / width) ** 2));
  return (
    310 +
    z * 187 -
    225 * peak(422 + 180 * z, 118) * peakZ(z, 0.28, 0.42) -
    125 * peak(166 + 95 * z, 110) * peakZ(z, 0.55, 0.36) -
    152 * peak(755 - 120 * z, 132) * peakZ(z, 0.78, 0.34) +
    22 * Math.sin(x / 82 + z * 6)
  );
}
function peakZ(z: number, c: number, w: number) {
  return Math.exp(-(((z - c) / w) ** 2));
}
const rows = Array.from({ length: 94 }, (_, i) => {
  const z = i / 93;
  return Array.from({ length: 126 }, (_, j) => [
    j * 8 - 100,
    +height(j * 8 - 100, z).toFixed(2),
  ]);
});
export const Landscape = memo(function Landscape() {
  return (
    <svg className="landscape" viewBox="0 0 800 620" aria-hidden="true">
      <defs>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="currentColor" opacity=".23" />
        </pattern>
        <linearGradient id="ink">
          <stop stopColor="#89d890" />
          <stop offset=".42" stopColor="var(--green)" />
          <stop offset=".75" stopColor="var(--deep)" />
          <stop offset="1" stopColor="#6ccb92" />
        </linearGradient>
        <linearGradient id="fade">
          <stop stopColor="black" />
          <stop offset=".32" stopColor="white" />
        </linearGradient>
        <mask id="edge">
          <rect width="900" height="620" fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#edge)">
        <rect width="900" height="620" fill="url(#dots)" />
        {rows.map((r, i) => (
          <polygon
            key={i}
            points={r.join(" ") + " 900,640 -100,640"}
            fill="var(--bg)"
            stroke="url(#ink)"
            strokeWidth="1.1"
          />
        ))}
        {rows[0].map(
          (_, i) =>
            i % 2 === 0 && (
              <polyline
                key={i}
                points={rows.map((r) => r[i]).join(" ")}
                stroke="url(#ink)"
                strokeWidth=".65"
                opacity=".57"
                fill="none"
              />
            ),
        )}
        {[
          [40, 44, 111],
          [71, 25, 35],
          [94, 66, 166],
          [55, 77, 252],
        ].map(([i, j, top]) => {
          const [x, y] = rows[j][i];
          return (
            <g key={i} stroke="var(--green)">
              <path d={`M${x} ${top}V${y}`} strokeDasharray="4 4" />
              <circle cx={x} cy={top} r="4" fill="var(--green)" />
              <circle
                cx={x}
                cy={y}
                r="13"
                fill="var(--bg)"
                opacity=".8"
                className="pulse"
              />
              <circle cx={x} cy={y} r="6" fill="#b7f45b" />
            </g>
          );
        })}
      </g>
    </svg>
  );
});
