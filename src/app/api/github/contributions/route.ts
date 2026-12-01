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

    const query = `
      query ($username: String!) {
        user(login: $username) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  color
                }
              }
            }
          }
        }
      }
    `;

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          username: GITHUB_USERNAME,
        },
      }),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || result.errors) {
      console.error("GitHub GraphQL error:", result.errors);

      return NextResponse.json(
        { error: "Failed to fetch GitHub contributions." },
        { status: 500 },
      );
    }

    const calendar =
      result.data.user.contributionsCollection.contributionCalendar;

    return NextResponse.json({
      totalContributions: calendar.totalContributions,
      weeks: calendar.weeks,
    });
  } catch (error) {
    console.error("GitHub contributions error:", error);

    return NextResponse.json(
      { error: "Unable to fetch GitHub contributions." },
      { status: 500 },
    );
  }
}
