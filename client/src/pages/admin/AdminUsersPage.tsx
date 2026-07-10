import { useEffect, useState } from "react";
import { FiSearch, FiStar } from "react-icons/fi";
import { searchUsers, setUserPremium } from "../../api/admin";
import type { User } from "../../types";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Spinner } from "../../components/ui/Spinner";
import { EmptyState } from "../../components/ui/EmptyState";
import { getErrorMessage } from "../../utils/getErrorMessage";

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      searchUsers(search)
        .then(setUsers)
        .catch((err) => setError(getErrorMessage(err, "Failed to load users.")))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timeout);
  }, [search]);

  async function togglePremium(user: User) {
    setUpdatingId(user.id);
    setError("");
    try {
      const updated = await setUserPremium(user.id, !user.isPremium);
      setUsers((list) => list.map((u) => (u.id === updated.id ? updated : u)));
    } catch (err) {
      setError(getErrorMessage(err, "Failed to update premium status."));
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="p-6 sm:p-8">
      <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">Users</h1>
      <p className="mt-1 text-slate-500 dark:text-slate-400">Search for a user and grant or revoke premium access.</p>

      <div className="relative mt-6 max-w-md">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-600 dark:bg-rose-950 dark:text-rose-300">
          {error}
        </p>
      )}

      <div className="mt-6">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner className="h-8 w-8 text-violet-600" />
          </div>
        ) : users.length === 0 ? (
          <EmptyState title="No users found" description="Try a different search term." />
        ) : (
          <Card className="divide-y divide-slate-100 overflow-hidden dark:divide-slate-800">
            {users.map((user) => (
              <div key={user.id} className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-800 dark:text-slate-200">{user.name}</span>
                    <Badge tone={user.role === "admin" ? "violet" : "slate"}>{user.role}</Badge>
                    {user.isPremium && (
                      <Badge tone="amber">
                        <FiStar className="mr-1 inline" size={10} /> Premium
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{user.email}</p>
                </div>
                {user.role !== "admin" && (
                  <Button
                    variant={user.isPremium ? "secondary" : "primary"}
                    size="sm"
                    loading={updatingId === user.id}
                    onClick={() => togglePremium(user)}
                  >
                    {user.isPremium ? "Revoke Premium" : "Grant Premium"}
                  </Button>
                )}
              </div>
            ))}
          </Card>
        )}
      </div>
    </div>
  );
}
