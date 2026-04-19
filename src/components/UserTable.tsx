import { useMemo, useState } from "react";
import type { UserRecord } from "../services/api";
import { Search } from "lucide-react";

interface UserTableProps {
  users: UserRecord[];
  loading: boolean;
  error?: string;
}

export default function UserTable({ users, loading, error }: UserTableProps) {
  const [filter, setFilter] = useState("");

  const filteredUsers = useMemo(() => {
    const query = filter.toLowerCase();
    return users.filter(
      (user) =>
        user.githubUsername.toLowerCase().includes(query) ||
        user.discordId.toLowerCase().includes(query) ||
        String(user.score).includes(query),
    );
  }, [filter, users]);

  return (
    <section className="card-surface overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-border/70 px-6 py-5">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Users</p>
          <h3 className="text-xl font-semibold">Community contributors</h3>
        </div>
        <div className="flex items-center gap-3 rounded-3xl border border-border/70 bg-slate-950/80 px-4 py-3 text-slate-300">
          <Search className="h-4 w-4" />
          <input
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder="Search username or Discord ID"
            className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
          />
        </div>
      </div>

      <div className="overflow-x-auto px-6 py-5">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-14 animate-pulse rounded-3xl bg-slate-900/80" />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl bg-rose-500/10 p-5 text-slate-100">{error}</div>
        ) : (
          <table className="min-w-full border-separate border-spacing-y-3 text-left">
            <thead>
              <tr className="text-sm uppercase tracking-[0.28em] text-slate-500">
                <th className="pb-3 pl-3">Rank</th>
                <th className="pb-3">GitHub</th>
                <th className="pb-3">Discord ID</th>
                <th className="pb-3 text-right">Score</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="rounded-3xl border border-border/70 bg-slate-950/80 transition hover:-translate-y-0.5 hover:bg-slate-900/95"
                >
                  <td className="whitespace-nowrap py-4 pl-3 text-slate-200">#{user.rank ?? 0}</td>
                  <td className="py-4 text-slate-100">{user.githubUsername}</td>
                  <td className="py-4 text-slate-400">{user.discordId}</td>
                  <td className="py-4 text-right font-semibold text-white">{user.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
