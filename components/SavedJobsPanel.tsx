"use client";

import Link from "next/link";
import { toggleSavedJob, useSavedJobs } from "@/lib/saved-jobs";

export function SavedJobsPanel() {
  const savedJobs = useSavedJobs();

  if (savedJobs.length === 0) {
    return null;
  }

  return (
    <aside className="space-y-3 rounded-lg border border-amber-200 bg-amber-50/60 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-900">
          Saved jobs ({savedJobs.length})
        </h2>
        <span className="text-xs text-gray-500">Stored in this browser</span>
      </div>

      <ul className="divide-y divide-amber-200/70">
        {savedJobs.map((job) => (
          <li
            key={job.slug}
            className="flex items-center justify-between gap-3 py-2 text-sm"
          >
            <div className="min-w-0">
              <Link
                href={`/jobs/${job.slug}`}
                className="block truncate font-medium text-gray-900 hover:text-blue-600 hover:underline"
              >
                {job.title}
              </Link>
              <p className="truncate text-xs text-gray-600">
                {job.company_name} · {job.location}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleSavedJob(job)}
              className="shrink-0 text-xs font-medium text-gray-600 hover:text-red-600 hover:underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
