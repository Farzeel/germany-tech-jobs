
import Link from "next/link";
import { Suspense } from "react";
import { JobCard } from "@/components/JobCard";
import {
  PAGE_SIZE,
  buildJobsHref,
  filterJobs,
  parseJobFilters,
  parseLimit,
  type RawSearchParams,
} from "@/lib/filter-jobs";
import { getJobs } from "@/lib/jobs";
import { SavedJobsPanel } from "@/components/SavedJobsPanel";

interface HomePageProps {
  searchParams: Promise<RawSearchParams>;
}


interface HomePageProps {
  searchParams: Promise<RawSearchParams>;
}

async function JobsSection({ searchParams }: HomePageProps) {
  const rawParams = await searchParams;
  const filters = parseJobFilters(rawParams);
  const limit = parseLimit(rawParams.limit);
  const allJobs = await getJobs();
  const jobs = filterJobs(allJobs, filters);

  const visibleJobs = jobs.slice(0, limit);
  const hasMore = visibleJobs.length < jobs.length;
  const nextHref = buildJobsHref(filters, limit + PAGE_SIZE);

  const hasActiveFilters = Boolean(
    filters.q || filters.location || filters.tag || filters.remote
  );

  const formKey = `${filters.q ?? ""}-${filters.location ?? ""}-${filters.tag ?? ""}-${filters.remote ? "1" : "0"}`;

  return (
    <div className="space-y-6">
      <form
        key={formKey}
        method="get"
        action="/"
        className="grid gap-3 rounded-lg border border-gray-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <input
          type="text"
          name="q"
          defaultValue={filters.q ?? ""}
          placeholder="Search title, company, tag..."
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          name="location"
          defaultValue={filters.location ?? ""}
          placeholder="Location (e.g. Berlin)"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          name="tag"
          defaultValue={filters.tag ?? ""}
          placeholder="Tag (e.g. React, DevOps)"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
        <label className="flex items-center gap-2 rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700">
          <input
            type="checkbox"
            name="remote"
            value="true"
            defaultChecked={Boolean(filters.remote)}
            className="h-4 w-4"
          />
          Remote only
        </label>

        <div className="flex items-center gap-3 sm:col-span-2 lg:col-span-4">
          <button
            type="submit"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Apply filters
          </button>
          {hasActiveFilters && (
            <Link
              href="/"
              className="text-sm font-medium text-gray-600 underline hover:text-gray-900"
            >
              Clear filters
            </Link>
          )}
        </div>
      </form>

      <p className="text-sm font-medium text-gray-700">
        Showing {visibleJobs.length} of {jobs.length} matching jobs
      </p>

      {jobs.length === 0 ? (
        <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-6 text-sm text-gray-600">
          <p>No jobs match your current filters.</p>
          {hasActiveFilters && (
            <Link
              href="/"
              className="inline-block font-medium text-blue-600 underline hover:text-blue-800"
            >
              Reset all filters
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            {visibleJobs.map((job) => (
              <JobCard key={job.slug} job={job} />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-2">
              <Link
                href={nextHref}
                scroll={false}
                className="rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-800 shadow-sm hover:bg-gray-50"
              >
                Load more jobs ({jobs.length - visibleJobs.length} remaining)
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
}


export default function HomePage({ searchParams }: HomePageProps) {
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
      <SavedJobsPanel />


      <Suspense
        fallback={
          <p className="rounded-lg border border-gray-200 bg-white p-6 text-sm text-gray-500">
            Loading live tech jobs...
          </p>
        }
      >
        <JobsSection searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
