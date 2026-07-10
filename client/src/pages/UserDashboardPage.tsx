import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiTarget, FiTrendingUp, FiEdit3, FiPlay, FiEye } from "react-icons/fi";
import { fetchAttempts, fetchStats } from "../api/quiz";
import type { DashboardStats, QuizAttempt } from "../types";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Spinner } from "../components/ui/Spinner";
import { EmptyState } from "../components/ui/EmptyState";
import { AccuracyTrendChart } from "../components/quiz/AccuracyTrendChart";
import { formatSeconds } from "../utils/format";

export default function UserDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchStats(), fetchAttempts()])
      .then(([s, a]) => {
        setStats(s);
        setAttempts(a);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="h-8 w-8 text-violet-600" />
      </div>
    );
  }

  const trend = [...attempts]
    .slice(0, 10)
    .reverse()
    .map((a, i) => ({ label: `#${i + 1}`, accuracy: a.accuracy }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">Welcome back, {user?.name}</h1>
      <p className="mt-1 text-slate-500 dark:text-slate-400">Here&apos;s how your practice is going.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={<FiTarget />} label="Total Attempts" value={stats?.totalAttempts ?? 0} />
        <StatCard icon={<FiEdit3 />} label="Practice Sessions" value={stats?.practiceCount ?? 0} />
        <StatCard icon={<FiPlay />} label="Mock Tests" value={stats?.mockCount ?? 0} />
        <StatCard icon={<FiTrendingUp />} label="Avg. Accuracy" value={`${stats?.avgAccuracy ?? 0}%`} />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="p-6">
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100">Accuracy Trend</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Your last {trend.length} attempts</p>
          <div className="mt-4">
            {trend.length === 0 ? (
              <EmptyState title="No attempts yet" description="Take a quiz to see your accuracy trend here." />
            ) : (
              <AccuracyTrendChart data={trend} />
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100">Best Score</h2>
          <div className="mt-4 flex flex-col items-center justify-center py-6">
            <span className="font-display text-4xl font-extrabold text-violet-700 dark:text-violet-400">
              {stats?.bestScore ?? 0}%
            </span>
            <span className="mt-1 text-sm text-slate-500 dark:text-slate-400">Highest accuracy achieved</span>
          </div>
        </Card>
      </div>

      <Card className="mt-8 overflow-hidden">
        <div className="border-b border-slate-100 p-6 dark:border-slate-800">
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100">Recent Attempts</h2>
        </div>
        {attempts.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No attempts yet"
              description="Browse quiz groups and take your first practice session or mock test."
              action={
                <Link to="/groups" className="text-sm font-semibold text-violet-700 hover:underline dark:text-violet-400">
                  Browse quiz groups
                </Link>
              }
            />
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {attempts.map((attempt) => {
              const groupTitle = typeof attempt.group === "string" ? "Quiz" : attempt.group.title;
              return (
                <div key={attempt._id} className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-800 dark:text-slate-200">{groupTitle}</span>
                      <Badge tone={attempt.mode === "mock" ? "violet" : "emerald"}>{attempt.mode}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                      {new Date(attempt.createdAt).toLocaleString()} &middot; {formatSeconds(attempt.timeTaken)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {attempt.score}/{attempt.totalQuestions} &middot; {attempt.accuracy}%
                    </span>
                    <Link
                      to={`/results/${attempt._id}`}
                      className="flex items-center gap-1 text-sm font-medium text-violet-700 hover:underline dark:text-violet-400"
                    >
                      <FiEye /> View
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) {
  return (
    <Card className="p-5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-400">
        {icon}
      </div>
      <div className="font-display mt-3 text-xl font-bold text-slate-900 dark:text-slate-100">{value}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
    </Card>
  );
}
