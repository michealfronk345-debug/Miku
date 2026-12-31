export function SkyBackdrop() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-sky-deep via-sky to-sky"
      aria-hidden="true"
    >
      <div className="absolute top-[22%] -left-40 size-72 rounded-full bg-paper/85 shadow-[0_0_80px_30px_rgb(255_255_255/0.35)] md:-left-28" />
      <div className="sky-snow absolute inset-0" />
    </div>
  )
}
