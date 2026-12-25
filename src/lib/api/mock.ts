import { capacityFor, expectedNote } from "./slots";
import type { Api, Appointment, ClinicProfile, Doctor, Handoff, Patient, ScheduleWindow, SlotWindow, Unavailability } from "./types";

// Demo adapter: seeded in-memory data so the portal is demoable before the
// backend APIs (Doctor-Desk #33-#38) exist. State resets on page reload.
const today = new Date().toISOString().slice(0, 10);
const delay = <T,>(v: T) => new Promise<T>((r) => setTimeout(() => r(structuredClone(v)), 180));
let seq = 100;
const id = () => `demo-${++seq}`;

const doctors: Doctor[] = [
  { id: "doc-1", name: "Dr. Ananya Sen", specialisation: "General Physician", active: true, consultMins: 15 },
  { id: "doc-2", name: "Dr. Rohit Verma", specialisation: "Paediatrics", active: true, consultMins: 10 },
];
let slots: SlotWindow[] = doctors.flatMap((d) => [
  { id: `${d.id}-am`, doctorId: d.id, date: today, label: "10:00–11:00", start: "10:00", end: "11:00", capacity: capacityFor("10:00", "11:00", d.consultMins), bookedCount: 3, closed: false },
  { id: `${d.id}-pm`, doctorId: d.id, date: today, label: "17:00–18:00", start: "17:00", end: "18:00", capacity: capacityFor("17:00", "18:00", d.consultMins), bookedCount: 1, closed: false },
]);
let appointments: Appointment[] = [
  { id: "apt-1", patientId: "pat-1", patientName: "Rahul Sharma", patientPhone: "+91 98765 43210", doctorId: "doc-1", doctorName: doctors[0]!.name, date: today, windowLabel: "10:00–11:00", windowStart: "10:00", windowEnd: "11:00", windowCapacity: 4, expectedTimeNote: expectedNote("10:00", "11:00", 4, 1), queuePosition: 1, status: "CONFIRMED", source: "WHATSAPP" },
  { id: "apt-2", patientId: "pat-2", patientName: "Priya Nair", patientPhone: "+91 98111 22334", doctorId: "doc-1", doctorName: doctors[0]!.name, date: today, windowLabel: "10:00–11:00", windowStart: "10:00", windowEnd: "11:00", windowCapacity: 4, expectedTimeNote: expectedNote("10:00", "11:00", 4, 2), queuePosition: 2, status: "BOOKED_EXPECTED", source: "WHATSAPP" },
  { id: "apt-3", patientId: "pat-3", patientName: "Arjun Mehta", patientPhone: "+91 99000 11223", doctorId: "doc-1", doctorName: doctors[0]!.name, date: today, windowLabel: "10:00–11:00", windowStart: "10:00", windowEnd: "11:00", windowCapacity: 4, expectedTimeNote: expectedNote("10:00", "11:00", 4, 3), queuePosition: 3, status: "BOOKED_EXPECTED", source: "WALK_IN" },
  { id: "apt-4", patientId: "pat-4", patientName: "Sana Khan", patientPhone: "+91 97420 55667", doctorId: "doc-2", doctorName: doctors[1]!.name, date: today, windowLabel: "17:00–18:00", windowStart: "17:00", windowEnd: "18:00", windowCapacity: 6, expectedTimeNote: expectedNote("17:00", "18:00", 6, 1), queuePosition: 1, status: "BOOKED_EXPECTED", source: "WHATSAPP" },
];
const schedules: Record<string, ScheduleWindow[]> = Object.fromEntries(doctors.map((d) => [d.id,
  [1, 2, 3, 4, 5, 6].flatMap((day) => [
    { id: `${d.id}-${day}-am`, dayOfWeek: day, start: "10:00", end: "11:00", capacity: capacityFor("10:00", "11:00", d.consultMins) },
    { id: `${d.id}-${day}-pm`, dayOfWeek: day, start: "17:00", end: "18:00", capacity: capacityFor("17:00", "18:00", d.consultMins) },
  ])]));
let unavailability: Unavailability[] = [
  { id: "un-1", doctorId: "doc-2", doctorName: doctors[1]!.name, date: today, start: "17:00", end: "18:00", reason: "Family function", affectedAppointments: 1 },
];
let handoffs: Handoff[] = [
  { id: "ho-1", patientName: "Kavita Rao", patientPhone: "+91 96321 44556", lastMessage: "Can I bring my mother along for the same visit?", waitingSince: new Date(Date.now() - 12 * 60000).toISOString(), status: "WAITING", unread: 1 },
  { id: "ho-2", patientName: "Imran Sheikh", patientPhone: "+91 90080 77889", lastMessage: "Do you accept UPI at the clinic?", waitingSince: new Date(Date.now() - 38 * 60000).toISOString(), status: "WAITING", unread: 2 },
];
const messages: Record<string, { id: string; direction: "IN" | "OUT"; body: string; at: string }[]> = {
  "ho-1": [{ id: "m1", direction: "IN", body: "Hi, I booked for tomorrow. Can I bring my mother along for the same visit?", at: handoffs[0]!.waitingSince }],
  "ho-2": [{ id: "m2", direction: "IN", body: "Do you accept UPI at the clinic?", at: handoffs[1]!.waitingSince }],
};
const patients: Patient[] = appointments.map((a, i) => ({ id: a.patientId, name: a.patientName, phone: a.patientPhone, nameSource: i % 2 ? "WHATSAPP_PROFILE" : "PATIENT_CONFIRMED", optedOut: false, visits: i + 1, lastVisit: today }));
let clinic: ClinicProfile = { name: "Sen Family Clinic", address: "12 Park Street", city: "Kolkata", timezone: "Asia/Kolkata", phone: "+91 33 4000 1234", fee: "₹500", slotDurationMins: 15, services: "General medicine, paediatrics, vaccinations", faqs: [{ q: "What are the clinic timings?", a: "Mon–Sat, 10 AM–1 PM and 5–8 PM." }, { q: "What is the consultation fee?", a: "₹500, payable by cash or UPI." }] };

export const mockApi: Api = {
  async login(email) {
    const role = email.startsWith("doctor@") ? "DOCTOR" : email.startsWith("admin@") ? "ADMIN" : "RECEPTION";
    return delay({ accessToken: "demo-access", refreshToken: "demo-refresh", user: { id: "demo-user", name: role === "DOCTOR" ? doctors[0]!.name : "Front Desk", email, role, ...(role === "DOCTOR" ? { doctorId: "doc-1" } : {}), clinicName: clinic.name } });
  },
  async logout() { return delay(undefined); },
  async dashboard() {
    return delay({ date: today, totalToday: appointments.filter((a) => a.status !== "CANCELLED").length, confirmed: appointments.filter((a) => a.status === "CONFIRMED").length, waitingHandoffs: handoffs.filter((h) => h.status === "WAITING").length,
      doctors: doctors.map((doctor) => { const s = slots.filter((x) => x.doctorId === doctor.id); return { doctor, booked: s.reduce((n, x) => n + x.bookedCount, 0), capacity: s.reduce((n, x) => n + x.capacity, 0), available: !unavailability.some((u) => u.doctorId === doctor.id && !u.start) }; }) });
  },
  async appointments(date, search = "") {
    const q = search.toLowerCase();
    return delay(appointments.filter((a) => a.date === date && (!q || a.patientName.toLowerCase().includes(q) || a.patientPhone.includes(q))));
  },
  async setAppointmentStatus(idv, status) {
    const a = appointments.find((x) => x.id === idv)!; a.status = status; return delay(a);
  },
  async walkIn(input) {
    const slot = slots.find((s) => s.id === input.slotId)!;
    if (slot.bookedCount >= slot.capacity) throw new Error("That window is full.");
    slot.bookedCount += 1;
    const a: Appointment = { id: id(), patientId: id(), patientName: input.patientName, patientPhone: input.patientPhone, doctorId: input.doctorId, doctorName: doctors.find((d) => d.id === input.doctorId)!.name, date: slot.date, windowLabel: slot.label, windowStart: slot.start, windowEnd: slot.end, windowCapacity: slot.capacity, expectedTimeNote: expectedNote(slot.start, slot.end, slot.capacity, slot.bookedCount), queuePosition: slot.bookedCount, status: "CONFIRMED", source: "WALK_IN" };
    appointments = [...appointments, a]; return delay(a);
  },
  async doctors() { return delay(doctors); },
  async schedule(doctorId) { return delay(schedules[doctorId] ?? []); },
  async saveSchedule(doctorId, windows, consultMins) { schedules[doctorId] = windows; const d = doctors.find((x) => x.id === doctorId); if (d) d.consultMins = consultMins; return delay(windows); },
  async slots(doctorId) { return delay(slots.filter((s) => s.doctorId === doctorId)); },
  async updateSlot(idv, patch) { const s = slots.find((x) => x.id === idv)!; Object.assign(s, patch); return delay(s); },
  async unavailability() { return delay(unavailability); },
  async previewUnavailability(input) {
    const affected = appointments.filter((a) => a.doctorId === input.doctorId && a.date === input.date && a.status !== "CANCELLED" && (!input.start || a.windowLabel.startsWith(input.start)));
    return delay({ affectedWindows: input.start ? 1 : 2, affectedAppointments: affected });
  },
  async createUnavailability(input) {
    const preview = await this.previewUnavailability(input);
    const u: Unavailability = { id: id(), doctorName: doctors.find((d) => d.id === input.doctorId)!.name, affectedAppointments: preview.affectedAppointments.length, ...input };
    unavailability = [u, ...unavailability]; return delay(u);
  },
  async deleteUnavailability(idv) { unavailability = unavailability.filter((u) => u.id !== idv); return delay(undefined); },
  async handoffs() { return delay(handoffs); },
  async handoffMessages(idv) { return delay(messages[idv] ?? []); },
  async replyHandoff(idv, body) {
    const m = { id: id(), direction: "OUT" as const, body, at: new Date().toISOString() };
    messages[idv] = [...(messages[idv] ?? []), m];
    const h = handoffs.find((x) => x.id === idv); if (h) { h.status = "IN_PROGRESS"; h.unread = 0; }
    return delay(m);
  },
  async resolveHandoff(idv) { const h = handoffs.find((x) => x.id === idv); if (h) h.status = "RESOLVED"; return delay(undefined); },
  async patients(search = "") { const q = search.toLowerCase(); return delay(patients.filter((p) => !q || p.name.toLowerCase().includes(q) || p.phone.includes(q))); },
  async patientHistory(idv) { return delay(appointments.filter((a) => a.patientId === idv)); },
  async clinic() { return delay(clinic); },
  async saveClinic(profile) { clinic = profile; return delay(clinic); },
};
