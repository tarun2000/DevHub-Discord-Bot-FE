import { useMemo, useState, type ComponentType } from "react";
import type { EventRecord } from "../services/api";
import { formatDistanceToNow } from "date-fns";
import { Activity, GitMerge, GitPullRequest, GitCommit } from "lucide-react";

interface EventLogProps {
  events: EventRecord[];
  loading: boolean;
  error?: string;
}

const eventIcons: Record<string, ComponentType<{ className?: string }>> = {
  push: GitCommit,
  pr_open: GitPullRequest,
  pr_merge: GitMerge,
};

const eventLabels: Record<string, string> = {
  push: "Push",
  pr_open: "PR opened",
  pr_merge: "PR merged",
};

export default function EventLog({ events, loading, error }: EventLogProps) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesType = filter === "all" || event.type === filter;
      const query = search.toLowerCase();
      const matchesText = event.githubUsername?.toLowerCase().includes(query) ?? false;
      return matchesType && (!search || matchesText);
    });
  }, [events, filter, search]);

  return (
    <section className="card-surface overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-border/70 px-6 py-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Activity Feed</p>
          <h3 className="text-xl font-semibold">Recent GitHub events</h3>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-3xl border border-border/70 bg-slate-950/80 px-4 py-3 text-sm text-slate-200 outline-none"
          >
            <option value="all">All events</option>
            <option value="push">Push</option>
            <option value="pr_open">PR Open</option>
            <option value="pr_merge">PR Merge</option>
          </select>
          <div className="flex items-center gap-3 rounded-3xl border border-border/70 bg-slate-950/80 px-4 py-3 text-slate-300">
            <Activity className="h-4 w-4" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Filter by username"
              className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 px-6 py-5">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-24 animate-pulse rounded-3xl bg-slate-900/80" />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl bg-rose-500/10 p-5 text-slate-100">{error}</div>
        ) : filteredEvents.length === 0 ? (
          <div className="rounded-3xl border border-border/70 bg-slate-950/80 p-8 text-slate-400">
            No events match these filters.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEvents.map((event) => {
              const Icon = eventIcons[event.type] ?? GitCommit;
              return (
                <div
                  key={event.id}
                  className="rounded-3xl border border-border/70 bg-slate-900/80 p-5 shadow-soft transition hover:-translate-y-0.5 hover:bg-slate-900/95"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-blurple/10 text-blurple">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">{eventLabels[event.type] ?? event.type}</p>
                        <p className="text-lg font-semibold text-white">
                          {event.githubUsername ?? "Unknown user"} gained {event.points} pts
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-slate-500">
                      {formatDistanceToNow(new Date(event.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
