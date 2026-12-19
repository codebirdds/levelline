import { formatCurrency } from "../../../utils/formatCurrency";

export default function FabricCard({ fabric, active, onSelect }) {
  return (
    <button type="button" onClick={onSelect} aria-pressed={active} className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#663f29]">
      <div className={`relative aspect-square overflow-hidden bg-[#f5f1e9] ${active ? "ring-2 ring-inset ring-[#663f29]" : ""}`}>
        {fabric.image ? (
          <img src={fabric.image} alt={fabric.name} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <span className="flex size-full items-center justify-center font-sans text-xs text-[#808080]">Fabric image unavailable</span>
        )}
        {active && <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-full bg-white text-[#663f29] shadow-sm" aria-label="Selected">
          <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8" /></svg>
        </span>}
      </div>
      <div className={`mt-2 flex min-h-12 items-center justify-between gap-2 border px-3 py-2 transition ${active ? "border-[#663f29] bg-[#f5f1e9]" : "border-[#e7e3de] bg-white group-hover:border-[#663f29]/50"}`}>
        <span className="min-w-0 truncate font-sans text-sm text-[#414141]">{fabric.name}</span>
        <span className="shrink-0 font-sans text-xs text-[#77736e]">{formatCurrency(fabric.price)}</span>
      </div>
    </button>
  );
}
