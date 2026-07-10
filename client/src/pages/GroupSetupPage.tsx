import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { FiPlay, FiEdit3, FiHelpCircle } from "react-icons/fi";
import { fetchGroup } from "../api/groups";
import type { QuestionSelection } from "../api/questions";
import type { QuestionGroup, QuizMode } from "../types";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Spinner } from "../components/ui/Spinner";
import { difficultyTone } from "../utils/format";
import { cn } from "../utils/cn";

const TIME_OPTIONS = [5, 10, 15, 30, 45, 60];
const MAX_RANGE_SPAN = 100;

export default function GroupSetupPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [group, setGroup] = useState<QuestionGroup | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<QuizMode>(searchParams.get("mode") === "mock" ? "mock" : "practice");
  const [selectionMode, setSelectionMode] = useState<"random" | "range">("random");
  const [count, setCount] = useState(10);
  const [rangeStart, setRangeStart] = useState(1);
  const [rangeEnd, setRangeEnd] = useState(50);
  const [timeLimit, setTimeLimit] = useState(15);

  useEffect(() => {
    if (!id) return;
    fetchGroup(id)
      .then((g) => {
        setGroup(g);
        setCount(Math.min(10, g.totalQuestions || 10));
        setRangeEnd(Math.min(50, g.totalQuestions || 1));
      })
      .finally(() => setLoading(false));
  }, [id]);

  const maxCount = useMemo(() => Math.max(1, Math.min(group?.totalQuestions || 1, 50)), [group]);
  const totalQuestions = group?.totalQuestions || 1;
  const rangeCount = Math.max(0, rangeEnd - rangeStart + 1);

  function updateRangeStart(value: number) {
    const clamped = Math.min(Math.max(1, value), totalQuestions);
    setRangeStart(clamped);
    if (rangeEnd < clamped) setRangeEnd(clamped);
    if (rangeEnd - clamped + 1 > MAX_RANGE_SPAN) setRangeEnd(clamped + MAX_RANGE_SPAN - 1);
  }

  function updateRangeEnd(value: number) {
    const clamped = Math.min(Math.max(rangeStart, value), Math.min(totalQuestions, rangeStart + MAX_RANGE_SPAN - 1));
    setRangeEnd(clamped);
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner className="h-8 w-8 text-violet-600" />
      </div>
    );
  }

  if (!group) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-slate-500 dark:text-slate-400">
        Quiz group not found.
      </div>
    );
  }

  function handleStart() {
    const path = mode === "practice" ? `/quiz/practice/${id}` : `/quiz/mock/${id}`;
    const selection: QuestionSelection =
      selectionMode === "range" ? { mode: "range", start: rangeStart, end: rangeEnd } : { mode: "random", count };
    navigate(path, { state: { selection, timeLimitMinutes: mode === "mock" ? timeLimit : null } });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Card className="p-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={difficultyTone(group.difficulty)}>{group.difficulty}</Badge>
          <Badge tone="slate">{group.category}</Badge>
        </div>
        <h1 className="font-display mt-3 text-2xl font-bold text-slate-900 dark:text-slate-100">{group.title}</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">{group.description}</p>
        <div className="mt-3 flex items-center gap-1 text-sm text-slate-400 dark:text-slate-500">
          <FiHelpCircle /> {group.totalQuestions} questions available
        </div>

        {group.totalQuestions === 0 ? (
          <p className="mt-8 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-700 dark:bg-amber-950 dark:text-amber-300">
            This quiz group has no questions yet. Please check back later.
          </p>
        ) : (
          <>
            <div className="mt-8">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Mode</label>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setMode("practice")}
                  className={cn(
                    "flex flex-col items-start gap-1 rounded-xl border-2 p-4 text-left transition-colors",
                    mode === "practice"
                      ? "border-violet-500 bg-violet-50 dark:bg-violet-950"
                      : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
                  )}
                >
                  <FiEdit3 className="text-violet-600 dark:text-violet-400" />
                  <span className="font-semibold text-slate-800 dark:text-slate-100">Practice Mode</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Instant feedback after each question</span>
                </button>
                <button
                  onClick={() => setMode("mock")}
                  className={cn(
                    "flex flex-col items-start gap-1 rounded-xl border-2 p-4 text-left transition-colors",
                    mode === "mock"
                      ? "border-violet-500 bg-violet-50 dark:bg-violet-950"
                      : "border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600"
                  )}
                >
                  <FiPlay className="text-violet-600 dark:text-violet-400" />
                  <span className="font-semibold text-slate-800 dark:text-slate-100">Mock Test</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">Timed, real exam conditions</span>
                </button>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Questions</label>
                <div className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs font-semibold dark:bg-slate-800">
                  <button
                    onClick={() => setSelectionMode("random")}
                    className={cn(
                      "rounded-md px-3 py-1 transition-colors",
                      selectionMode === "random"
                        ? "bg-white text-violet-700 shadow-sm dark:bg-slate-700 dark:text-violet-300"
                        : "text-slate-500 dark:text-slate-400"
                    )}
                  >
                    Random
                  </button>
                  <button
                    onClick={() => setSelectionMode("range")}
                    className={cn(
                      "rounded-md px-3 py-1 transition-colors",
                      selectionMode === "range"
                        ? "bg-white text-violet-700 shadow-sm dark:bg-slate-700 dark:text-violet-300"
                        : "text-slate-500 dark:text-slate-400"
                    )}
                  >
                    Choose Range
                  </button>
                </div>
              </div>

              {selectionMode === "random" ? (
                <>
                  <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                    Pulls a random sample each time — quick, but may repeat questions you've already seen.
                  </p>
                  <label className="mt-3 block text-sm text-slate-600 dark:text-slate-300">
                    Number of questions: <span className="font-semibold text-violet-700 dark:text-violet-400">{count}</span>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={maxCount}
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                    className="mt-2 w-full accent-violet-600"
                  />
                </>
              ) : (
                <>
                  <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                    Pick a slice of the {group.totalQuestions}-question bank (e.g. 51-100) so repeat sessions cover new
                    ground instead of overlapping.
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-slate-500 dark:text-slate-400">From question #</label>
                      <input
                        type="number"
                        min={1}
                        max={totalQuestions}
                        value={rangeStart}
                        onChange={(e) => updateRangeStart(Number(e.target.value))}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-slate-500 dark:text-slate-400">To question #</label>
                      <input
                        type="number"
                        min={rangeStart}
                        max={Math.min(totalQuestions, rangeStart + MAX_RANGE_SPAN - 1)}
                        value={rangeEnd}
                        onChange={(e) => updateRangeEnd(Number(e.target.value))}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {rangeCount} question{rangeCount === 1 ? "" : "s"} selected (max {MAX_RANGE_SPAN} at a time)
                  </p>
                </>
              )}
            </div>

            {mode === "mock" && (
              <div className="mt-6">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Time limit</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TIME_OPTIONS.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTimeLimit(t)}
                      className={cn(
                        "rounded-full px-4 py-2 text-xs font-semibold",
                        timeLimit === t
                          ? "bg-violet-600 text-white"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      )}
                    >
                      {t} min
                    </button>
                  ))}
                </div>
              </div>
            )}

            <Button size="lg" className="mt-8 w-full" icon={mode === "practice" ? <FiEdit3 /> : <FiPlay />} onClick={handleStart}>
              Start {mode === "practice" ? "Practicing" : "Mock Test"}
            </Button>
          </>
        )}
      </Card>
    </div>
  );
}
