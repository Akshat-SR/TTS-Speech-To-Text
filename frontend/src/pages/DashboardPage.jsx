import {
  startTransition,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import HistoryPanel from "../components/HistoryPanel";
import RecorderCard from "../components/RecorderCard";
import UploadCard from "../components/UploadCard";
import { useAuth } from "../hooks/useAuth";
import useRecorder from "../hooks/useRecorder";
import {
  getTranscriptionHistory,
  submitRecording,
  uploadSpeech,
} from "../services/speech";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();
  const recorder = useRecorder();
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const [recordError, setRecordError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [history, setHistory] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmittingRecording, setIsSubmittingRecording] = useState(false);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    setIsLoadingHistory(true);
    setHistoryError("");

    try {
      const data = await getTranscriptionHistory(token);
      startTransition(() => setHistory(data));
    } catch (error) {
      setHistoryError(error.message || "Unable to load transcript history.");
    } finally {
      setIsLoadingHistory(false);
    }
  }

  function handleSelectFile(event) {
    const file = event.target.files?.[0];
    setSelectedFile(file || null);
    setUploadError("");
  }

  async function handleUpload() {
    if (!selectedFile) {
      setUploadError("Choose a file before sending it.");
      return;
    }

    setIsUploading(true);
    setUploadError("");

    try {
      const response = await uploadSpeech(selectedFile, token);
      setSelectedFile(null);
      await loadHistory();
      navigate(`/app/transcripts/${response.id}`);
    } catch (error) {
      setUploadError(error.message || "Unable to upload the selected file.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSubmitRecording() {
    if (!recorder.recordedBlob) {
      setRecordError("Record something before submitting.");
      return;
    }

    setIsSubmittingRecording(true);
    setRecordError("");

    const extension = recorder.recordedBlob.type.includes("wav")
      ? "wav"
      : "webm";
    const file = new File(
      [recorder.recordedBlob],
      `tts-recording.${extension}`,
      {
        type: recorder.recordedBlob.type || "audio/webm",
      },
    );

    try {
      const response = await submitRecording(file, token);
      recorder.resetRecording();
      await loadHistory();
      navigate(`/app/transcripts/${response.id}`);
    } catch (error) {
      setRecordError(error.message || "Unable to submit the recording.");
    } finally {
      setIsSubmittingRecording(false);
    }
  }

  const filteredHistory = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();
    if (!normalizedQuery) {
      return history;
    }

    return history.filter(item => {
      const haystack =
        `${item.fileName} ${item.transcript || ""} ${item.source}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [deferredQuery, history]);

  return (
    <AppShell user={user} onLogout={logout}>
      <section className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel rounded-[2rem] border border-white/10 p-7 shadow-panel">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/85">
            Workspace
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-white">
            Convert audio into text, keep the record, and move fast.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-mist">
            Authenticated access, audio upload, microphone recording, transcript
            display, and saved history. Each successful job lands in your
            transcript library automatically.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {[
            ["Upload", "Upload audio from device"],
            ["Record", "Record using microphone"],
            ["History", "Access previous transcripts"],
          ].map(([title, body], index) => (
            <div
              key={title}
              className="glass-panel animate-reveal rounded-[1.75rem] border border-white/10 p-5 shadow-glow"
              style={{ animationDelay: `${index * 120}ms` }}>
              <p className="text-sm uppercase tracking-[0.24em] text-mist">
                {title}
              </p>
              <p className="mt-3 font-display text-2xl text-white">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <UploadCard
            isSubmitting={isUploading}
            selectedFile={selectedFile}
            error={uploadError}
            onSelect={handleSelectFile}
            onSubmit={handleUpload}
          />
          <RecorderCard
            recorder={recorder}
            isSubmitting={isSubmittingRecording}
            submitError={recordError}
            onStart={recorder.startRecording}
            onStop={recorder.stopRecording}
            onReset={recorder.resetRecording}
            onSubmit={handleSubmitRecording}
          />
        </div>

        <HistoryPanel
          history={history}
          query={query}
          onQueryChange={event => setQuery(event.target.value)}
          filteredHistory={filteredHistory}
          isLoading={isLoadingHistory}
          error={historyError}
        />
      </section>
    </AppShell>
  );
}
