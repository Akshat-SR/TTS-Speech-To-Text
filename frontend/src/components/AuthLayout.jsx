import { Link } from "react-router-dom";
import { AudioWaveform, Sparkles } from "lucide-react";

export default function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ink text-slate-100">
      <div className="mesh-overlay absolute inset-0 opacity-30" />
      <div className="absolute -left-32 top-16 h-72 w-72 rounded-full bg-cyanflare/15 blur-3xl" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-glow/15 blur-3xl" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl gap-10 px-6 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <section className="hidden flex-col justify-between rounded-[2rem] border border-white/10 bg-gradient-to-br from-midnight/90 via-slateblue/80 to-ink/95 p-10 shadow-panel lg:flex">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-3 text-slate-100 no-underline">
              <span className="rounded-2xl bg-white/10 p-3">
                <AudioWaveform className="h-7 w-7 text-cyanflare" />
              </span>
              <span className="font-display text-2xl tracking-tight">TTS</span>
            </Link>
            <div className="mt-14 max-w-xl animate-reveal">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyanflare/25 bg-cyanflare/10 px-4 py-2 text-sm text-cyan-100">
                <Sparkles className="h-4 w-4" />
                Speech to text, history, and browser recording in one flow
              </p>
              <h1 className="font-display text-5xl leading-tight text-white">
                A focused workspace for turning recordings into searchable text.
              </h1>
              <p className="mt-6 text-lg leading-8 text-mist">
                Upload meetings, capture quick voice notes, and keep every
                transcript attached to your account.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              ["Auth", "JWT-secured access"],
              ["Speech", "Upload or record audio"],
              ["History", "Revisit every transcript"],
            ].map(([label, value], index) => (
              <div
                key={label}
                className="glass-panel animate-reveal rounded-3xl p-4 shadow-glow"
                style={{ animationDelay: `${index * 120}ms` }}>
                <p className="text-sm uppercase tracking-[0.24em] text-mist">
                  {label}
                </p>
                <p className="mt-2 font-display text-xl text-white">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex items-center justify-center py-6">
          <div className="glass-panel w-full max-w-xl rounded-[2rem] border border-white/10 p-7 shadow-panel sm:p-10">
            <div className="mb-8">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/85">
                TTS Portal
              </p>
              <h2 className="mt-3 font-display text-4xl text-white">{title}</h2>
              <p className="mt-3 text-base leading-7 text-mist">{subtitle}</p>
            </div>
            {children}
            <div className="mt-8 text-sm text-mist">{footer}</div>
          </div>
        </section>
      </div>
    </div>
  );
}
