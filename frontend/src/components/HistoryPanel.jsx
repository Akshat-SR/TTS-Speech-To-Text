import { Link } from "react-router-dom";
import { FileAudio2, Search } from "lucide-react";
import { formatDate, truncateText } from "../utils/formatters";

export default function HistoryPanel({
  history,
  query,
  onQueryChange,
  filteredHistory,
  isLoading,
  error,
}) {
  return (
    <section className="glass-panel rounded-[2rem] border border-white/10 p-6 shadow-panel">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-display text-2xl text-white">Transcript history</h3>
          <p className="text-sm text-mist">
            {history.length} item{history.length === 1 ? "" : "s"} saved to your account.
          </p>
        </div>

        <label className="relative block w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
          <input
            value={query}
            onChange={onQueryChange}
            placeholder="Search transcripts"
            className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-slate-100 outline-none transition focus:border-cyanflare/50 focus:ring-2 focus:ring-cyanflare/20"
          />
        </label>
      </div>

      {isLoading ? <p className="text-mist">Loading transcript history...</p> : null}
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}

      {!isLoading && !filteredHistory.length ? (
        <div className="rounded-[1.5rem] border border-dashed border-white/10 bg-white/[0.03] p-8 text-center">
          <p className="font-display text-2xl text-white">No transcripts yet</p>
          <p className="mt-2 text-sm text-mist">Upload a file or record audio to populate your workspace.</p>
        </div>
      ) : null}

      <div className="space-y-4">
        {filteredHistory.map((item, index) => (
          <Link
            key={item.id}
            to={`/app/transcripts/${item.id}`}
            className="block animate-reveal rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 no-underline transition hover:border-cyanflare/35 hover:bg-white/[0.06]"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="rounded-2xl bg-white/5 p-3">
                  <FileAudio2 className="h-5 w-5 text-cyan-100" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-white">{item.fileName}</p>
                    <span className="rounded-full border border-white/10 px-2 py-1 text-xs uppercase tracking-[0.18em] text-mist">
                      {item.source}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-mist">{truncateText(item.transcript)}</p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p
                  className={`text-sm font-semibold ${
                    item.status === "COMPLETED"
                      ? "text-mint"
                      : item.status === "FAILED"
                        ? "text-rose-300"
                        : "text-cyan-200"
                  }`}
                >
                  {item.status}
                </p>
                <p className="mt-2 text-xs text-mist">{formatDate(item.createdAt)}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
