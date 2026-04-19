import { ExternalLink } from "lucide-react";

export default function InviteCard() {
  const discordClientId = import.meta.env.VITE_DISCORD_CLIENT_ID || "YOUR_CLIENT_ID";
  const inviteUrl = `https://discord.com/oauth2/authorize?client_id=${discordClientId}&permissions=8&integration_type=0&scope=bot+applications.commands`;

  return (
    <section className="card-surface p-6 shadow-soft">
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Invite Bot</p>
          <h3 className="text-2xl font-semibold">Bring DevHub into your server</h3>
        </div>
        <p className="text-slate-400">
          Share the invite link with your team and start tracking GitHub contributions directly inside Discord.
        </p>
        <a
          href={inviteUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-3xl bg-blurple px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.01]"
        >
          Invite Bot
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
