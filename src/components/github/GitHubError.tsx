import { RefreshCw } from "lucide-react";
import { FaGithub } from "react-icons/fa";

type GitHubErrorProps = {
  message: string;
  onRetry?: () => void;
};

const GitHubError = ({ message, onRetry }: GitHubErrorProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-black-4 bg-[linear-gradient(160deg,#191919_0%,#121212_100%)] px-6 py-10 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-1/25 bg-red-1/10 text-red-1">
        <FaGithub className="h-5 w-5" />
      </span>

      <p className="text-sm text-gray-2">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-1 inline-flex h-9 items-center gap-2 rounded-lg border border-black-4 bg-white/5 px-4 text-xs font-medium text-gray-1 transition-colors duration-300 hover:border-red-1/60 hover:bg-red-1/10 hover:text-red-1"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Try again
        </button>
      )}
    </div>
  );
};

export default GitHubError;
