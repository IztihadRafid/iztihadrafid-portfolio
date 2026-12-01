import { NextResponse } from "next/server";

const GITHUB_USERNAME = "IztihadRafid";

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
      return NextResponse.json(
        { error: "GitHub token is not configured." },
        { status: 500 },
      );
    }

    const headers = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
    };

    // Fetch GitHub profile
    const profileResponse = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}`,
      { headers, cache: "no-store" },
    );

    if (!profileResponse.ok) {
      throw new Error("Failed to fetch GitHub profile.");
    }

    const profile = await profileResponse.json();

    // Fetch all public repositories, including paginated results
    const repositories = [];
    let nextUrl: string | null =
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;

    while (nextUrl) {
      const response: Response = await fetch(nextUrl, {
        headers,
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch GitHub repositories.");
      }

      const page = await response.json();
      repositories.push(...page);

      const linkHeader = response.headers.get("Link");
      const nextLink = linkHeader
        ?.split(",")
        .find((link) => link.includes('rel="next"'));

      nextUrl = nextLink ? (nextLink.match(/<([^>]+)>/)?.[1] ?? null) : null;
    }

    const totalStars = repositories.reduce(
      (total, repo) => total + repo.stargazers_count,
      0,
    );

    const totalForks = repositories.reduce(
      (total, repo) => total + repo.forks_count,
      0,
    );

    const publicRepositories = repositories.map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      updated_at: repo.updated_at,
      topics: repo.topics,
    }));

    return NextResponse.json({
      profile: {
        username: profile.login,
        name: profile.name,
        avatar: profile.avatar_url,
        bio: profile.bio,
        followers: profile.followers,
        following: profile.following,
        publicRepos: profile.public_repos,
        profileUrl: profile.html_url,
      },
      stats: {
        totalRepositories: profile.public_repos,
        totalStars,
        totalForks,
        followers: profile.followers,
        following: profile.following,
      },
      repositories: publicRepositories,
    });
  } catch (error) {
    console.error("GitHub API error:", error);

    return NextResponse.json(
      { error: "Unable to fetch GitHub information." },
      { status: 500 },
    );
  }
}
