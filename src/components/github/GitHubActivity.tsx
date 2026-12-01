import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import SplitText from "../SplitText";
import ContributionGraph from "./ContributionGraph";
import GitHubStats from "./GitHubStats";
import RepositoryList from "./RepositoryList";

const PROFILE_URL = "https://github.com/IztihadRafid";

const GitHubActivity = () => {
  return (
    <section
      id="github"
      className="mx-auto mt-10 max-w-8xl bg-black-1/40 backdrop-blur-md md:mt-14 lg:mt-16"
    >
      <div className="flex flex-col items-center pt-10 md:mb-10 lg:mb-12">
        <h1 className="text-4xl md:text-4xl lg:text-6xl">
          <SplitText
            text="GitHub"
            className="text font-semibold text-gray-1"
            delay={50}
            duration={1.0}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-120px"
            textAlign="center"
          />
          <SplitText
            text="Activity"
            className="text font-semibold text-red-1 md:ml-2 lg:ml-4"
            delay={50}
            duration={1.0}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-120px"
            textAlign="center"
          />
        </h1>

        <div className="mt-1 h-1 w-44 rounded-full bg-red-1 md:mt-2 lg:mt-3 lg:w-64" />

        <p className="my-6 max-w-2xl px-4 text-center text-lg text-gray-2">
          A live look at what I&apos;m building, shipping and maintaining in the
          open source world.
        </p>
      </div>

      <div className="mx-auto w-[90%] max-w-8xl pb-16 md:pb-20">
        <GitHubStats />

        <div className="mt-4 lg:mt-6">
          <ContributionGraph />
        </div>

        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-red-1">
                Open Source
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white">
                Recent Repositories
              </h3>
            </div>

            <a
              href={`${PROFILE_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-10 items-center gap-2 rounded-lg border border-black-4 bg-white/3 px-4 text-sm font-medium text-gray-1 transition-all duration-300 hover:border-red-1/60 hover:bg-red-1/10 hover:text-red-1"
            >
              View all
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <RepositoryList />
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-black-4 bg-[linear-gradient(160deg,#191919_0%,#121212_100%)] px-6 py-5 sm:flex-row">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-1/25 bg-red-1/10 text-red-1 sm:flex">
              <FaGithub className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">
                More projects live on GitHub
              </p>
              <p className="mt-1 text-xs text-gray-3">
                Open source experiments, utilities and contributions.
              </p>
            </div>
          </div>

          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-10 items-center gap-2 rounded-lg bg-red-1 px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#e64d4d]"
          >
            Follow on GitHub
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default GitHubActivity;
