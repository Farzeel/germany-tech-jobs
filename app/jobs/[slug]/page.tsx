import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatDescriptionParagraphs, getJobBySlug } from "@/lib/jobs";
import { SavedJobsPanel } from "@/components/SavedJobsPanel";


interface JobDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function JobDetailContent({ params }: JobDetailPageProps) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const paragraphs = formatDescriptionParagraphs(job.description);

  return (
    <article className="space-y-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <div className="space-y-3 border-b border-gray-100 pb-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            {job.title}
          </h1>
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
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

      <div className="space-y-3 text-sm leading-relaxed text-gray-700">
        {paragraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </div>

      <div className="border-t border-gray-100 pt-5">
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Apply on Arbeitnow →
        </a>
      </div>
    </article>
  );
}

export default function JobDetailPage({ params }: JobDetailPageProps) {
  return (
    <section className="space-y-6">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline"
      >
        ← Back to all jobs
      </Link>

      <Suspense
        fallback={
          <p className="rounded-lg border border-gray-200 bg-white p-6 text-sm text-gray-500">
            Loading job details...
          </p>
        }
      >
        <JobDetailContent params={params} />
      </Suspense>
    </section>
  );
}
