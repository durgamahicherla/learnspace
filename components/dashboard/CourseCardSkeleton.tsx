export default function CourseCardSkeleton() {
  return (
    <article
      className="rounded-[18px] overflow-hidden flex flex-col gap-4"
      style={{
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        padding: "24px",
      }}
      aria-label="Loading course..."
    >
      {/* Icon skeleton */}
      <div className="skeleton w-10 h-10 rounded-xl" />

      {/* Title skeleton */}
      <div className="flex flex-col gap-2">
        <div className="skeleton h-4 w-4/5 rounded" />
        <div className="skeleton h-3 w-3/5 rounded" />
      </div>

      {/* Progress skeleton */}
      <div className="mt-auto flex flex-col gap-1.5">
        <div className="skeleton h-1 w-full rounded-full" />
        <div className="flex justify-between">
          <div className="skeleton h-3 w-12 rounded" />
          <div className="skeleton h-3 w-8 rounded" />
        </div>
      </div>
    </article>
  );
}
