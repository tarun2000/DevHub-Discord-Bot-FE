import type { LeaderboardRow } from "../services/api";
import { Trophy, ArrowUpRight } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip } from "recharts";

interface LeaderboardDisplayProps {
  rows: LeaderboardRow[];
  loading: boolean;
  error?: string;
}

const accent = "#5865f2";

export default function LeaderboardDisplay({ rows, loading, error }: LeaderboardDisplayProps) {
  return (
    <section className="card-surface overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-border/70 px-6 py-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Leaderboard</p>
          <h3 className="text-xl font-semibold">Top contributors</h3>
        </div>
        <div className="inline-flex items-center gap-2 rounded-3xl border border-border/70 bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
          <Trophy className="h-4 w-4 text-blurple" />
          Ranked by score
        </div>
      </div>

      <div className="grid gap-4 p-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="h-16 animate-pulse rounded-3xl bg-slate-900/80" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-3xl bg-rose-500/10 p-5 text-slate-100">{error}</div>
          ) : (
            rows.map((row) => {
              const isTop = row.rank <= 3;
              return (
                <div
                  key={row.rank}
                  className={`flex items-center justify-between rounded-3xl border border-border/70 px-5 py-4 transition-card ${
                    isTop ? "bg-blurple/10 text-white" : "bg-slate-950/90 text-slate-200"
                  }`}
                >
                  <div>
                    <p className="text-sm text-slate-400">#{row.rank}</p>
                    <p className="text-lg font-semibold">{row.githubUsername}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-3xl bg-slate-900/90 px-4 py-2 text-sm font-semibold text-white">
                    <ArrowUpRight className="h-4 w-4 text-blurple" />
                    {row.score}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="h-[320px] rounded-3xl bg-slate-950/90 p-4 shadow-soft">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-slate-500">Score spread</p>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows.slice(0, 7)} margin={{ top: 10, right: 0, left: -10, bottom: 0 }}>
              <XAxis
                dataKey="githubUsername"
                tick={{ fill: "#94a3b8", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                wrapperStyle={{
                  background: "#111827",
                  borderRadius: 20,
                  border: "1px solid rgba(148, 163, 184, 0.16)",
                }}
                contentStyle={{ background: "#0f172a", borderRadius: 20, border: "none", color: "#f8fafc" }}
              />
              <Bar dataKey="score" fill={accent} radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
