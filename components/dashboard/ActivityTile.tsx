"use client";

import { motion } from "framer-motion";
import { tileVariant } from "@/lib/animations";

// Generate mock activity data for 6 months
function generateActivity(): number[] {
  return Array.from({ length: 182 }, () => {
    const r = Math.random();
    if (r < 0.45) return 0;
    if (r < 0.65) return 1;
    if (r < 0.8) return 2;
    if (r < 0.92) return 3;
    return 4;
  });
}

const LEVEL_COLORS = [
  "rgba(255,255,255,0.04)",
  "rgba(124,111,247,0.25)",
  "rgba(124,111,247,0.45)",
  "rgba(124,111,247,0.7)",
  "rgba(124,111,247,0.95)",
];

export default function ActivityTile() {
  const activity = generateActivity();

  return (
    <motion.article
      variants={tileVariant}
      className="relative overflow-hidden rounded-[18px] noise"
      style={{
        gridColumn: "span 8",
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        padding: "24px",
      }}
    >
      <p
        className="text-xs uppercase tracking-widest mb-4"
        style={{ color: "var(--muted)" }}
      >
        Activity · Last 6 months
      </p>

      <div
        className="grid gap-0.5"
        style={{
          gridTemplateColumns: "repeat(26, 1fr)",
        }}
        role="img"
        aria-label="Contribution graph showing learning activity over 6 months"
      >
        {activity.map((level, i) => (
          <motion.div
            key={i}
            className="rounded-sm"
            style={{
              height: 10,
              background: LEVEL_COLORS[level],
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.002, duration: 0.15 }}
          />
        ))}
      </div>

      <div className="flex items-center gap-2 mt-4">
        <span className="text-xs" style={{ color: "var(--muted)" }}>Less</span>
        {LEVEL_COLORS.map((c, i) => (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-sm"
            style={{ background: c }}
            aria-hidden="true"
          />
        ))}
        <span className="text-xs" style={{ color: "var(--muted)" }}>More</span>
      </div>
    </motion.article>
  );
}
