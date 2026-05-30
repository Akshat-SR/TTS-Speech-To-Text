export function formatDate(isoString) {
  if (!isoString) {
    return "Unknown time";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoString));
}

export function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function truncateText(text, maxLength = 120) {
  if (!text) {
    return "Transcript is still empty.";
  }

  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}
