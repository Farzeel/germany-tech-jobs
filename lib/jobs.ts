import type { ArbeitnowApiResponse, Job } from "@/types/job";

const ARBEITNOW_API_URL = "https://www.arbeitnow.com/api/job-board-api";

export async function getJobs(): Promise<Job[]> {
  const response = await fetch(ARBEITNOW_API_URL, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch jobs: ${response.status}`);
  }

  const payload: ArbeitnowApiResponse = await response.json();

  return payload.data.map((job) => ({
    slug: job.slug,
    title: job.title,
    company_name: job.company_name,
    location: job.location,
    remote: job.remote,
    tags: job.tags,
    url: job.url,
  }));
}
