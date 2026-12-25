// Slot model mirrors Doctor-Desk backend exactly:
// - t_slot_windows.capacity is authoritative (patients per window).
// - t_clinic_master.slot_duration_mins (default 15) and
//   t_doctor_master.consult_mins (default 15, doctor overrides clinic)
//   express minutes per patient; capacity = floor(windowMinutes / consultMins).
// - BookingService derives perPatient = max(1, windowMins / capacity)
//   (integer division) and expected = start + perPatient * (queuePosition - 1),
//   stored as expected_time_note "Expected ~10:30 AM (subject to queue)".
export const toMinutes = (hhmm: string) => { const [h = 0, m = 0] = hhmm.split(":").map(Number); return h * 60 + m; };
export const windowMinutes = (start: string, end: string) => Math.max(0, toMinutes(end) - toMinutes(start));
export const perPatientMinutes = (start: string, end: string, capacity: number) =>
  Math.max(1, Math.floor(windowMinutes(start, end) / Math.max(1, capacity)));
export const capacityFor = (start: string, end: string, consultMins: number) =>
  Math.max(1, Math.floor(windowMinutes(start, end) / Math.max(1, consultMins)));
export const capacityPerHour = (consultMins: number) => Math.floor(60 / Math.max(1, consultMins));
export function formatTime(hhmm: string) {
  const mins = toMinutes(hhmm); const h24 = Math.floor(mins / 60) % 24; const m = mins % 60;
  const suffix = h24 >= 12 ? "PM" : "AM"; const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h}:${String(m).padStart(2, "0")} ${suffix}`;
}
export function expectedTime(start: string, end: string, capacity: number, queuePosition: number) {
  const mins = toMinutes(start) + perPatientMinutes(start, end, capacity) * Math.max(0, queuePosition - 1);
  return formatTime(`${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`);
}
export const expectedNote = (start: string, end: string, capacity: number, queuePosition: number) =>
  `Expected ~${expectedTime(start, end, capacity, queuePosition)} (subject to queue)`;
export const CONSULT_PRESETS = [5, 10, 15, 20, 30];
