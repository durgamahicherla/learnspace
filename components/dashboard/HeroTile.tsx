"use client";

import { motion } from "framer-motion";
import { Flame, Zap } from "lucide-react";
import { tileVariant } from "@/lib/animations";

interface HeroTileProps {
  name: string;
  streak: number;
}

export default function HeroTile({ name, streak }: HeroTileProps) {
  return (
    <motion.article
      variants={tileVariant}
      className="relative overflow-hidden rounded-[18px] noise"
      style={{
        gridColumn: "span 8",
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        padding: "32px",
      }}
    >
      {/* Gradient blob */}
      <div
        className="absolute -top-12 -right-12 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "var(--accent)" }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <h1 className="font-syne text-3xl font-bold leading-tight">
          Welcome back,{" "}
          <span
            style={{
              background: "linear-gradient(90deg, var(--accent), var(--accent2))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {name} 👋
          </span>
        </h1>
        <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>
          You have 3 active courses · Last session 2 hours ago
        </p>

        <div className="flex items-center gap-3 mt-5">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: "rgba(78,204,163,0.12)",
              color: "var(--accent2)",
              border: "1px solid rgba(78,204,163,0.2)",
            }}
          >
            <Flame size={13} aria-hidden="true" />
            {streak}-day streak · Keep it up!
          </div>
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: "rgba(124,111,247,0.12)",
              color: "var(--accent)",
              border: "1px solid rgba(124,111,247,0.2)",
            }}
          >
            <Zap size={13} aria-hidden="true" />
            Pro Learner
          </div>
        </div>
      </div>
    </motion.article>
  );
}
