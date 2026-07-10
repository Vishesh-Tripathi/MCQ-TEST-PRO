import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { FiEye, FiRefreshCw, FiHome, FiClock } from "react-icons/fi";
import { fetchAttempt } from "../api/quiz";
import type { QuizAttempt } from "../types";
import { ResultChart } from "../components/quiz/ResultChart";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Spinner } from "../components/ui/Spinner";
import { formatSeconds } from "../utils/format";

export default function ResultPage() {
  const { id } = useParams<{ id: string }>();
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchAttempt(id)
      .then(({ attempt }) => setAttempt(attempt))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="h-8 w-8 text-violet-600" />
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-500 dark:text-slate-400">
        Attempt not found.
      </div>
    );
  }

  const groupTitle = typeof attempt.group === "string" ? "Quiz" : attempt.group.title;
  const groupId = typeof attempt.group === "string" ? attempt.group : attempt.group._id;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Card className="p-8 text-center">
        <Badge tone={attempt.mode === "mock" ? "violet" : "emerald"} className="mx-auto w-fit">
          {attempt.mode === "mock" ? "Mock Test" : "Practice"} Result
        </Badge>
        <h1 className="font-display mt-3 text-2xl font-bold text-slate-900 dark:text-slate-100">{groupTitle}</h1>

        <div className="mt-8">
          <ResultChart
            correctCount={attempt.correctCount}
            wrongCount={attempt.wrongCount}
            unattemptedCount={attempt.unattemptedCount}
            accuracy={attempt.accuracy}
          />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Stat label="Score" value={`${attempt.score}/${attempt.totalQuestions}`} />
          <Stat label="Correct" value={attempt.correctCount} />
          <Stat label="Wrong" value={attempt.wrongCount} />
          <Stat
            label="Time Taken"
            value={
              <span className="flex items-center justify-center gap-1">
                <FiClock size={14} /> {formatSeconds(attempt.timeTaken)}
              </span>
            }
          />
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to={`/results/${attempt._id}/review`}>
            <Button variant="outline" icon={<FiEye />} className="w-full sm:w-auto">
              Review Answers
            </Button>
          </Link>
          <Link to={`/groups/${groupId}`}>
            <Button variant="secondary" icon={<FiRefreshCw />} className="w-full sm:w-auto">
              Retry Test
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button icon={<FiHome />} className="w-full sm:w-auto">
              Dashboard
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-xl bg-slate-50 py-4 dark:bg-slate-800/60">
      <div className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">{value}</div>
      <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  );
}
