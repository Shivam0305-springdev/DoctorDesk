// Decorative page background: a faint dot grid and two slow-drifting emerald glows.
export function SiteBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-dot-grid absolute inset-0" />
      <div className="glow animate-drift absolute -top-40 -right-40 size-[44rem] opacity-70" />
      <div className="glow animate-drift-reverse absolute -bottom-56 -left-48 size-[40rem] opacity-50" />
    </div>
  );
}
