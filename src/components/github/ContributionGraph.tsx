"use client";

import { useEffect, useMemo, useState } from "react";
import GitHubError from "./GitHubError";

type ContributionDay = {
  date: string;
  contributionCount: number;
};

type ContributionWeek = {
  contributionDays: ContributionDay[];
};

type ContributionData = {
  totalContributions: number;
  weeks: ContributionWeek[];
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Contribution levels reuse the portfolio's red accent instead of GitHub green.
const LEVELS = [
  "bg-white/[0.06]",
  "bg-red-1/25",
  "bg-red-1/45",
  "bg-red-1/70",
  "bg-red-1",
];

const getLevel = (count: number, maxCount: number) => {
  if (count === 0) return 0;
  if (maxCount <= 0) return 1;

  const ratio = count / maxCount;

  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
};

const formatDay = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

const getMonthLabel = (week: ContributionWeek) => {
  const firstDay = week.contributionDays[0];

  if (!firstDay) return "";

  const date = new Date(`${firstDay.date}T00:00:00Z`);

  return date.getUTCDate() <= 7 ? MONTHS[date.getUTCMonth()] : "";
};

const ContributionGraph = () => {
  const [data, setData] = useState<ContributionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchContributions = async () => {
      try {
        const response = await fetch("/api/github/contributions");

        if (!response.ok) {
          throw new Error("Failed to fetch contributions");
        }

        const result: ContributionData = await response.json();

        if (active) setData(result);
      } catch (error) {
        console.error("Contribution graph error:", error);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchContributions();

    return () => {
      active = false;
    };
  }, [attempt]);

  const summary = useMemo(() => {
    if (!data) {
      return { maxCount: 0, activeDays: 0, currentStreak: 0, longestStreak: 0 };
    }

    const days = data.weeks.flatMap((week) => week.contributionDays);

    let maxCount = 0;
    let activeDays = 0;
    let currentRun = 0;
    let longestStreak = 0;

    for (const day of days) {
      maxCount = Math.max(maxCount, day.contributionCount);

      if (day.contributionCount > 0) {
        activeDays += 1;
        currentRun += 1;
        longestStreak = Math.max(longestStreak, currentRun);
      } else {
        currentRun = 0;
      }
    }

    // Today usually has no contributions yet; the streak should still reflect
    // the run that ended yesterday.
    let index = days.length - 1;

    if (days[index]?.contributionCount === 0) {
      index -= 1;
    }

    let currentStreak = 0;

    for (; index >= 0 && days[index].contributionCount > 0; index -= 1) {
      currentStreak += 1;
    }

    return { maxCount, activeDays, currentStreak, longestStreak };
  }, [data]);

  if (loading) {
    return (
      <div className="h-[260px] animate-pulse rounded-2xl border border-black-4 bg-[linear-gradient(160deg,#191919_0%,#121212_100%)]" />
    );
  }

  if (error || !data) {
    return (
      <GitHubError
        message="Unable to load GitHub contributions."
        onRetry={() => {
          setError(false);
          setLoading(true);
          setAttempt((value) => value + 1);
        }}
      />
    );
  }

  return (
    <section className="rounded-2xl border border-black-4 bg-[linear-gradient(160deg,#191919_0%,#121212_100%)] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-red-1">
            Contribution Activity
          </p>
          <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
            Contribution Graph
          </h3>
        </div>

        <div className="text-left sm:text-right">
          <p className="text-2xl font-bold leading-none text-white sm:text-3xl">
            {data.totalContributions.toLocaleString("en-US")}
          </p>
          <p className="mt-2 text-xs text-gray-3">
            contributions in the last year
          </p>
        </div>
      </div>

      <div className="mt-7 overflow-x-auto pb-2">
        <div className="flex min-w-max gap-[3px]">
          {data.weeks.map((week, weekIndex) => (
            <div
              key={week.contributionDays[0]?.date ?? weekIndex}
              className="flex w-[13px] flex-col gap-[3px]"
            >
              <span className="mb-1 h-4 whitespace-nowrap text-[9px] font-medium uppercase tracking-wider text-gray-3">
                {getMonthLabel(week)}
              </span>

              {week.contributionDays.map((day) => (
                <div
                  key={day.date}
                  title={`${day.contributionCount} contribution${
                    day.contributionCount === 1 ? "" : "s"
                  } on ${formatDay(day.date)}`}
                  className={`h-[13px] w-[13px] rounded-[3px] transition-colors duration-150 hover:ring-1 hover:ring-white/40 ${
                    LEVELS[getLevel(day.contributionCount, summary.maxCount)]
                  }`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-5">
        <div className="flex items-center gap-1.5 text-[11px] text-gray-3">
          <span>Less</span>
          {LEVELS.map((level) => (
            <span
              key={level}
              className={`h-[11px] w-[11px] rounded-[2px] ${level}`}
            />
          ))}
          <span>More</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-gray-3">
          <span>
            <span className="font-semibold text-gray-1">
              {summary.currentStreak}
            </span>{" "}
            day streak
          </span>
          <span>
            <span className="font-semibold text-gray-1">
              {summary.longestStreak}
            </span>{" "}
            day best
          </span>
          <span>
            <span className="font-semibold text-gray-1">
              {summary.activeDays}
            </span>{" "}
            active days
          </span>
        </div>
      </div>
    </section>
  );
};

export default ContributionGraph;
