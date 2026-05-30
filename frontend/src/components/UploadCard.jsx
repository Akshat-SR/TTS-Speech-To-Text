import { UploadCloud } from "lucide-react";
import PrimaryButton from "./PrimaryButton";

export default function UploadCard({ isSubmitting, onSelect, onSubmit, selectedFile, error }) {
  return (
    <section className="glass-panel rounded-[2rem] border border-white/10 p-6 shadow-panel">
      <div className="mb-5 flex items-center gap-3">
        <span className="rounded-2xl bg-glow/15 p-3">
          <UploadCloud className="h-5 w-5 text-glow" />
        </span>
        <div>
          <h3 className="font-display text-2xl text-white">Upload audio</h3>
          <p className="text-sm text-mist">Send an MP3, WAV, M4A, OGG, WEBM, or MP4 file for transcription.</p>
        </div>
      </div>

      <label className="block cursor-pointer rounded-[1.5rem] border border-dashed border-white/15 bg-white/[0.03] p-6 transition hover:border-cyanflare/50 hover:bg-white/[0.06]">
        <input type="file" accept="audio/*,video/mp4" className="hidden" onChange={onSelect} />
        <p className="font-semibold text-slate-100">{selectedFile ? selectedFile.name : "Choose an audio file"}</p>
        <p className="mt-2 text-sm text-mist">
          {selectedFile ? "Ready to send to the speech engine." : "Pick a local audio file to create a transcript."}
        </p>
      </label>

      {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}

      <PrimaryButton className="mt-5 w-full sm:w-auto" onClick={onSubmit} disabled={!selectedFile || isSubmitting}>
        {isSubmitting ? "Uploading..." : "Upload and transcribe"}
      </PrimaryButton>
    </section>
  );
}
