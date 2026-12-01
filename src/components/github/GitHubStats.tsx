"use client";

import { FolderGit2, GitFork, Star, Users, type LucideIcon } from "lucide-react";
import GitHubError from "./GitHubError";
import { useGitHubData } from "./useGitHubData";

type StatItem = {
  label: string;
  value: number;
  icon: LucideIcon;
};

const GitHubStats = () => {
  const { data, loading, error, reload } = useGitHubData();

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-[150px] animate-pulse rounded-2xl border border-black-4 bg-[linear-gradient(160deg,#191919_0%,#121212_100%)]"
          />
        ))}
      </div>
    );
  }

  if (error || !data) {
    return (
      <GitHubError
        message="Unable to load GitHub stats."
        onRetry={reload}
      />
    );
  }

  const statItems: StatItem[] = [
    {
      label: "Public Repositories",
      value: data.stats.totalRepositories,
      icon: FolderGit2,
    },
    { label: "Total Stars", value: data.stats.totalStars, icon: Star },
    { label: "Total Forks", value: data.stats.totalForks, icon: GitFork },
    { label: "Followers", value: data.stats.followers, icon: Users },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {statItems.map((item, index) => {
        const Icon = item.icon;

        return (
          <article
            key={item.label}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-black-4 bg-[linear-gradient(160deg,#191919_0%,#121212_100%)] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-red-1/60 hover:shadow-[0_20px_45px_-20px_rgba(255,87,87,0.55)] sm:p-6"
          >
            <span className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-red-1/10 blur-3xl transition-all duration-500 group-hover:scale-150 group-hover:bg-red-1/25" />
            <span className="pointer-events-none absolute right-5 top-3 font-mono text-4xl font-bold leading-none text-white/5 transition-colors duration-500 group-hover:text-red-1/15">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-red-1/25 bg-red-1/10 text-red-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 group-hover:-rotate-6 group-hover:border-red-1/60 group-hover:bg-red-1/15">
              <Icon className="h-5 w-5" />
            </span>

            <p className="relative mt-6 text-3xl font-bold leading-none tracking-tight text-white sm:text-4xl">
              {item.value.toLocaleString("en-US")}
            </p>
            <p className="relative mt-2 text-[11px] font-medium uppercase tracking-[0.16em] text-gray-3 transition-colors duration-300 group-hover:text-gray-2">
              {item.label}
            </p>
          </article>
        );
      })}
    </div>
  );
};

export default GitHubStats;
