function MainLoading() {
  return (
    <div className="mx-auto max-w-330 px-6 py-16" aria-busy="true">
      <span className="sr-only">Loading</span>

      {/* heading */}
      <div className="mb-10 space-y-3">
        <div className="skeleton h-4 w-24"></div>
        <div className="skeleton h-9 w-full max-w-md"></div>
        <div className="skeleton h-4 w-full max-w-lg"></div>
      </div>

      {/* card grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-box border border-base-300 bg-base-50"
          >
            <div className="skeleton h-48 w-full rounded-none"></div>
            <div className="space-y-3 p-5">
              <div className="skeleton h-5 w-4/5"></div>
              <div className="skeleton h-4 w-2/5"></div>
              <div className="skeleton h-4 w-3/5"></div>
              <div className="skeleton h-10 w-full"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MainLoading;
