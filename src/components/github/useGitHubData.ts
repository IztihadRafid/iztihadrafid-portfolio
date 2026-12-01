"use client";

import { useCallback, useEffect, useState } from "react";

export type GitHubRepository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stars: number;
  forks: number;
  updated_at: string;
  topics?: string[];
};

export type GitHubProfile = {
  username: string;
  name: string | null;
  avatar: string;
  bio: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  profileUrl: string;
};

export type GitHubStatsData = {
  totalRepositories: number;
  totalStars: number;
  totalForks: number;
  followers: number;
  following: number;
};

export type GitHubResponse = {
  profile: GitHubProfile;
  stats: GitHubStatsData;
  repositories: GitHubRepository[];
};

// The stats and repository blocks render on the same page and read the same
// payload, so keep one shared request instead of hitting /api/github twice.
let request: Promise<GitHubResponse> | null = null;

const loadGitHubData = () => {
  if (!request) {
    request = fetch("/api/github")
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch GitHub data");
        }

        return (await response.json()) as GitHubResponse;
      })
      .catch((error: unknown) => {
        // Let the next mount (or a retry) start a fresh request.
        request = null;
        throw error;
      });
  }

  return request;
};

export const useGitHubData = () => {
  const [data, setData] = useState<GitHubResponse | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    loadGitHubData()
      .then((result) => {
        if (active) setData(result);
      })
      .catch((error: unknown) => {
        console.error("GitHub data error:", error);
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  const reload = useCallback(() => {
    request = null;
    setData(null);
    setError(false);
    setAttempt((value) => value + 1);
  }, []);

  return {
    data,
    loading: !data && !error,
    error,
    reload,
  };
};
