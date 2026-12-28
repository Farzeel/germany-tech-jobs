export default function HomeLoading() {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <div className="h-9 w-64 animate-pulse rounded bg-gray-200" />
        <div className="h-5 w-96 max-w-full animate-pulse rounded bg-gray-200" />
      </div>

      <div className="h-28 animate-pulse rounded-lg border border-gray-200 bg-white" />

      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-44 animate-pulse rounded-lg border border-gray-200 bg-white p-5"
          />
        ))}
      </div>
    </section>
  );
}
