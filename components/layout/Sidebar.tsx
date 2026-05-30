"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Calendar,
  Trophy,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "progress", label: "Progress", icon: BarChart3 },
  { id: "schedule", label: "Schedule", icon: Calendar },
  { id: "achievements", label: "Achievements", icon: Trophy },
];

export default function Sidebar() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.nav
      animate={{ width: collapsed ? 68 : 220 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative flex flex-col gap-1 h-screen overflow-hidden"
      style={{
        background: "var(--bg2)",
        borderRight: "1px solid var(--border)",
        padding: "24px 12px",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 mb-6 px-2 overflow-hidden">
        <div
          className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center font-syne font-bold text-sm"
          style={{ background: "rgba(124,111,247,0.2)", color: "var(--accent)" }}
        >
          L
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-syne font-bold text-base whitespace-nowrap overflow-hidden"
              style={{ color: "var(--text)" }}
            >
              learn<span style={{ color: "var(--accent)" }}>space</span>
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <div className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className="relative flex items-center gap-3 rounded-xl text-left overflow-hidden"
              style={{
                padding: collapsed ? "10px 14px" : "10px 14px",
                color: isActive ? "var(--accent)" : "var(--muted)",
                transition: "color 0.2s",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                width: "100%",
              }}
            >
              {/* Active background with layoutId — Framer Motion micro-interaction */}
              {isActive && (
                <motion.div
                  layoutId="nav-highlight"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: "rgba(124,111,247,0.15)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon size={18} className="relative z-10 flex-shrink-0" aria-hidden="true" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    className="relative z-10 text-sm font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      {/* Settings + Collapse */}
      <div className="flex flex-col gap-1">
        <button
          className="flex items-center gap-3 rounded-xl px-3 py-2"
          style={{ color: "var(--muted)", background: "transparent", border: "none", cursor: "pointer" }}
        >
          <Settings size={18} aria-hidden="true" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm"
              >
                Settings
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-8 h-8 rounded-lg mx-auto mt-2"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid var(--border)",
            color: "var(--muted)",
            cursor: "pointer",
          }}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>
    </motion.nav>
  );
}
