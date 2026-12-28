"use client";

import { useSyncExternalStore } from "react";
import type { Job } from "@/types/job";

const STORAGE_KEY = "germany-tech-jobs:saved";
const CHANGE_EVENT = "saved-jobs-change";
const EMPTY_JOBS: Job[] = [];

let cachedRaw: string | null = null;
let cachedJobs: Job[] = EMPTY_JOBS;

function getSnapshot(): Job[] {
  if (typeof window === "undefined") return EMPTY_JOBS;

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedJobs;

  cachedRaw = raw;
  if (!raw) {
    cachedJobs = EMPTY_JOBS;
    return cachedJobs;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    cachedJobs = Array.isArray(parsed) ? (parsed as Job[]) : EMPTY_JOBS;
  } catch {
    cachedJobs = EMPTY_JOBS;
  }

  return cachedJobs;
}

function getServerSnapshot(): Job[] {
  return EMPTY_JOBS;
}

function subscribe(callback: () => void): () => void {
  const handleChange = () => callback();
  window.addEventListener("storage", handleChange);
  window.addEventListener(CHANGE_EVENT, handleChange);

  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(CHANGE_EVENT, handleChange);
  };
}

export function toggleSavedJob(job: Job): void {
  const current = getSnapshot();
  const exists = current.some((item) => item.slug === job.slug);
  const next = exists
    ? current.filter((item) => item.slug !== job.slug)
    : [job, ...current];

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useSavedJobs(): Job[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
