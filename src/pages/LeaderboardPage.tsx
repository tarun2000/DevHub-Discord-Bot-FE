import { useEffect, useState } from "react";
import LeaderboardDisplay from "../components/LeaderboardDisplay";
import { fetchLeaderboard, LeaderboardRow } from "../services/api";

function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    async function load() {
      try {
        setLeaderboard(await fetchLeaderboard());
      } catch (err) {
        setError("Unable to load leaderboard.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="card-surface rounded-3xl border border-border/70 p-6 shadow-soft">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Leaderboard</p>
        <h2 className="mt-2 text-3xl font-semibold">Top contributors</h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          See the highest-ranked users by score and explore the most active contributors.
        </p>
      </div>
      <LeaderboardDisplay rows={leaderboard} loading={loading} error={error} />
    </div>
  );
}

export default LeaderboardPage;
