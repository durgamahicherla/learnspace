"use client";

import { motion } from "framer-motion";
import { tileVariant } from "@/lib/animations";

interface StatsTileProps {
  weeklyHours: number;
  lessonsThisWeek: number;
  avgQuizScore: number;
  certificates: number;
}

export function StatsTile({ weeklyHours, lessonsThisWeek, avgQuizScore, certificates }: StatsTileProps) {
  const stats = [
    { label: "Hours learned", value: `${weeklyHours}h`, color: "var(--accent)" },
    { label: "Lessons done", value: lessonsThisWeek, color: "var(--accent2)" },
    { label: "Quiz score avg", value: `${avgQuizScore}%`, color: "var(--accent3)" },
    { label: "Certificates", value: certificates, color: "var(--text)" },
  ];

  return (
    <motion.article
      variants={tileVariant}
      className="relative overflow-hidden rounded-[18px] noise"
      style={{
        gridColumn: "span 4",
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        padding: "24px",
      }}
    >
      <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--muted)" }}>
        This Week
      </p>
      <dl className="flex flex-col gap-0">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="flex justify-between items-center py-3.5"
            style={{
              borderBottom: i < stats.length - 1 ? "1px solid var(--border)" : "none",
            }}
          >
            <dt className="text-sm" style={{ color: "var(--muted)" }}>{s.label}</dt>
            <dd className="text-sm font-semibold font-syne" style={{ color: s.color }}>{s.value}</dd>
          </div>
        ))}
      </dl>
    </motion.article>
  );
}

interface StreakTileProps {
  streak: number;
}

export function StreakTile({ streak }: StreakTileProps) {
  const goal = 21;
  const dots = Array.from({ length: 14 }, (_, i) => i < streak % 14);

  return (
    <motion.article
      variants={tileVariant}
      className="relative overflow-hidden rounded-[18px] noise"
      style={{
        gridColumn: "span 4",
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        padding: "24px",
      }}
    >
      <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>
        Current Streak
      </p>
      <p
        className="font-syne font-bold leading-none mb-1"
        style={{ fontSize: 56, color: "var(--accent3)" }}
        aria-label={`${streak} day streak`}
      >
        {streak}
      </p>
      <p className="text-sm" style={{ color: "var(--muted)" }}>days in a row</p>

      {/* Streak dots */}
      <div className="flex gap-1 mt-4 flex-wrap" aria-hidden="true">
        {dots.map((active, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full"
            style={{
              background: active ? "var(--accent3)" : "rgba(255,255,255,0.08)",
            }}
          />
        ))}
      </div>

      <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>
        {goal - streak} more days → Gold badge 🥇
      </p>
    </motion.article>
  );
}
