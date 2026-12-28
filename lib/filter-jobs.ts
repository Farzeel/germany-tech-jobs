import type { Job } from "@/types/job";

export interface JobFilters {
  q?: string;
  location?: string;
  remote?: boolean;
  tag?: string;
}

export type RawSearchParams = Record<string, string | string[] | undefined>;

function firstParam(value: string | string[] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : undefined;
}

export function parseJobFilters(params: RawSearchParams): JobFilters {
  return {
    q: firstParam(params.q),
    location: firstParam(params.location),
    tag: firstParam(params.tag),
    remote: firstParam(params.remote) === "true",
  };
}

export function filterJobs(jobs: Job[], filters: JobFilters): Job[] {
  const q = filters.q?.trim().toLowerCase();
  const location = filters.location?.trim().toLowerCase();
  const tag = filters.tag?.trim().toLowerCase();

  return jobs.filter((job) => {
    if (q) {
      const searchable = [job.title, job.company_name, ...job.tags]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(q)) return false;
    }

    if (location && !job.location.toLowerCase().includes(location)) {
      return false;
    }

    if (filters.remote && !job.remote) {
      return false;
    }

    if (tag && !job.tags.some((t) => t.toLowerCase().includes(tag))) {
      return false;
    }

    return true;
  });
}

export const PAGE_SIZE = 12;

export function parseLimit(value: string | string[] | undefined): number {
  const raw = firstParam(value);
  const parsed = raw ? Number.parseInt(raw, 10) : Number.NaN;

  if (!Number.isFinite(parsed) || parsed < PAGE_SIZE) {
    return PAGE_SIZE;
  }

  return parsed;
}

export function buildJobsHref(filters: JobFilters, limit: number): string {
  const params = new URLSearchParams();

  if (filters.q) params.set("q", filters.q);
  if (filters.location) params.set("location", filters.location);
  if (filters.tag) params.set("tag", filters.tag);
  if (filters.remote) params.set("remote", "true");
  if (limit > PAGE_SIZE) params.set("limit", String(limit));

  const query = params.toString();
  return query ? `/?${query}` : "/";
}

