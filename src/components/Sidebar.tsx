import { NavLink } from "react-router-dom";
import { Home, Users, Trophy, ListChecks, ExternalLink } from "lucide-react";

const navItems = [
  { label: "Dashboard", to: "/", icon: Home },
  { label: "Users", to: "/users", icon: Users },
  { label: "Leaderboard", to: "/leaderboard", icon: Trophy },
  { label: "Events", to: "/events", icon: ListChecks },
];

function Sidebar() {
  const discordClientId = import.meta.env.VITE_DISCORD_CLIENT_ID || "YOUR_CLIENT_ID";
  const inviteUrl = `https://discord.com/oauth2/authorize?client_id=${discordClientId}&permissions=8&integration_type=0&scope=bot+applications.commands`;

  return (
    <aside className="hidden w-72 shrink-0 flex-col gap-6 rounded-[2rem] border border-border/60 bg-surface/95 p-6 shadow-soft lg:flex">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="overflow-hidden rounded-3xl shadow-soft">
            <img src="/headerImage.png" alt="DevHub logo" className="h-12 w-12 object-cover" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">DevHub</p>
            <h1 className="text-xl font-semibold">Discord Bot</h1>
          </div>
        </div>
        <p className="text-sm text-slate-400">
          Monitor user score activity, leaderboard standings, and Discord bot connections.
        </p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-3xl px-4 py-3 transition-card ${
                  isActive ? "bg-blurple/15 text-white shadow-soft" : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-border/80 bg-slate-950/80 p-5 shadow-soft">
        <p className="text-sm text-slate-400">
          Invite the bot to your server and start tracking contributions instantly.
        </p>
        <a
          href={inviteUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex w-full items-center justify-center rounded-3xl bg-blurple px-4 py-3 text-sm font-semibold text-white transition hover:scale-[1.01]"
        >
          <ExternalLink className="mr-2 h-4 w-4" />
          Invite Bot
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
