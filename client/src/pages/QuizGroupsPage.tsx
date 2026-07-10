import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { fetchGroups } from "../api/groups";
import type { Difficulty, QuestionGroup } from "../types";
import { GroupCard } from "../components/quiz/GroupCard";
import { EmptyState } from "../components/ui/EmptyState";
import { Spinner } from "../components/ui/Spinner";
import { cn } from "../utils/cn";

const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];

export default function QuizGroupsPage() {
  const [groups, setGroups] = useState<QuestionGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "">("");

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      fetchGroups({ search: search || undefined, difficulty: difficulty || undefined })
        .then(setGroups)
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timeout);
  }, [search, difficulty]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100">Browse Quiz Groups</h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">Find a topic and start practicing or take a mock test.</p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search quiz groups..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setDifficulty("")}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold",
              difficulty === ""
                ? "bg-violet-600 text-white"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            )}
          >
            All
          </button>
          {DIFFICULTIES.map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold",
                difficulty === d
                  ? "bg-violet-600 text-white"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner className="h-8 w-8 text-violet-600" />
          </div>
        ) : groups.length === 0 ? (
          <EmptyState title="No quiz groups found" description="Try a different search term or filter." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => (
              <GroupCard key={group._id} group={group} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
