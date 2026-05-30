import type { ReactNode } from "react";
import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar — client component (handles collapse animation) */}
      <Sidebar />

      {/* Main content */}
      <main
        className="flex-1 overflow-y-auto"
        style={{ background: "var(--bg3)", padding: "28px" }}
      >
        {children}
      </main>
    </div>
  );
}
