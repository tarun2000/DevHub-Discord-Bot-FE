import { useEffect, useMemo, useState } from "react";
import { fetchLeaderboard, fetchEvents, LeaderboardRow, EventRecord } from "../services/api";
import LeaderboardDisplay from "../components/LeaderboardDisplay";
import InviteCard from "../components/InviteCard";

function Dashboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardRow[]>([]);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    async function load() {
      try {
        const [rows, eventFeed] = await Promise.all([fetchLeaderboard(), fetchEvents()]);
        setLeaderboard(rows);
        setEvents(eventFeed.slice(0, 6));
      } catch (err) {
        setError("Unable to load dashboard metrics.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const topScore = useMemo(() => leaderboard[0]?.score ?? 0, [leaderboard]);
  const totalContributors = leaderboard.length;
  const recentEvents = events.slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="card-surface p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Welcome back</p>
              <h2 className="text-3xl font-semibold">Your DevHub analytics</h2>
            </div>
            <div className="rounded-3xl bg-slate-900/90 px-4 py-3 text-sm text-slate-300">Live data</div>
          </div>
          <p className="mt-4 max-w-2xl text-slate-400">
            Track user contributions, score growth, and recent GitHub activity with a polished dashboard experience.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-border/70 bg-slate-950/90 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Top score</p>
              <p className="mt-3 text-3xl font-semibold text-white">{topScore}</p>
            </div>
            <div className="rounded-3xl border border-border/70 bg-slate-950/90 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Contributors</p>
              <p className="mt-3 text-3xl font-semibold text-white">{totalContributors}</p>
            </div>
            <div className="rounded-3xl border border-border/70 bg-slate-950/90 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Recent events</p>
              <p className="mt-3 text-3xl font-semibold text-white">{events.length}</p>
            </div>
          </div>
        </div>
        <InviteCard />
      </div>

      <LeaderboardDisplay rows={leaderboard} loading={loading} error={error} />

      <section className="card-surface p-6 shadow-soft">
        <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-5">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Activity snapshot</p>
            <h3 className="text-xl font-semibold">Latest GitHub events</h3>
          </div>
          <span className="text-sm text-slate-400">Showing the 4 most recent items</span>
        </div>
        <div className="mt-6 space-y-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-24 animate-pulse rounded-3xl bg-slate-900/80" />
            ))
          ) : error ? (
            <div className="rounded-3xl bg-rose-500/10 p-5 text-slate-100">{error}</div>
          ) : (
            recentEvents.map((item) => (
              <div key={item.id} className="rounded-3xl border border-border/70 bg-slate-950/90 p-5 shadow-soft">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-400">{item.type.toUpperCase()}</p>
                    <p className="text-lg font-semibold text-white">{item.githubUsername ?? "Unknown"}</p>
                  </div>
                  <span className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">
                    +{item.points} pts
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-500">{new Date(item.createdAt).toLocaleString()}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
