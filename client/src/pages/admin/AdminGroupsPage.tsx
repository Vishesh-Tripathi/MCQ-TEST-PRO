import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiPlus, FiUpload, FiList, FiEdit2, FiTrash2 } from "react-icons/fi";
import { fetchGroups, createGroup, updateGroup, deleteGroup, type GroupInput } from "../../api/groups";
import type { QuestionGroup } from "../../types";
import { GroupForm } from "../../components/admin/GroupForm";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Spinner } from "../../components/ui/Spinner";
import { EmptyState } from "../../components/ui/EmptyState";
import { difficultyTone } from "../../utils/format";
import { getErrorMessage } from "../../utils/getErrorMessage";

export default function AdminGroupsPage() {
  const [groups, setGroups] = useState<QuestionGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  function loadGroups() {
    setLoading(true);
    return fetchGroups()
      .then(setGroups)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadGroups();
  }, []);

  async function handleCreate(data: GroupInput) {
    setError("");
    try {
      await createGroup(data);
      setShowCreate(false);
      await loadGroups();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to create question group."));
    }
  }

  async function handleUpdate(id: string, data: GroupInput) {
    setError("");
    try {
      await updateGroup(id, data);
      setEditingId(null);
      await loadGroups();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to update question group."));
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this question group and all its questions? This cannot be undone.")) return;
    setError("");
    try {
      await deleteGroup(id);
      await loadGroups();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to delete question group."));
    }
  }

  return (
    <div className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">Question Groups</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Create groups, then upload Excel question banks into them.
          </p>
        </div>
        <Button icon={<FiPlus />} onClick={() => setShowCreate((v) => !v)}>
          {showCreate ? "Close" : "New Group"}
        </Button>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-600 dark:bg-rose-950 dark:text-rose-300">
          {error}
        </p>
      )}

      {showCreate && (
        <Card className="mt-6 p-6">
          <h2 className="font-display mb-4 font-semibold text-slate-900 dark:text-slate-100">Create Question Group</h2>
          <GroupForm onSubmit={handleCreate} onCancel={() => setShowCreate(false)} submitLabel="Create Group" />
        </Card>
      )}

      <div className="mt-8">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner className="h-8 w-8 text-violet-600" />
          </div>
        ) : groups.length === 0 ? (
          <EmptyState title="No question groups yet" description="Create your first group to start uploading questions." />
        ) : (
          <div className="grid gap-4">
            {groups.map((group) =>
              editingId === group._id ? (
                <Card key={group._id} className="p-6">
                  <h2 className="font-display mb-4 font-semibold text-slate-900 dark:text-slate-100">Edit Group</h2>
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
                      <Badge tone="slate">{group.category}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{group.totalQuestions} questions</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link to={`/admin/groups/${group._id}/upload`}>
                      <Button variant="outline" size="sm" icon={<FiUpload />}>
                        Upload Excel
                      </Button>
                    </Link>
                    <Link to={`/admin/groups/${group._id}/questions`}>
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
