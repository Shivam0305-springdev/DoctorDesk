import { mockApi } from "./mock";
import type { Api } from "./types";

// Demo mode when no backend is configured, or explicitly requested.
// Set VITE_API_BASE_URL to the Spring Boot service to use real APIs (#33-#38).
const base = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "");
export const DEMO_MODE = !base || import.meta.env.VITE_DEMO_MODE === "true";

const TOKEN_KEY = "doctordesk.accessToken";
export const tokenStore = {
  get: () => (typeof window === "undefined" ? null : window.localStorage.getItem(TOKEN_KEY)),
  set: (t: string) => window.localStorage.setItem(TOKEN_KEY, t),
  clear: () => window.localStorage.removeItem(TOKEN_KEY),
};

async function req<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${base}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(tokenStore.get() ? { Authorization: `Bearer ${tokenStore.get()}` } : {}), ...init.headers },
  });
  if (res.status === 401) { tokenStore.clear(); window.location.href = "/login"; }
  if (!res.ok) throw new Error((await res.text().catch(() => "")) || `Request failed (${res.status})`);
  return (res.status === 204 ? undefined : await res.json()) as T;
}
const post = <T,>(path: string, body: unknown) => req<T>(path, { method: "POST", body: JSON.stringify(body) });
const patch = <T,>(path: string, body: unknown) => req<T>(path, { method: "PATCH", body: JSON.stringify(body) });

const httpApi: Api = {
  login: (email, password) => post("/api/auth/login", { email, password }),
  logout: () => post("/api/auth/logout", {}),
  dashboard: () => req("/api/portal/dashboard"),
  appointments: (date, search = "") => req(`/api/appointments?date=${date}&search=${encodeURIComponent(search)}`),
  setAppointmentStatus: (id, status) => patch(`/api/appointments/${id}/status`, { status }),
  walkIn: (input) => post("/api/appointments/walk-in", input),
  doctors: () => req("/api/doctors"),
  schedule: (doctorId) => req(`/api/doctors/${doctorId}/schedule`),
  saveSchedule: (doctorId, windows, consultMins) => req(`/api/doctors/${doctorId}/schedule`, { method: "PUT", body: JSON.stringify({ windows, consultMins }) }),
  slots: (doctorId, from, to) => req(`/api/slots?doctorId=${doctorId}&from=${from}&to=${to}`),
  updateSlot: (id, p) => patch(`/api/slots/${id}`, p),
  unavailability: () => req("/api/unavailability"),
  previewUnavailability: (input) => post(`/api/doctors/${input.doctorId}/unavailability/preview`, input),
  createUnavailability: (input) => post(`/api/doctors/${input.doctorId}/unavailability`, input),
  deleteUnavailability: (id) => req(`/api/unavailability/${id}`, { method: "DELETE" }),
  handoffs: () => req("/api/handoffs"),
  handoffMessages: (id) => req(`/api/handoffs/${id}/messages`),
  replyHandoff: (id, body) => post(`/api/handoffs/${id}/reply`, { body }),
  resolveHandoff: (id) => post(`/api/handoffs/${id}/resolve`, {}),
  patients: (search = "") => req(`/api/patients?search=${encodeURIComponent(search)}`),
  patientHistory: (id) => req(`/api/patients/${id}/appointments`),
  clinic: () => req("/api/clinic"),
  saveClinic: (profile) => patch("/api/clinic", profile),
};

export const api: Api = DEMO_MODE ? mockApi : httpApi;
