"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { KAROO_TOWNS } from "@/lib/seed";

interface Road {
  label: string;
  d: string;
  color: string;
}

const ROADS: Road[] = [
  {
    label: "N12",
    d: "M 63 42 L 50 55 L 43 68 L 57 68",
    color: "#f4c772",
  },
  {
    label: "N10",
    d: "M 70 32 L 63 42 L 50 55 L 38 38 L 19 34",
    color: "#d9743a",
  },
  {
    label: "R384",
    d: "M 50 55 L 43 27 L 38 38",
    color: "#9ca77e",
  },
];

export function KarooMap({ compact = false }: { compact?: boolean }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div
      className={`relative w-full ${compact ? "h-64" : "h-[420px]"} bg-[#13131b] border border-white/[0.07] rounded-2xl overflow-hidden`}
    >
      {/* Telemetry header */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#9ca77e]" />
        <p
          style={{
            fontFamily: "Geist Mono, monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.18em",
          }}
          className="text-[#9b968c] uppercase"
        >
          N10 / N12 / R384 · UPPER KAROO
        </p>
      </div>

      {/* Road labels */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5">
        {ROADS.map((r) => (
          <div key={r.label} className="flex items-center gap-1.5">
            <div className="w-4 h-px" style={{ background: r.color }} />
            <span
              style={{
                fontFamily: "Geist Mono, monospace",
                fontSize: "0.6rem",
                letterSpacing: "0.12em",
                color: r.color,
              }}
            >
              {r.label}
            </span>
          </div>
        ))}
      </div>

      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Background subtle grid */}
        <defs>
          <pattern id="karoo-grid" width="5" height="5" patternUnits="userSpaceOnUse">
            <path
              d="M 5 0 L 0 0 0 5"
              fill="none"
              stroke="rgba(244,199,114,0.04)"
              strokeWidth="0.2"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#karoo-grid)" />

        {/* Plateau suggestion — faint terrain */}
        <ellipse cx="50" cy="60" rx="45" ry="28" fill="rgba(217,116,58,0.03)" />
        <ellipse cx="50" cy="50" rx="40" ry="22" fill="rgba(49,44,102,0.04)" />

        {/* Roads */}
        {ROADS.map((road) => (
          <motion.path
            key={road.label}
            d={road.d}
            fill="none"
            stroke={road.color}
            strokeWidth="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.5}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.5 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        ))}

        {/* Town nodes */}
        {KAROO_TOWNS.map((town) => {
          const isHome = town.isHome;
          const isHovered = hovered === town.name;
          return (
            <g
              key={town.name}
              onMouseEnter={() => setHovered(town.name)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: "pointer" }}
            >
              {/* Glow ring for home / hovered */}
              {(isHome || isHovered) && (
                <motion.circle
                  cx={town.x}
                  cy={town.y}
                  r={isHome ? 4 : 3}
                  fill="none"
                  stroke={isHome ? "#d9743a" : "#f4c772"}
                  strokeWidth="0.5"
                  opacity={0.4}
                  animate={{ r: isHome ? [3.5, 5, 3.5] : [2.5, 4, 2.5] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
              {/* Node dot */}
              <motion.circle
                cx={town.x}
                cy={town.y}
                r={isHome ? 2.2 : 1.5}
                fill={isHome ? "#d9743a" : isHovered ? "#f4c772" : "rgba(244,241,234,0.6)"}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + Math.random() * 0.6, duration: 0.4 }}
              />
              {/* Town label */}
              {(!compact || isHome) && (
                <text
                  x={town.x}
                  y={town.y - (isHome ? 3.5 : 2.8)}
                  textAnchor="middle"
                  fontSize="2.2"
                  fill={isHome ? "#d9743a" : isHovered ? "#f4c772" : "rgba(244,241,234,0.5)"}
                  style={{ fontFamily: "Geist Mono, monospace", letterSpacing: "0.05em" }}
                >
                  {town.name.toUpperCase()}
                </text>
              )}
              {/* Tooltip */}
              {isHovered && (
                <g>
                  <rect
                    x={town.x - 12}
                    y={town.y - 14}
                    width="24"
                    height="8"
                    rx="1"
                    fill="#13131b"
                    stroke="rgba(244,199,114,0.3)"
                    strokeWidth="0.3"
                  />
                  <text
                    x={town.x}
                    y={town.y - 8.5}
                    textAnchor="middle"
                    fontSize="2"
                    fill="#f4c772"
                    style={{ fontFamily: "Geist Mono, monospace" }}
                  >
                    {town.memberCount} MEMBERS
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Home label */}
        <text
          x={KAROO_TOWNS[0].x}
          y={KAROO_TOWNS[0].y + 5}
          textAnchor="middle"
          fontSize="1.8"
          fill="rgba(217,116,58,0.6)"
          style={{ fontFamily: "Geist Mono, monospace" }}
        >
          ◦ HOME
        </text>
      </svg>
    </div>
  );
}
