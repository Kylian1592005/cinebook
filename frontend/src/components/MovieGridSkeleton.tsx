interface MovieGridSkeletonProps {
  count?: number;
}

export default function MovieGridSkeleton({
  count = 3,
}: MovieGridSkeletonProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="card border border-base-300 bg-base-100 shadow-sm"
        >
          <div className="skeleton aspect-[2/3] w-full rounded-b-none" />
          <div className="card-body gap-3 p-4">
            <div className="skeleton h-5 w-3/4" />
            <div className="skeleton h-4 w-1/2" />
            <div className="flex gap-2 pt-1">
              <div className="skeleton h-6 w-16 rounded-full" />
              <div className="skeleton h-6 w-16 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
