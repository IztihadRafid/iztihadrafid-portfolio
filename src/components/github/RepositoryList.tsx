"use client";

import { ArrowUpRight, FolderOpen, GitFork, Star } from "lucide-react";
import GitHubError from "./GitHubError";
import { useGitHubData } from "./useGitHubData";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3572A5",
  HTML: "#E34F26",
  CSS: "#563D7C",
  SCSS: "#C6538C",
  Vue: "#41B883",
  Svelte: "#FF3E00",
  React: "#61DAFB",
  "Next.js": "#FFFFFF",
  Java: "#B07219",
  "C++": "#F34B7D",
  "C#": "#178600",
  C: "#555555",
  PHP: "#4F5D95",
  Ruby: "#701516",
  Go: "#00ADD8",
  Rust: "#DEA584",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Shell: "#89E051",
  Solidity: "#AA6746",
};

const relativeTime = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 60 * 60 * 1000],
  ["month", 30 * 24 * 60 * 60 * 1000],
  ["week", 7 * 24 * 60 * 60 * 1000],
  ["day", 24 * 60 * 60 * 1000],
  ["hour", 60 * 60 * 1000],
  ["minute", 60 * 1000],
];

const formatUpdated = (updatedAt: string) => {
  const elapsed = new Date(updatedAt).getTime() - Date.now();

  for (const [unit, milliseconds] of UNITS) {
    if (Math.abs(elapsed) >= milliseconds) {
      return relativeTime.format(Math.round(elapsed / milliseconds), unit);
    }
  }

  return "just now";
};

const RepositoryList = () => {
  const { data, loading, error, reload } = useGitHubData();

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-[190px] animate-pulse rounded-2xl border border-black-4 bg-[linear-gradient(180deg,#171717_0%,#121212_100%)]"
          />
        ))}
      </div>
    );
  }

  if (error || !data) {
    return (
      <GitHubError
        message="Unable to load repositories."
        onRetry={reload}
      />
    );
  }

  const repositories = data.repositories.slice(0, 6);

  if (repositories.length === 0) {
    return (
      <p className="rounded-2xl border border-black-4 bg-[linear-gradient(160deg,#191919_0%,#121212_100%)] px-6 py-10 text-center text-sm text-gray-2">
        No public repositories yet.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repositories.map((repo) => (
        <a
          key={repo.id}
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black-4 bg-[linear-gradient(180deg,#171717_0%,#121212_100%)] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-red-1/50 hover:shadow-[0_24px_50px_-24px_rgba(255,87,87,0.5)]"
        >
          <span className="pointer-events-none absolute -right-14 -top-14 h-32 w-32 rounded-full bg-red-1/10 blur-3xl transition-all duration-500 group-hover:scale-150 group-hover:bg-red-1/25" />

          <div className="relative flex items-start justify-between gap-3">
            <h4 className="flex min-w-0 items-center gap-2 text-base font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-red-1">
              <span className="text-red-1/70">
                <FolderOpen className="h-4 w-4" />
              </span>
              <span className="truncate">{repo.name}</span>
            </h4>

            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-gray-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-1" />
          </div>

          <p className="relative mt-3 line-clamp-2 min-h-10 text-sm leading-6 text-gray-2">
            {repo.description || "No description provided."}
          </p>

          <div className="relative mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-[11px] text-gray-3">
            {repo.language && (
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor:
                      LANGUAGE_COLORS[repo.language] ?? "#FF5757",
                  }}
                />
                {repo.language}
              </span>
            )}

            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5" />
              {repo.stars}
            </span>

            <span className="inline-flex items-center gap-1">
              <GitFork className="h-3.5 w-3.5" />
              {repo.forks}
            </span>

            <span className="ml-auto whitespace-nowrap">
              {formatUpdated(repo.updated_at)}
            </span>
          </div>
        </a>
      ))}
    </div>
  );
};

export default RepositoryList;
