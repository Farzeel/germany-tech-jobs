import type { Job } from "@/types/job";
import Link from "next/link";
import { SaveJobButton } from "@/components/SaveJobButton";


interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition hover:border-gray-300">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
       <h2 className="text-lg font-semibold leading-snug text-gray-900">
  <Link
    href={`/jobs/${job.slug}`}
    className="hover:text-blue-600 hover:underline"
  >
    {job.title}
  </Link>
</h2>

          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              job.remote
                ? "bg-green-100 text-green-800"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {job.remote ? "Remote" : "On-site"}
          </span>
        </div>

        <div className="text-sm text-gray-600">
          <p className="font-medium text-gray-800">{job.company_name}</p>
          <p>{job.location}</p>
        </div>

        {job.tags.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {job.tags.map((tag, index) => (
              <li
                key={`${job.slug}-${tag}-${index}`}
                className="rounded bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

<div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-3 text-sm font-medium">
  <div className="flex items-center gap-3">
    <Link
      href={`/jobs/${job.slug}`}
      className="text-gray-800 hover:text-blue-600 hover:underline"
    >
      View details
    </Link>
    <a
      href={job.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:text-blue-800 hover:underline"
    >
      Original →
    </a>
  </div>
  <SaveJobButton job={job} />
</div>


    </article>
  );
}
