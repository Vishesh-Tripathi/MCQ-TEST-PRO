import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  FiUploadCloud,
  FiLock,
  FiZap,
  FiEdit2,
  FiTrash2,
  FiUpload,
  FiList,
  FiPlus,
  FiSend,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { fetchMyGroups, createGroup, updateGroup, deleteGroup, type GroupInput } from "../api/groups";
import { requestPremiumAccess } from "../api/premium";
import type { QuestionGroup } from "../types";
import { GroupForm } from "../components/admin/GroupForm";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Spinner } from "../components/ui/Spinner";
import { EmptyState } from "../components/ui/EmptyState";
import { difficultyTone } from "../utils/format";
import { getErrorMessage } from "../utils/getErrorMessage";

const PITCH_POINTS = [
  "Upload your own Excel question bank — the same PDF or sheet you already study from",
  "Practice it like a real exam with timed mock tests and instant feedback",
  "Your banks stay private — only you can see and practice them",
  "Create unlimited question groups, organized however you like",
];

export default function MyQuestionBanksPage() {
  const { user } = useAuth();

  if (!user) return <LoggedOutPitch />;
  if (!user.isPremium) return <RequestAccessPitch />;
  return <MyGroupsManager />;
}

function PitchShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
          <FiZap /> Premium
        </span>
        <h1 className="font-display mt-4 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-4xl">
          Have your own question PDF? <br className="hidden sm:block" />
          Practice it like the real exam.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-500 dark:text-slate-400">
          Don&apos;t worry &mdash; upload your own questions and we&apos;ll turn them into a private practice bank
          with timed mock tests, instant feedback, and full performance tracking, just like every other quiz on
          Braintico.
        </p>
      </div>

      <Card className="mt-10 p-6 sm:p-8">
        <ul className="grid gap-3 sm:grid-cols-2">
          {PITCH_POINTS.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
              <FiUploadCloud className="mt-0.5 shrink-0 text-violet-600 dark:text-violet-400" />
              {point}
            </li>
          ))}
        </ul>
        {children}
      </Card>
    </div>
  );
}

function LoggedOutPitch() {
  return (
    <PitchShell>
      <div className="mt-8 flex flex-col justify-center gap-3 border-t border-slate-100 pt-6 dark:border-slate-800 sm:flex-row">
        <Link to="/register">
          <Button className="w-full sm:w-auto">Create a free account</Button>
        </Link>
        <Link to="/login">
          <Button variant="secondary" className="w-full sm:w-auto">
            I already have an account
          </Button>
        </Link>
      </div>
    </PitchShell>
  );
}

function RequestAccessPitch() {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      await requestPremiumAccess(message);
      setSent(true);
    } catch (err) {
      setError(getErrorMessage(err, "Could not send your request. Please try again."));
    } finally {
      setSending(false);
    }
  }

  return (
    <PitchShell>
      <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
        {sent ? (
          <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <FiLock className="mr-1 inline" /> Request sent! We&apos;ll email you once premium access is approved.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Tell us what you'd like to upload (optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              placeholder="e.g. UPSC Prelims previous-year questions, ~500 MCQs"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            {error && <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>}
            <Button type="submit" icon={<FiSend />} loading={sending} className="w-full sm:w-auto">
              Request Premium Access
            </Button>
          </form>
        )}
      </div>
    </PitchShell>
  );
}

function MyGroupsManager() {
  const [groups, setGroups] = useState<QuestionGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  function load() {
    setLoading(true);
    return fetchMyGroups()
      .then(setGroups)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(data: GroupInput) {
    setError("");
    try {
      await createGroup(data);
      setShowCreate(false);
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to create question bank."));
    }
  }

  async function handleUpdate(id: string, data: GroupInput) {
    setError("");
    try {
      await updateGroup(id, data);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to update question bank."));
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this question bank and all its questions? This cannot be undone.")) return;
    setError("");
    try {
      await deleteGroup(id);
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to delete question bank."));
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">My Question Banks</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Private to you &mdash; upload your own Excel sheets and practice them.
          </p>
        </div>
        <Button icon={<FiPlus />} onClick={() => setShowCreate((v) => !v)}>
          {showCreate ? "Close" : "New Question Bank"}
        </Button>
      </div>

      {error && <p className="mt-4 rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-600 dark:bg-rose-950 dark:text-rose-300">{error}</p>}

      {showCreate && (
        <Card className="mt-6 p-6">
          <h2 className="font-display mb-4 font-semibold text-slate-900 dark:text-slate-100">Create Question Bank</h2>
          <GroupForm onSubmit={handleCreate} onCancel={() => setShowCreate(false)} submitLabel="Create Bank" />
        </Card>
      )}

      <div className="mt-8">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner className="h-8 w-8 text-violet-600" />
          </div>
        ) : groups.length === 0 ? (
          <EmptyState
            title="No question banks yet"
            description="Create your first private bank and upload your own Excel sheet to start practicing."
          />
        ) : (
          <div className="grid gap-4">
            {groups.map((group) =>
              editingId === group._id ? (
                <Card key={group._id} className="p-6">
                  <h2 className="font-display mb-4 font-semibold text-slate-900 dark:text-slate-100">Edit Bank</h2>
                  <GroupForm
                    initial={group}
                    submitLabel="Save Changes"
                    onSubmit={(data) => handleUpdate(group._id, data)}
                    onCancel={() => setEditingId(null)}
                  />
                </Card>
              ) : (
                <Card key={group._id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-semibold text-slate-900 dark:text-slate-100">{group.title}</span>
                      <Badge tone={difficultyTone(group.difficulty)}>{group.difficulty}</Badge>
                      <Badge tone="violet">
                        <FiLock className="mr-1 inline" size={10} /> Private
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{group.totalQuestions} questions</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link to={`/premium/groups/${group._id}/upload`}>
                      <Button variant="outline" size="sm" icon={<FiUpload />}>
                        Upload Excel
                      </Button>
                    </Link>
                    <Link to={`/premium/groups/${group._id}/questions`}>
                      <Button variant="secondary" size="sm" icon={<FiList />}>
                        Manage Questions
                      </Button>
                    </Link>
                    <Button variant="ghost" size="sm" icon={<FiEdit2 />} onClick={() => setEditingId(group._id)}>
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" icon={<FiTrash2 />} onClick={() => handleDelete(group._id)}>
                      Delete
                    </Button>
                  </div>
                </Card>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
