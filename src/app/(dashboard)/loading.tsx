function DashboardLoading() {
  return (
    <div className="space-y-8" aria-busy="true">
      <span className="sr-only">Loading</span>

      <div className="space-y-3">
        <div className="skeleton h-8 w-56"></div>
        <div className="skeleton h-4 w-80 max-w-full"></div>
      </div>

      {/* stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-3 rounded-box border border-base-300 bg-base-50 p-5"
          >
            <div className="skeleton h-4 w-24"></div>
            <div className="skeleton h-8 w-20"></div>
            <div className="skeleton h-3 w-32"></div>
          </div>
        ))}
      </div>

      {/* table */}
      <div className="space-y-3 rounded-box border border-base-300 bg-base-50 p-5">
        <div className="skeleton h-5 w-40"></div>
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="skeleton h-12 w-full"></div>
        ))}
      </div>
    </div>
  );
}

export default DashboardLoading;
