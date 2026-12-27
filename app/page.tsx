import { Suspense } from "react";
import { JobCard } from "@/components/JobCard";
import { getJobs } from "@/lib/jobs";

async function JobsList() {
  const jobs = await getJobs();

  if (jobs.length === 0) {
    return (
      <p className="rounded-lg border border-gray-200 bg-white p-6 text-sm text-gray-600">
        No jobs found right now. Please check back later.
      </p>
    );
  }

  return (
    <>
      <p className="text-sm font-medium text-gray-700">
        Showing {jobs.length} live jobs
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {jobs.map((job) => (
          <JobCard key={job.slug} job={job} />
        ))}
      </div>
    </>
  );
}

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Tech Jobs in Germany
        </h1>
        <p className="text-gray-600">
          Browse current remote and on-site software, data, and engineering
          roles across Germany.
        </p>
      </div>

      <Suspense
        fallback={
          <p className="rounded-lg border border-gray-200 bg-white p-6 text-sm text-gray-500">
            Loading live tech jobs...
          </p>
        }
      >
        <JobsList />
      </Suspense>
    </section>
  );
}
