import CourseCardSkeleton from "@/components/dashboard/CourseCardSkeleton";

function TileSkeleton({ cols = 4, rows = 1 }: { cols?: number; rows?: number }) {
  return (
    <div
      className="skeleton rounded-[18px]"
      style={{
        gridColumn: `span ${cols}`,
        height: rows === 1 ? 160 : 120,
      }}
    />
  );
}

export default function DashboardLoading() {
  return (
    <div
      className="grid gap-4"
      style={{ gridTemplateColumns: "repeat(12, 1fr)" }}
      aria-label="Loading dashboard..."
    >
      {/* Hero + Streak */}
      <TileSkeleton cols={8} />
      <TileSkeleton cols={4} />

      {/* Courses */}
      <TileSkeleton cols={4} />
      <TileSkeleton cols={4} />
      <TileSkeleton cols={4} />

      {/* Activity + Stats */}
      <TileSkeleton cols={8} />
      <TileSkeleton cols={4} />
    </div>
  );
}
