import { Activity, TrendingUp, Zap } from "lucide-react";

function Navbar() {
  return (
    <div className="flex flex-col gap-6 rounded-[2rem] border border-border/60 bg-surface/95 p-6 shadow-soft md:flex-row md:items-center md:justify-between">
      <div className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-blurple text-white shadow-soft">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Dashboard</p>
              <h2 className="text-2xl font-semibold text-white">DevHub Arena</h2>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 shadow-soft">
              <Activity className="h-4 w-4 text-emerald-300" />
              Realtime sync
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 shadow-soft">
              <TrendingUp className="h-4 w-4 text-sky-300" />
              +18% momentum
            </div>
          </div>
        </div>

        <p className="max-w-2xl text-sm leading-6 text-slate-400">
          Transform your GitHub activity into a live competitive experience inside Discord.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-3xl border border-border/70 bg-slate-950/90 px-5 py-4 text-slate-100 shadow-soft">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Active users</p>
          <p className="mt-3 text-lg font-semibold text-white">32 contributors</p>
        </div>
        <div className="rounded-3xl border border-border/70 bg-slate-950/90 px-5 py-4 text-slate-100 shadow-soft">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Event rate</p>
          <p className="mt-3 text-lg font-semibold text-white">1.2k events</p>
        </div>
        <div className="rounded-3xl border border-border/70 bg-slate-950/90 px-5 py-4 text-slate-100 shadow-soft">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Sync status</p>
          <p className="mt-3 text-lg font-semibold text-white">Live · 0.8s latency</p>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
