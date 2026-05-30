import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Download, FileAudio2 } from "lucide-react";
import AppShell from "../components/AppShell";
import PrimaryButton from "../components/PrimaryButton";
import { useAuth } from "../hooks/useAuth";
import { getTranscriptionById } from "../services/speech";
import { downloadTranscript } from "../utils/download";
import { formatDate } from "../utils/formatters";

export default function TranscriptDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();
  const [transcript, setTranscript] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadTranscript() {
      setIsLoading(true);
      setError("");

      try {
        const data = await getTranscriptionById(id, token);
        setTranscript(data);
      } catch (loadError) {
        setError(loadError.message || "Unable to load transcript.");
      } finally {
        setIsLoading(false);
      }
    }

    loadTranscript();
  }, [id, token]);

  return (
    <AppShell user={user} onLogout={logout}>
      <div className="mb-6">
        <button
          type="button"
          onClick={() => navigate("/app")}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </button>
      </div>

      {isLoading ? (
        <div className="glass-panel rounded-[2rem] border border-white/10 p-8 shadow-panel">
          <p className="text-mist">Loading transcript...</p>
        </div>
      ) : null}

      {error ? (
        <div className="glass-panel rounded-[2rem] border border-rose-300/20 p-8 shadow-panel">
          <p className="text-rose-300">{error}</p>
          <Link to="/app" className="mt-4 inline-block text-cyan-200">
            Return to dashboard
          </Link>
        </div>
      ) : null}

      {transcript ? (
        <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
          <aside className="glass-panel rounded-[2rem] border border-white/10 p-6 shadow-panel">
            <div className="mb-5 flex items-start gap-3">
              <span className="rounded-2xl bg-cyanflare/12 p-3">
                <FileAudio2 className="h-5 w-5 text-cyanflare" />
              </span>
              <div>
                <h1 className="font-display text-3xl text-white">{transcript.fileName}</h1>
                <p className="mt-2 text-sm text-mist">Captured on {formatDate(transcript.createdAt)}</p>
              </div>
            </div>

            <div className="space-y-4 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
              <InfoRow label="Source" value={transcript.source} />
              <InfoRow label="Status" value={transcript.status} />
              <InfoRow label="Content type" value={transcript.contentType} />
              {transcript.errorMessage ? <InfoRow label="Error" value={transcript.errorMessage} /> : null}
            </div>

            <PrimaryButton className="mt-5 w-full" onClick={() => downloadTranscript(transcript)}>
              <Download className="mr-2 h-4 w-4" />
              Download transcript
            </PrimaryButton>
          </aside>

          <section className="glass-panel rounded-[2rem] border border-white/10 p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/85">Transcript output</p>
            <div className="mt-4 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
              <p className="whitespace-pre-wrap text-base leading-8 text-slate-100">
                {transcript.transcript || "Transcript is still being prepared or came back empty."}
              </p>
            </div>
          </section>
        </div>
      ) : null}
    </AppShell>
  );
}

function InfoRow({ label, value }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] text-mist">{label}</p>
      <p className="mt-2 text-sm leading-6 text-slate-100">{value || "Unavailable"}</p>
    </div>
  );
}
