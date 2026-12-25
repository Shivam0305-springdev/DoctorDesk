// Typed contracts for the clinic portal APIs (Doctor-Desk backend issues #33-#38).
export type Role = "ADMIN" | "RECEPTION" | "DOCTOR";
export interface ClinicUser { id: string; name: string; email: string; role: Role; doctorId?: string; clinicName: string }
export interface AuthTokens { accessToken: string; refreshToken: string; user: ClinicUser }
export type AppointmentStatus = "BOOKED_EXPECTED" | "CONFIRMED" | "COMPLETED" | "NO_SHOW" | "CANCELLED" | "RESCHEDULE_REQUIRED";
export interface Appointment { id: string; patientId: string; patientName: string; patientPhone: string; doctorId: string; doctorName: string; date: string; windowLabel: string; windowStart: string; windowEnd: string; windowCapacity: number; queuePosition: number; expectedTimeNote: string; status: AppointmentStatus; source: "WHATSAPP" | "WALK_IN" | "PORTAL" }
export interface Doctor { id: string; name: string; specialisation: string; active: boolean; consultMins: number } // t_doctor_master.consult_mins
export interface ScheduleWindow { id: string; dayOfWeek: number; start: string; end: string; capacity: number }
export interface SlotWindow { id: string; doctorId: string; date: string; label: string; start: string; end: string; capacity: number; bookedCount: number; closed: boolean } // t_slot_windows
export interface Unavailability { id: string; doctorId: string; doctorName: string; date: string; start?: string; end?: string; reason: string; affectedAppointments: number }
export interface Handoff { id: string; patientName: string; patientPhone: string; lastMessage: string; waitingSince: string; status: "WAITING" | "IN_PROGRESS" | "RESOLVED"; unread: number }
export interface ChatMessage { id: string; direction: "IN" | "OUT"; body: string; at: string }
export interface Patient { id: string; name: string; phone: string; nameSource: "WHATSAPP_PROFILE" | "PATIENT_CONFIRMED" | "STAFF_ENTERED"; optedOut: boolean; visits: number; lastVisit?: string }
export interface ClinicProfile { name: string; address: string; city: string; timezone: string; phone: string; fee: string; slotDurationMins: number; services: string; faqs: { q: string; a: string }[] }
export interface Dashboard { date: string; totalToday: number; confirmed: number; waitingHandoffs: number; doctors: { doctor: Doctor; booked: number; capacity: number; available: boolean }[] }
export interface Api {
  login(email: string, password: string): Promise<AuthTokens>;
  logout(): Promise<void>;
  dashboard(): Promise<Dashboard>;
  appointments(date: string, search?: string): Promise<Appointment[]>;
  setAppointmentStatus(id: string, status: AppointmentStatus): Promise<Appointment>;
  walkIn(input: { patientName: string; patientPhone: string; doctorId: string; slotId: string }): Promise<Appointment>;
  doctors(): Promise<Doctor[]>;
  schedule(doctorId: string): Promise<ScheduleWindow[]>;
  saveSchedule(doctorId: string, windows: ScheduleWindow[], consultMins: number): Promise<ScheduleWindow[]>;
  slots(doctorId: string, from: string, to: string): Promise<SlotWindow[]>;
  updateSlot(id: string, patch: { capacity?: number; closed?: boolean }): Promise<SlotWindow>;
  unavailability(): Promise<Unavailability[]>;
  previewUnavailability(input: { doctorId: string; date: string; start?: string; end?: string }): Promise<{ affectedWindows: number; affectedAppointments: Appointment[] }>;
  createUnavailability(input: { doctorId: string; date: string; start?: string; end?: string; reason: string }): Promise<Unavailability>;
  deleteUnavailability(id: string): Promise<void>;
  handoffs(): Promise<Handoff[]>;
  handoffMessages(id: string): Promise<ChatMessage[]>;
  replyHandoff(id: string, body: string): Promise<ChatMessage>;
  resolveHandoff(id: string): Promise<void>;
  patients(search?: string): Promise<Patient[]>;
  patientHistory(id: string): Promise<Appointment[]>;
  clinic(): Promise<ClinicProfile>;
  saveClinic(profile: ClinicProfile): Promise<ClinicProfile>;
}
