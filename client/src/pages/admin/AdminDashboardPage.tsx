import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiFolder, FiHelpCircle, FiActivity, FiTarget, FiPlus } from "react-icons/fi";
import { fetchGroups } from "../../api/groups";
import { fetchAdminSummary, type AdminSummary } from "../../api/quiz";
import type { QuestionGroup } from "../../types";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Spinner } from "../../components/ui/Spinner";
import { Badge } from "../../components/ui/Badge";
import { difficultyTone } from "../../utils/format";

export default function AdminDashboardPage() {
  const [groups, setGroups] = useState<QuestionGroup[]>([]);
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchGroups(), fetchAdminSummary()])
      .then(([g, s]) => {
        setGroups(g);
        setSummary(s);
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

  const totalQuestions = groups.reduce((sum, g) => sum + g.totalQuestions, 0);

  return (
    <div className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">Admin Dashboard</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">Manage quiz groups and monitor platform activity.</p>
        </div>
        <Link to="/admin/groups">
          <Button icon={<FiPlus />}>New Question Group</Button>
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat icon={<FiFolder />} label="Question Groups" value={groups.length} />
        <Stat icon={<FiHelpCircle />} label="Total Questions" value={totalQuestions} />
        <Stat icon={<FiActivity />} label="Total Attempts" value={summary?.totalAttempts ?? 0} />
        <Stat icon={<FiTarget />} label="Avg. Accuracy" value={`${summary?.avgAccuracy ?? 0}%`} />
      </div>

      <Card className="mt-8 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 p-6 dark:border-slate-800">
          <h2 className="font-display font-semibold text-slate-900 dark:text-slate-100">Recent Question Groups</h2>
          <Link to="/admin/groups" className="text-sm font-semibold text-violet-700 hover:underline dark:text-violet-400">
            Manage all
          </Link>
        </div>
        {groups.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
            No question groups yet. Create your first one to get started.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {groups.slice(0, 6).map((group) => (
              <div key={group._id} className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-800 dark:text-slate-200">{group.title}</span>
                    <Badge tone={difficultyTone(group.difficulty)}>{group.difficulty}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                    {group.category} &middot; {group.totalQuestions} questions
                  </p>
                </div>
                <Link to="/admin/groups" className="text-sm font-medium text-violet-700 hover:underline dark:text-violet-400">
                  Manage
                </Link>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) {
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
