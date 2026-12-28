import { describe, expect, it } from "vitest";
import {
  PAGE_SIZE,
  buildJobsHref,
  filterJobs,
  parseJobFilters,
  parseLimit,
} from "@/lib/filter-jobs";
import type { Job } from "@/types/job";

const sampleJobs: Job[] = [
  {
    slug: "senior-react-berlin",
    title: "Senior React Engineer",
    company_name: "BerlinTech GmbH",
    location: "Berlin, Germany",
    remote: true,
    tags: ["React", "TypeScript", "Frontend"],
    url: "https://www.arbeitnow.com/view/senior-react-berlin",
  },
  {
    slug: "devops-munich",
    title: "DevOps Specialist",
    company_name: "CloudWerk",
    location: "Munich, Germany",
    remote: false,
    tags: ["Docker", "Kubernetes", "AWS"],
    url: "https://www.arbeitnow.com/view/devops-munich",
  },
  {
    slug: "fullstack-node-hamburg",
    title: "Fullstack Node Developer",
    company_name: "Nordic Apps",
    location: "Hamburg, Germany",
    remote: true,
    tags: ["Node.js", "TypeScript", "React"],
    url: "https://www.arbeitnow.com/view/fullstack-node-hamburg",
  },
];

describe("filterJobs", () => {
  it("returns all jobs when no filters are active", () => {
    expect(filterJobs(sampleJobs, {})).toHaveLength(3);
  });

  it("filters by query across title, company, and tags (case-insensitive)", () => {
    expect(filterJobs(sampleJobs, { q: "react" }).map((j) => j.slug)).toEqual([
      "senior-react-berlin",
      "fullstack-node-hamburg",
    ]);
    expect(filterJobs(sampleJobs, { q: "cloudwerk" }).map((j) => j.slug)).toEqual([
      "devops-munich",
    ]);
  });

  it("filters by location", () => {
    expect(filterJobs(sampleJobs, { location: "munich" }).map((j) => j.slug)).toEqual([
      "devops-munich",
    ]);
  });

  it("filters remote-only jobs", () => {
    expect(filterJobs(sampleJobs, { remote: true }).map((j) => j.slug)).toEqual([
      "senior-react-berlin",
      "fullstack-node-hamburg",
    ]);
  });

  it("filters by tag", () => {
    expect(filterJobs(sampleJobs, { tag: "kubernetes" }).map((j) => j.slug)).toEqual([
      "devops-munich",
    ]);
  });

  it("combines multiple filters together", () => {
    const result = filterJobs(sampleJobs, {
      q: "typescript",
      location: "hamburg",
      remote: true,
      tag: "node",
    });
    expect(result.map((j) => j.slug)).toEqual(["fullstack-node-hamburg"]);
  });

  it("returns an empty array when nothing matches", () => {
    expect(filterJobs(sampleJobs, { q: "rust", remote: true })).toEqual([]);
  });
});

describe("URL filter & pagination helpers", () => {
  it("parses raw search params safely", () => {
    expect(
      parseJobFilters({
        q: "  react ",
        location: ["Berlin", "Munich"],
        remote: "true",
        tag: "",
      })
    ).toEqual({
      q: "react",
      location: "Berlin",
      remote: true,
      tag: undefined,
    });
  });

  it("falls back to PAGE_SIZE for invalid or small limits", () => {
    expect(parseLimit(undefined)).toBe(PAGE_SIZE);
    expect(parseLimit("abc")).toBe(PAGE_SIZE);
    expect(parseLimit("5")).toBe(PAGE_SIZE);
    expect(parseLimit("24")).toBe(24);
  });

  it("builds a clean href preserving active filters and limit", () => {
    expect(buildJobsHref({ q: "react", remote: true }, 24)).toBe(
      "/?q=react&remote=true&limit=24"
    );
    expect(buildJobsHref({}, PAGE_SIZE)).toBe("/");
  });
});
