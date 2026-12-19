import { formatCurrency } from "../../../utils/formatCurrency";

export default function FabricDetails({ fabric, category, canCustomize, onCustomize }) {
  if (!fabric) return null;

  const categoryName = category?.name || fabric.categories?.find((item) => item?.name)?.name;
  const description = fabric.description?.trim()
    || fabric.desc?.trim()
    || category?.description?.trim()
    || (categoryName
      ? `${fabric.name} is available for your ${categoryName.toLowerCase()} design. Choose it to see this fabric on the customizer.`
      : "A premium custom fabric, selected to bring your made-to-measure design to life.");

  return (
    <aside className="overflow-hidden border border-[#e7e3de] bg-[#f8f6f2]" aria-live="polite" aria-label="Selected fabric details">
      <div className="aspect-[5/4] overflow-hidden bg-[#f1eee8]">
        {fabric.image ? <img src={fabric.image} alt={fabric.name} className="size-full object-cover" /> : <div className="flex size-full items-center justify-center text-sm text-[#808080]">Fabric image unavailable</div>}
      </div>
      <div className="p-5 lg:p-6">
        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#8a8278]">Selected fabric</p>
        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl text-[#292723] lg:text-2xl">{fabric.name}</h3>
          <span className="shrink-0 pt-1 font-sans text-sm font-medium text-[#414141]">{formatCurrency(fabric.price)}</span>
        </div>
        {categoryName && <p className="mt-2 font-sans text-xs text-[#77736e]">For {categoryName}</p>}
        <p className="mt-4 font-sans text-sm leading-relaxed text-[#77736e]">{description}</p>

        <button
          type="button"
          onClick={onCustomize}
          disabled={!canCustomize}
          className="mt-6 flex min-h-12 w-full items-center justify-between bg-[#292723] px-4 font-sans text-sm font-medium text-white transition hover:bg-[#663f29] disabled:cursor-not-allowed disabled:bg-[#9b9690]"
        >
          <span>{canCustomize ? "Customize with this fabric" : "Customizer unavailable"}</span>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </button>
        {!canCustomize && <p className="mt-2 text-xs leading-relaxed text-[#77736e]">This fabric is not linked to a supported custom garment category.</p>}
      </div>
    </aside>
  );
}
