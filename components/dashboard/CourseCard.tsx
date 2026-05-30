"use client";

import { motion } from "framer-motion";
import { BookOpen, Code, Database, Palette, Cpu } from "lucide-react";
import { cardHover, progressBarVariant, tileVariant } from "@/lib/animations";
import type { Course } from "@/types";

interface CourseCardProps {
  course: Course;
}

const iconMap: Record<string, React.ReactElement> = {
  Code: <Code size={20} aria-hidden={true} />,
  Database: <Database size={20} aria-hidden={true} />,
  Palette: <Palette size={20} aria-hidden={true} />,
  Cpu: <Cpu size={20} aria-hidden={true} />,
  BookOpen: <BookOpen size={20} aria-hidden={true} />,
};

const colorMap: Record<string, { bg: string; color: string }> = {
  Code: { bg: "rgba(78,204,163,0.15)", color: "#4ecca3" },
  Database: { bg: "rgba(247,197,111,0.15)", color: "#f7c56f" },
  Palette: { bg: "rgba(249,123,123,0.15)", color: "#f97b7b" },
  Cpu: { bg: "rgba(96,165,250,0.15)", color: "#60a5fa" },
  default: { bg: "rgba(124,111,247,0.15)", color: "#7c6ff7" },
};

export default function CourseCard({ course }: CourseCardProps) {
  const colors = colorMap[course.icon_name] ?? colorMap.default;
  const icon = iconMap[course.icon_name] ?? iconMap.BookOpen;
  const totalLessons = Math.round(course.progress / 5);
  const doneLessons = Math.round((course.progress / 100) * totalLessons);

  return (
    <motion.article
      variants={tileVariant}
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="relative overflow-hidden rounded-[18px] flex flex-col gap-3 h-full"
      style={{
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        padding: "24px",
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: colors.bg, color: colors.color }}
      >
        {icon}
      </div>

      <div>
        <h3 className="font-syne font-semibold text-sm leading-snug" style={{ color: "var(--text)" }}>
          {course.title}
        </h3>
        <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
          {doneLessons} of {totalLessons} lessons
        </p>
      </div>

      <div className="mt-auto">
        <div
          className="h-1 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.07)" }}
          role="progressbar"
          aria-valuenow={course.progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${colors.color}, rgba(124,111,247,0.8))` }}
            custom={course.progress}
            variants={progressBarVariant}
            initial="hidden"
            animate="visible"
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-xs" style={{ color: "var(--muted)" }}>Progress</span>
          <span className="text-xs font-medium" style={{ color: colors.color }}>{course.progress}%</span>
        </div>
      </div>
    </motion.article>
  );
}