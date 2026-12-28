import type { ArbeitnowApiResponse, Job, JobDetail } from "@/types/job";

const ARBEITNOW_API_URL = "https://www.arbeitnow.com/api/job-board-api";

async function fetchRawJobs(): Promise<JobDetail[]> {
  const response = await fetch(ARBEITNOW_API_URL, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch jobs: ${response.status}`);
  }

  const payload: ArbeitnowApiResponse = await response.json();
  return payload.data;
}

export async function getJobs(): Promise<Job[]> {
  const jobs = await fetchRawJobs();

  return jobs.map((job) => ({
    slug: job.slug,
    title: job.title,
    company_name: job.company_name,
    location: job.location,
    remote: job.remote,
    tags: job.tags,
    url: job.url,
  }));
}

export async function getJobBySlug(slug: string): Promise<JobDetail | null> {
  const jobs = await fetchRawJobs();
  const decodedSlug = decodeURIComponent(slug);
  return jobs.find((job) => job.slug === decodedSlug) ?? null;
}

export function formatDescriptionParagraphs(html: string): string[] {
  return html
    .replace(/<\/(p|div|li|h[1-6])>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}
