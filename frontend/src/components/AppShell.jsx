import { AudioWaveform, LogOut, UserCircle2 } from "lucide-react";

export default function AppShell({ user, onLogout, children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ink text-slate-100">
      <div className="mesh-overlay absolute inset-0 opacity-20" />
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-glow/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyanflare/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 lg:px-10">
        <header className="glass-panel mb-8 flex flex-col gap-4 rounded-[2rem] border border-white/10 px-6 py-5 shadow-panel sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-2xl bg-cyanflare/12 p-3">
                <AudioWaveform className="h-6 w-6 text-cyanflare" />
              </span>
              <div>
                <p className="font-display text-2xl text-white">TTS</p>
                <p className="text-sm text-mist">Speech-to-text workspace</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 sm:flex">
              <UserCircle2 className="h-5 w-5 text-cyan-200" />
              <div>
                <p className="text-sm font-semibold text-white">{user?.name}</p>
                <p className="text-xs text-mist">{user?.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-rose-300/40 hover:bg-rose-400/10"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
