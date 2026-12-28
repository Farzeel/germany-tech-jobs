# Germany Tech Jobs Explorer

A Next.js App Router + TypeScript application for exploring live tech jobs in Germany, powered by the [Arbeitnow Job Board API](https://www.arbeitnow.com/api/job-board-api).

## Features
- **Server-rendered job listings** with React `<Suspense>` streaming and route-level `loading.tsx` / `error.tsx` boundaries.
- **URL-driven search & filtering** (`q`, `location`, `tag`, `remote`) using `<form method="get">` so filtered views are reload-safe and shareable.
- **URL-based "Load more" pagination** (`limit`) that preserves active filters and scroll position.
- **Dynamic job detail pages** (`/jobs/[slug]`) with safe HTML-to-text formatting and 404 handling via `notFound()`.
- **Saved jobs** persisted in browser `localStorage` via small `"use client"` leaf components (`useSyncExternalStore`).
- **Unit tests** for pure filtering and URL helper logic using Vitest.

## Tech Stack
- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Vitest

## Getting Started

```bash
npm install
npm run dev
