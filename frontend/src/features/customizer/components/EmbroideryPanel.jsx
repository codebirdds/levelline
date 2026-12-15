import { btnCls } from "../ui/controls";

const Check = () => (
  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l5 5 9-10" />
  </svg>
);

export default function EmbroideryPanel({ config, state, onChange }) {
  if (!config || !state) return null;
  const set = (patch) => onChange({ ...state, ...patch });

  return (
    <div className="space-y-4 font-sans text-[11px]">
      <div>
        <label className="mb-1 block text-[11px] font-medium text-[#6b6b6b]">
          Add Embroidery <span className="text-[#808080]">(+${config.price})</span>
        </label>
        <div className="relative">
          <input
            type="text"
            className="w-full rounded-sm border border-border bg-white px-2.5 py-1.5 text-sm text-ink placeholder:text-[#999] focus:border-ink focus:outline-none"
            placeholder="Type your initials or name"
            value={state.text}
            maxLength={config.maxLength || 15}
            onChange={(e) => set({ text: e.target.value })}
          />
          {state.text && (
            <button
              type="button"
              onClick={() => set({ text: "" })}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#999] hover:text-ink"
              aria-label="Clear text"
            >×</button>
          )}
        </div>
        {state.text && (
          <p className="mt-1 text-[10px] text-[#808080]">
            {state.text.length}/{config.maxLength || 15} characters · renders on the pocket
          </p>
        )}
      </div>

      <div>
        <p className="mb-2 text-[11px] font-medium text-[#6b6b6b]">Font:</p>
        <div className="grid grid-cols-2 gap-2">
          {config.fonts.map((f) => {
            const active = f.id === state.fontId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => set({ fontId: f.id })}
                className={`flex items-center gap-2 rounded-sm border bg-white px-2 py-1.5 text-left transition ${active ? "border-ink ring-1 ring-ink" : "border-border hover:border-[#808080]"}`}
              >
                <span className={`flex size-4 shrink-0 items-center justify-center rounded-sm border ${active ? "border-ink bg-ink text-cream" : "border-border"}`}>
                  {active && <Check />}
                </span>
                <span
                  className="truncate text-lg leading-none text-ink"
                  style={{ fontFamily: f.family, fontStyle: f.style, fontWeight: f.weight }}
                >
                  ABC
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2 text-[11px] font-medium text-[#6b6b6b]">Thread Color:</p>
        <div className="grid grid-cols-8 gap-1.5">
          {config.threadColors.map((c) => {
            const active = c.id === state.threadColorId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => set({ threadColorId: c.id })}
                title={c.name}
                aria-pressed={active}
                className={`relative aspect-square rounded-sm border-2 transition ${active ? "border-[#c0392b]" : "border-transparent hover:border-[#999]"}`}
                style={{ backgroundColor: c.color }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}