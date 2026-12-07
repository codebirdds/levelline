export default function CustomizerCanvasLoader({ label = "Preparing your design" }) {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center overflow-hidden bg-[#f4f2ee]/84 px-4 backdrop-blur-[20px]" role="status" aria-live="polite" aria-label={label}>
      <div className="relative flex w-[min(290px,90%)] flex-col items-center overflow-hidden rounded-2xl border border-white/90 bg-[linear-gradient(145deg,rgba(255,255,255,.97),rgba(250,248,244,.94))] px-7 pb-7 pt-6 shadow-[0_18px_60px_rgba(47,39,26,.14)]">
        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#d7b46c]/80 to-transparent" />
        <div className="absolute -right-10 -top-12 size-28 rounded-full bg-[#f0b66a]/10 blur-2xl" />

        <div className="relative grid size-[74px] place-items-center" aria-hidden="true">
          <svg viewBox="0 0 72 72" className="absolute inset-0 size-full">
            <circle cx="36" cy="36" r="29" stroke="#e9e3d8" strokeWidth="1.5" />
            <circle cx="36" cy="36" r="25" stroke="#d7cdbc" strokeWidth="1.2" strokeDasharray="1.5 5.7" className="origin-center motion-safe:animate-[customizer-stitch-spin_10s_linear_infinite] motion-reduce:animate-none" />
            <g className="motion-safe:animate-[customizer-stitch-spin_2.8s_linear_infinite] motion-reduce:animate-none" style={{ transformBox: "view-box", transformOrigin: "center" }}>
              <circle cx="36" cy="7" r="3.5" fill="#e28a25" />
            </g>
          </svg>
          <div className="relative grid size-12 place-items-center rounded-full bg-[#f8f5ef] shadow-[inset_0_1px_4px_rgba(83,65,35,.12)]">
            <svg viewBox="0 0 32 32" className="size-7" fill="none" aria-hidden="true">
              <path d="M9 8.5h14l-2.2 3.2 2.2 3.1H9l2.2-3.1L9 8.5Z" stroke="#a88a54" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M9 17.2h14l-2.2 3.1 2.2 3.2H9l2.2-3.2L9 17.2Z" stroke="#a88a54" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M13 13.3v4.9m6-4.9v4.9" stroke="#c8a35f" strokeWidth="1.2" />
              <path d="M16 4.8v3.1m0 16.2v3.1" stroke="#e28a25" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <p className="mt-5 font-sans text-[9px] font-semibold uppercase tracking-[.24em] text-[#a08759]">Levelline · Made to measure</p>
        <p className="mt-2 text-center font-sans text-sm font-medium tracking-[.01em] text-[#292723]">{label}</p>
        <p className="mt-1.5 font-sans text-[11px] text-[#8a857c]">Matching the weave to your design</p>

        <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
          {[0, 1, 2, 3].map((dot) => (
            <span key={dot} className="h-1 w-5 origin-center rounded-full bg-[#e6e0d5] motion-safe:animate-[customizer-stitch-pulse_1.2s_ease-in-out_infinite] motion-reduce:animate-none" style={{ animationDelay: `${dot * 130}ms` }} />
          ))}
        </div>
      </div>
      <style>{`@keyframes customizer-stitch-spin { to { transform:rotate(360deg); } } @keyframes customizer-stitch-pulse { 0%,100% { background-color:#e6e0d5; transform:scaleX(.72); } 45% { background-color:#df9a46; transform:scaleX(1); } }`}</style>
    </div>
  );
}
