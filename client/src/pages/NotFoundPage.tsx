import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 text-center">
      <span className="font-display bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-7xl font-extrabold text-transparent">
        404
      </span>
      <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">Page not found</h1>
      <p className="max-w-sm text-slate-500 dark:text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link to="/">
        <Button>Back to Home</Button>
      </Link>
    </div>
  );
}
