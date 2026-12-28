"use client";

import { toggleSavedJob, useSavedJobs } from "@/lib/saved-jobs";
import type { Job } from "@/types/job";

interface SaveJobButtonProps {
  job: Job;
}

export function SaveJobButton({ job }: SaveJobButtonProps) {
  const savedJobs = useSavedJobs();
  const isSaved = savedJobs.some((item) => item.slug === job.slug);

  return (
    <button
      type="button"
      onClick={() => toggleSavedJob(job)}
      aria-pressed={isSaved}
      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
        isSaved
          ? "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100"
          : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
      }`}
    >
      {isSaved ? "★ Saved" : "☆ Save"}
    </button>
  );
}

