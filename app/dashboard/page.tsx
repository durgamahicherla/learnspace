import { Suspense } from "react";
import { createServerClient } from "@/lib/supabase";
import { staggerContainer, tileVariant } from "@/lib/animations";
import type { Course } from "@/types";

// Client components
import HeroTile from "@/components/dashboard/HeroTile";
import CourseCard from "@/components/dashboard/CourseCard";
import CourseCardSkeleton from "@/components/dashboard/CourseCardSkeleton";
import ActivityTile from "@/components/dashboard/ActivityTile";
import { StatsTile, StreakTile } from "@/components/dashboard/StatsTile";
import BentoGrid from "@/components/dashboard/BentoGrid";

// ---- Server component: fetches courses from Supabase ----
async function CoursesList() {
  let courses: Course[] = [];
  let error: string | null = null;

  try {
    const supabase = createServerClient();
    const { data, error: sbError } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (sbError) throw sbError;
    courses = data ?? [];
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load courses";
    console.error("[Dashboard] Supabase error:", err);
  }

  if (error) {
    return (
      <div
        className="col-span-12 rounded-[18px] p-6 text-center"
        style={{ background: "rgba(249,123,123,0.08)", border: "1px solid rgba(249,123,123,0.2)" }}
        role="alert"
      >
        <p className="text-sm" style={{ color: "#f97b7b" }}>
          Could not load courses — {error}
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
          Check your Supabase environment variables and table setup.
        </p>
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="col-span-12 text-center py-8" style={{ color: "var(--muted)" }}>
        No courses found. Add some rows to your Supabase <code>courses</code> table.
      </div>
    );
  }

  return (
    <>
      {courses.map((course) => (
        <div key={course.id} style={{ gridColumn: "span 4" }}>
          <CourseCard course={course} />
        </div>
      ))}
    </>
  );
}

// ---- Loading skeleton for Suspense boundary ----
function CoursesLoadingFallback() {
  return (
    <>
      {[1, 2, 3].map((i) => (
        <div key={i} style={{ gridColumn: "span 4" }}>
          <CourseCardSkeleton />
        </div>
      ))}
    </>
  );
}

// ---- Main Dashboard Page (Server Component) ----
export default function DashboardPage() {
  const user = { name: "Rahul", streak: 14 };
  const stats = { weeklyHours: 8.4, lessonsThisWeek: 12, avgQuizScore: 87, certificates: 2 };

  return (
    <BentoGrid>
      {/* Row 1: Hero + Streak */}
      <HeroTile name={user.name} streak={user.streak} />
      <StreakTile streak={user.streak} />

      {/* Row 2: Courses from Supabase via Suspense */}
      <Suspense fallback={<CoursesLoadingFallback />}>
        <CoursesList />
      </Suspense>

      {/* Row 3: Activity + Stats */}
      <ActivityTile />
      <StatsTile {...stats} />
    </BentoGrid>
  );
}
