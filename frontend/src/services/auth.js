import { apiRequest, authHeaders } from "./api";

export function registerUser(payload) {
  return apiRequest("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export function loginUser(payload) {
  return apiRequest("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export function getCurrentUser(token) {
  return apiRequest("/api/auth/me", {
    headers: authHeaders(token),
  });
}
