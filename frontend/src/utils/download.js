export function downloadTranscript(transcript) {
  const lines = [
    `File: ${transcript.fileName}`,
    `Source: ${transcript.source}`,
    `Status: ${transcript.status}`,
    `Created: ${transcript.createdAt}`,
    "",
    transcript.transcript || "",
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${transcript.fileName || "transcript"}.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
