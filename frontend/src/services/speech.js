import { apiRequest, authHeaders } from "./api";

export function getTranscriptionHistory(token) {
  return apiRequest("/api/speech/history", {
    headers: authHeaders(token),
  });
}

export function getTranscriptionById(id, token) {
  return apiRequest(`/api/speech/${id}`, {
    headers: authHeaders(token),
  });
}

export function uploadSpeech(file, token) {
  const formData = new FormData();
  formData.append("file", file);

  return apiRequest("/api/speech/upload", {
    method: "POST",
    headers: authHeaders(token),
    body: formData,
  });
}

export function submitRecording(file, token) {
  const formData = new FormData();
  formData.append("file", file);

  return apiRequest("/api/speech/record", {
    method: "POST",
    headers: authHeaders(token),
    body: formData,
  });
}
