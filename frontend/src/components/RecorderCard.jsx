import { useEffect, useState } from "react";
import { Mic, Square, RotateCcw, Send } from "lucide-react";
import PrimaryButton from "./PrimaryButton";
import { formatDuration } from "../utils/formatters";

export default function RecorderCard({
  recorder,
  isSubmitting,
  onStart,
  onStop,
  onReset,
  onSubmit,
  submitError,
}) {
  const { isRecording, isPreparing, recordedBlob, error, duration } = recorder;
  const [audioUrl, setAudioUrl] = useState("");

  useEffect(() => {
    if (!recordedBlob) {
      setAudioUrl("");
      return undefined;
    }

    const url = URL.createObjectURL(recordedBlob);
    setAudioUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [recordedBlob]);

  return (
    <section className="glass-panel rounded-[2rem] border border-white/10 p-6 shadow-panel">
      <div className="mb-5 flex items-center gap-3">
        <span
          className={`rounded-2xl p-3 ${isRecording ? "bg-rose-500/15 animate-pulseRing" : "bg-mint/15"}`}>
          <Mic
            className={`h-5 w-5 ${isRecording ? "text-rose-300" : "text-mint"}`}
          />
        </span>
        <div>
          <h3 className="font-display text-2xl text-white">
            Record with microphone
          </h3>
          <p className="text-sm text-mist">
            Capture a browser recording and send it for transcription.
          </p>
        </div>
      </div>

      <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-mist">
              Recorder status
            </p>
            <p className="mt-2 font-display text-3xl text-white">
              {isRecording
                ? "Recording live"
                : recordedBlob
                  ? "Clip ready"
                  : "Idle"}
            </p>
          </div>
          <div className="rounded-full border border-white/10 bg-ink/80 px-4 py-2 font-display text-xl text-cyan-100">
            {formatDuration(duration)}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <PrimaryButton
            onClick={onStart}
            disabled={isRecording || isPreparing}>
            <Mic className="mr-2 h-4 w-4" />
            {isPreparing ? "Preparing..." : "Start"}
          </PrimaryButton>
          <button
            type="button"
            onClick={onStop}
            disabled={!isRecording}
            className="inline-flex items-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50">
            <Square className="mr-2 h-4 w-4" />
            Stop
          </button>
          <button
            type="button"
            onClick={onReset}
            disabled={isRecording || !recordedBlob}
            className="inline-flex items-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50">
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={isRecording || !recordedBlob || isSubmitting}
            className="inline-flex items-center rounded-2xl border border-cyanflare/30 bg-cyanflare/12 px-5 py-3 font-semibold text-cyan-50 transition hover:bg-cyanflare/20 disabled:cursor-not-allowed disabled:opacity-50">
            <Send className="mr-2 h-4 w-4" />
            {isSubmitting ? "Submitting..." : "Transcribe recording"}
          </button>
        </div>

        {audioUrl ? (
          <audio className="mt-5 w-full" controls src={audioUrl} />
        ) : null}
      </div>

      {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}
      {submitError ? (
        <p className="mt-2 text-sm text-rose-300">{submitError}</p>
      ) : null}
    </section>
  );
}
