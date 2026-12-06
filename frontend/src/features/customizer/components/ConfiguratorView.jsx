import { useEffect, useMemo, useState } from "react";
import GarmentCanvas from "./GarmentCanvas.jsx";
import Accordion from "./Accordion.jsx";
import OptionThumb from "./OptionThumb.jsx";
import EmbroideryPanel from "./EmbroideryPanel.jsx";
import SectionHeading from "../../../components/common/SectionHeading";
import { TYPE } from "../../../components/common/typography";
import { formatCurrency } from "../../../utils/formatCurrency";
import { defaultFabricId, defaultSelections, getOptionState, resolveGarment, selectOption } from "../engine/configurationResolver.js";
import { getSections, groupFocusBox } from "../engine/previewFocus.js";
import { resolveImageSrc } from "../storage/assetStorage.js";
import Icon from "../ui/Icon.jsx";

const Check = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
);
const delta = (n) => (n ? `+${formatCurrency(n)}` : "");

const embroideryInitial = (template) => {
  const cfg = template.embroidery;
  if (!cfg) return null;
  return {
    text: "",
    fontId: cfg.fonts?.[0]?.id ?? null,
    threadColorId: cfg.threadColors?.[0]?.id ?? null,
  };
};

function FabricSwatch({ fabric, active, onPick }) {
  const tex = fabric.image || (fabric.texture ? resolveImageSrc(fabric.texture) : "");
  const tile = Math.max(0.05, Math.min(1, Number(fabric.tile) || 1));
  return (
    <button type="button" onClick={onPick} aria-pressed={active} className="group text-left">
      <span className={`relative block aspect-square overflow-hidden rounded-sm border transition ${active ? "border-ink ring-1 ring-ink" : "border-border group-hover:border-[#808080]"}`}
        style={{ backgroundColor: fabric.image ? "#fff" : fabric.color, backgroundImage: tex ? `url("${tex}")` : "none", backgroundSize: tex ? (fabric.image ? "contain" : `${tile * 100}% ${tile * 100}%`) : "none", backgroundRepeat: tex && !fabric.image ? "repeat" : "no-repeat", backgroundPosition: "center", backgroundBlendMode: fabric.image ? "normal" : "multiply" }}>
        {active && <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-ink text-cream"><Check /></span>}
      </span>
      <span className="mt-1.5 block font-sans text-sm leading-tight text-[#6b6b6b]">{fabric.name}</span>
      {fabric.priceDelta ? <span className="block font-sans text-xs text-[#808080]">{delta(fabric.priceDelta)}</span> : null}
    </button>
  );
}

export default function ConfiguratorView({ product, template, onAddToCart, actionLabel = "Add to cart", embedded = false }) {
  const sections = useMemo(() => getSections(template), [template]);
  const [selections, setSelections] = useState(() => defaultSelections(template));
  const [fabricId, setFabricId] = useState(() => defaultFabricId(template));
  const [collarFabricId, setCollarFabricId] = useState(null);
  const [nodeFabricIds, setNodeFabricIds] = useState({});
  const [buttonColor, setButtonColor] = useState("#292929");
  const [openId, setOpenId] = useState(() => sections[0]?.id ?? null);
  const [notices, setNotices] = useState([]);
  const [blocked, setBlocked] = useState("");
  const [zoom, setZoom] = useState(1.2);
  const [embroidery, setEmbroidery] = useState(() => embroideryInitial(template));

  const hasWaistcoatView = template.nodes.some((node) => node.view === "waistcoat");
  const hasFinalReview = template.productId === "custom-suit" && hasWaistcoatView;
  const views = template.viewMode === "paint-only"
    ? ["paint"]
    : ["product", "front", "back", ...(product.hasFlatView ? ["paint"] : []), ...(hasWaistcoatView ? ["waistcoat"] : []), ...(hasFinalReview ? ["final"] : [])];
  const [viewIndex, setViewIndex] = useState(0);
  const [paintSide, setPaintSide] = useState("front");

  useEffect(() => {
    template.groups.forEach((g) => g.options.forEach((o) => Object.values(o.updates || {}).forEach((u) => {
      if (u?.image) { const i = new Image(); i.src = resolveImageSrc(u.image); }
    })));
  }, [template]);

  const collarNodeFabricIds = useMemo(() => {
    if (collarFabricId === null) return {};

    return Object.fromEntries(
      template.nodes
        .filter((node) => node.id === "collar-front" || node.id === "collar-product")
        .map((node) => [node.id, collarFabricId])
    );
  }, [template.nodes, collarFabricId]);

  const resolvedNodeFabricIds = useMemo(
    () => ({ ...collarNodeFabricIds, ...nodeFabricIds }),
    [collarNodeFabricIds, nodeFabricIds]
  );

  const resolved = useMemo(
    () => resolveGarment(template, selections, { fabricId, nodeFabricIds: resolvedNodeFabricIds }),
    [template, selections, fabricId, resolvedNodeFabricIds]
  );

  const activeView = views[viewIndex] || "product";

  const embroideryAllowed = useMemo(() => {
    const cfg = template.embroidery;
    if (!cfg) return false;
    if (cfg.requiresGroup) {
      const selectedId = resolved.selections[cfg.requiresGroup];
      if (!selectedId) return false;
      if (cfg.hideForOptionIds?.includes(selectedId)) return false;
    }
    return true;
  }, [template.embroidery, resolved.selections]);

  const embroideryActive = !!(embroideryAllowed && embroidery?.text && embroidery.text.trim().length > 0);
  const embroideryPrice = embroideryActive ? (Number(template.embroidery?.price) || 0) : 0;

  const configuredNodes = useMemo(() => {
    const coatStyle = resolved.selections["coat-style"];
    const buttonStyle = coatStyle === "notch" ? "single" : "double";
    const selectedButtonOption = resolved.selections[coatStyle === "notch" ? "single-button-count" : "double-button-count"];
    const buttonCount = selectedButtonOption?.includes("6") ? 6
      : selectedButtonOption?.includes("4") ? 4
        : selectedButtonOption?.includes("2") ? 2 : 1;
    const buttonOptionsVisible = coatStyle === "notch" || coatStyle === "shawl";
    const filtered = resolved.nodes
      .filter(n => !n.svgButton || (buttonOptionsVisible && n.buttonStyle === buttonStyle && n.buttonSlot <= buttonCount))
      .map(n => n.svgButton ? { ...n, buttonColor } : n);
    if (!embroideryActive) return filtered;
    const cfg = template.embroidery;
    const font = cfg.fonts.find(f => f.id === embroidery.fontId) ?? cfg.fonts[0];
    const color = cfg.threadColors.find(c => c.id === embroidery.threadColorId) ?? cfg.threadColors[0];
    const targets = new Set(cfg.targetNodeIds ?? []);
    return filtered.map(n => targets.has(n.id) ? {
      ...n,
      embroidery: {
        text: embroidery.text,
        fontFamily: font.family,
        fontStyle: font.style,
        fontWeight: font.weight,
        color: color.color,
        anchorY: 60,
      },
    } : n);
  }, [resolved.nodes, resolved.selections, buttonColor, embroideryActive, embroidery, template.embroidery]);

  const finalPreview = useMemo(() => {
    const frontNodes = configuredNodes.filter((node) => (node.view || "front") === "front");
    const waistcoatNodes = configuredNodes.filter((node) => node.view === "waistcoat" && node.visible);
    const hasWaistcoat = waistcoatNodes.some((node) => node.id === "waistcoat-single" || node.id === "waistcoat-double");
    const canvas = {
      width: template.canvas.width * (hasWaistcoat ? 2 : 1),
      height: template.canvas.height,
    };
    const frontScene = frontNodes.map((node) => ({
      ...node,
      view: "final",
      fabricCanvasW: template.canvas.width,
      fabricSpaceX: node.x,
      fabricSpaceY: node.y,
    }));
    const waistcoatScene = hasWaistcoat ? waistcoatNodes.map((node) => ({
      ...node,
      x: node.x + template.canvas.width,
      view: "final",
      fabricCanvasW: template.canvas.width,
      fabricSpaceX: node.x,
      fabricSpaceY: node.y,
    })) : [];
    return { canvas, nodes: [...frontScene, ...waistcoatScene], hasWaistcoat };
  }, [configuredNodes, template.canvas]);

  const displayNodes = useMemo(() => activeView === "final"
    ? finalPreview.nodes
    : configuredNodes.filter((node) =>
        (node.view || "front") === activeView &&
        (activeView !== "paint" || !node.paintSide || node.paintSide === paintSide)
      ), [activeView, configuredNodes, finalPreview.nodes, paintSide]);

  const visibleSections = useMemo(() => {
    const coatStyle = resolved.selections["coat-style"];
    return sections.filter(s =>
      (!s.views || s.views.includes(activeView)) &&
      (s.id !== "pocket-customization" || coatStyle === "notch" || coatStyle === "shawl" || coatStyle === "mandarin") &&
      (!(s.id === "button-count" || s.id === "button-color") || coatStyle === "notch" || coatStyle === "shawl")
    );
  }, [sections, activeView, resolved.selections]);

  const price = product.basePrice + resolved.priceDelta + embroideryPrice;
  const focus = useMemo(() => {
    const base = defaultSelections(template);
    return Object.fromEntries(template.groups.map((g) => [g.id, groupFocusBox(template, g, base)]));
  }, [template]);

  const choose = (groupId, optionId) => {
    const r = selectOption(template, selections, groupId, optionId);
    setBlocked(r.blocked?.message ?? "");
    setNotices(r.notices);
    if (!r.blocked) setSelections(r.selections);
  };

  const reset = () => {
    setSelections(defaultSelections(template));
    setFabricId(defaultFabricId(template));
    setCollarFabricId(null);
    setNodeFabricIds({});
    setButtonColor("#292929");
    setNotices([]);
    setBlocked("");
    setZoom(1.2);
    setViewIndex(0);
    if (template.embroidery) setEmbroidery(embroideryInitial(template));
  };

  const selectedName = (g) => g.options.find((o) => o.id === resolved.selections[g.id])?.name ?? "";
  const ratio = template.canvas.width / template.canvas.height;

  const renderGroup = (g, showLabel) => {
    if (g.dependsOn && !Object.values(resolved.selections).includes(g.dependsOn)) return null;

    const f = focus[g.id];
    return (
      <div key={g.id} className={showLabel ? "mt-5 first:mt-0" : ""}>
        {showLabel && <p className={`mb-2 ${TYPE.label}`}>{g.name}</p>}

        <div className={f ? "grid grid-cols-3 gap-2 sm:grid-cols-4" : "flex flex-wrap gap-2"}>
          {g.options.map((o) => {
            const active = resolved.selections[g.id] === o.id;
            const st = getOptionState(template, selections, g.id, o.id);
            const tone = active ? "border-ink ring-1 ring-ink" : st.disabled ? "border-border opacity-40" : "border-border hover:border-[#808080]";
            return f ? (
              <button key={o.id} type="button" onClick={() => choose(g.id, o.id)} aria-pressed={active} title={st.disabled ? st.reason : st.hint} className={`relative rounded-sm border bg-white p-1 text-left transition ${tone}`}>
                <OptionThumb template={template} selections={selections} groupId={g.id} optionId={o.id} fabricId={fabricId} focus={f} view={activeView} paintSide={paintSide} />
                {active && <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-ink text-cream"><Check /></span>}
                <span className="mt-1 block truncate font-sans text-[11px] leading-tight text-[#6b6b6b]">{o.name}</span>
                {o.priceDelta ? <span className="block font-sans text-[9px] text-[#808080]">{delta(o.priceDelta)}</span> : null}
              </button>
            ) : (
              <button key={o.id} type="button" onClick={() => choose(g.id, o.id)} aria-pressed={active} title={st.disabled ? st.reason : st.hint} className={`min-w-12 rounded-sm border px-2 py-1.5 font-sans text-xs transition ${active ? "border-ink bg-ink text-cream" : `${tone} text-[#6b6b6b]`}`}>
                {o.name}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const items = visibleSections.map((s) => {
    if (s.kind === "fabric") {
      return {
        id: s.id, title: s.title, value: resolved.fabric?.name ?? "",
        content: (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {template.fabrics?.map((f) => <FabricSwatch key={f.id} fabric={f} active={resolved.fabric?.id === f.id} onPick={() => setFabricId(f.id)} />)}
          </div>
        ),
      };
    }

    if (s.kind === "collar-fabric") {
      const selectedCollarFabricId = collarFabricId ?? fabricId;
      const selectedCollarFabric = template.fabrics?.find((f) => f.id === selectedCollarFabricId);

      return {
        id: s.id,
        title: s.title,
        value: selectedCollarFabric?.name ?? "",
        content: (
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-sans text-xs text-[#808080]">
                {collarFabricId === null ? "Using Shirt Fabric" : "Independent Collar Fabric"}
              </span>
              {collarFabricId !== null && (
                <button
                  type="button"
                  onClick={() => setCollarFabricId(null)}
                  className="font-sans text-xs underline underline-offset-4 hover:text-ink"
                >
                  Use Shirt Fabric
                </button>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {template.fabrics?.map((f) => (
                <FabricSwatch
                  key={f.id}
                  fabric={f}
                  active={selectedCollarFabricId === f.id}
                  onPick={() => setCollarFabricId(f.id)}
                />
              ))}
            </div>
          </div>
        ),
      };
    }

    if (s.kind === "node-fabric") {
      const nodeIds = s.nodeIds ?? [s.nodeId];
      const selectedNodeFabricId = nodeIds.map((id) => nodeFabricIds[id]).find(Boolean) ?? fabricId;
      const selectedNodeFabric = template.fabrics?.find((f) => f.id === selectedNodeFabricId);
      const usesSuitFabric = nodeIds.every((id) => nodeFabricIds[id] == null);

      return {
        id: s.id,
        title: s.title,
        value: selectedNodeFabric?.name ?? "",
        content: (
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-sans text-xs text-[#808080]">
                {usesSuitFabric ? "Using Suit Fabric" : "Independent Layer Fabric"}
              </span>
              {!usesSuitFabric && (
                <button
                  type="button"
                  onClick={() => setNodeFabricIds((current) => {
                    const next = { ...current };
                    nodeIds.forEach((id) => delete next[id]);
                    return next;
                  })}
                  className="font-sans text-xs underline underline-offset-4 hover:text-ink"
                >
                  Use Suit Fabric
                </button>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {template.fabrics?.map((f) => (
                <FabricSwatch
                  key={f.id}
                  fabric={f}
                  active={selectedNodeFabricId === f.id}
                  onPick={() => setNodeFabricIds((current) => ({
                    ...current,
                    ...Object.fromEntries(nodeIds.map((id) => [id, f.id])),
                  }))}
                />
              ))}
            </div>
          </div>
        ),
      };
    }

    if (s.kind === "node-variants") {
      const node = template.nodes.find(n => n.id === s.nodeId);
      if (!node) return null;
      const selectedVariantId = selections[s.nodeId];
      const activeVariant = node.imageVariants.find(v => v.id === selectedVariantId);

      return {
        id: s.id,
        title: s.title,
        value: activeVariant ? activeVariant.name : "Default",
        content: (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            <button
              onClick={() => setSelections(p => ({ ...p, [s.nodeId]: null }))}
              className={`relative rounded-sm border bg-white p-1.5 text-left transition ${!selectedVariantId ? "border-ink ring-1 ring-ink" : "border-border hover:border-[#808080]"}`}
            >
              <div className="flex aspect-square w-full items-center justify-center bg-gray-50 text-[10px] text-gray-400">Original</div>
              <span className="mt-1 block font-sans text-xs leading-tight text-[#6b6b6b]">Default</span>
              {!selectedVariantId && <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-ink text-cream"><Check /></span>}
            </button>
            {node.imageVariants.map(v => (
              <button
                key={v.id}
                onClick={() => setSelections(p => ({ ...p, [s.nodeId]: v.id }))}
                className={`relative rounded-sm border bg-white p-1.5 text-left transition ${selectedVariantId === v.id ? "border-ink ring-1 ring-ink" : "border-border hover:border-[#808080]"}`}
              >
                <img src={resolveImageSrc(v.image)} className="aspect-square w-full object-contain" />
                {selectedVariantId === v.id && <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-ink text-cream"><Check /></span>}
                <span className="mt-1 block font-sans text-xs leading-tight text-[#6b6b6b]">{v.name}</span>
              </button>
            ))}
          </div>
        ),
      };
    }

    if (s.kind === "embroidery") {
      if (!embroideryAllowed || !embroidery || !template.embroidery) return null;
      return {
        id: s.id,
        title: s.title,
        value: embroideryActive ? `"${embroidery.text}"` : "",
        content: (
          <EmbroideryPanel
            config={template.embroidery}
            state={embroidery}
            onChange={setEmbroidery}
          />
        ),
      };
    }

    const groups = (s.groupIds ?? []).map((id) => template.groups.find((g) => g.id === id)).filter(Boolean);
    const hasButtonOptions = s.id === "coat-customization" && ["notch", "shawl"].includes(resolved.selections["coat-style"]);
    const colors = ["#292929", "#b8944b", "#c7c7c7", "#f1eee7", "#7b2532", "#243a62"];
    return {
      id: s.id,
      title: s.title,
      value: groups.map(selectedName).join(" · "),
      content: (
        <>
          {groups.map((g) => renderGroup(g, groups.length > 1))}
          {hasButtonOptions && (
            <div className="mt-5 border-t border-border pt-4">
              <p className={`mb-2 ${TYPE.label}`}>Button Color</p>
              <div className="flex flex-wrap items-center gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Button color ${color}`}
                    aria-pressed={buttonColor.toLowerCase() === color}
                    onClick={() => setButtonColor(color)}
                    className={`size-8 rounded-full border ${buttonColor.toLowerCase() === color ? "border-ink ring-2 ring-ink ring-offset-2" : "border-border"}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
                <label className="flex items-center gap-2 font-sans text-xs text-[#6b6b6b]">
                  Custom
                  <input type="color" value={buttonColor} onChange={(event) => setButtonColor(event.target.value)} className="h-9 w-10 cursor-pointer rounded border border-border bg-white p-0.5" />
                </label>
              </div>
            </div>
          )}
        </>
      ),
    };
  }).filter(Boolean);

  return (
    <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-var(--header-h))] lg:overflow-hidden bg-white">
      <div className="relative lg:w-[45%] xl:w-[50%] h-[50vh] lg:h-full bg-[#f1f1ef] flex flex-col overflow-hidden shrink-0">
        <div className="absolute right-4 top-4 z-20 flex items-center gap-1 rounded-full border border-border bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-sm lg:right-8 lg:top-8">
          <button className="p-1.5 text-[#6b6b6b] transition hover:scale-110 hover:text-ink active:scale-95" onClick={() => setZoom(z => Math.max(0.5, +(z - 0.2).toFixed(1)))}><Icon name="minus" /></button>
          <button className="min-w-12 text-center font-sans text-xs font-semibold text-[#6b6b6b] transition hover:text-ink" onClick={() => setZoom(1.2)}>{Math.round(zoom * 100)}%</button>
          <button className="p-1.5 text-[#6b6b6b] transition hover:scale-110 hover:text-ink active:scale-95" onClick={() => setZoom(z => Math.min(2.5, +(z + 0.2).toFixed(1)))}><Icon name="plus" /></button>
        </div>

        {activeView === "paint" && (
          <div className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full border border-border bg-white/90 p-1 shadow-md backdrop-blur-sm lg:left-8 lg:top-8" aria-label="Paint view controls">
            {template.viewMode === "paint-only" && <span className="pl-2 font-sans text-[10px] font-semibold uppercase tracking-wide text-ink">Paint View</span>}
            <div className="flex items-center gap-1">
              {["front", "back"].map((side) => (
                <button key={side} type="button" onClick={() => setPaintSide(side)} aria-pressed={paintSide === side} className={`rounded-full px-3 py-1.5 font-sans text-xs font-semibold capitalize transition ${paintSide === side ? "bg-ink text-cream" : "text-[#6b6b6b] hover:text-ink"}`}>
                  {side}
                </button>
              ))}
            </div>
          </div>
        )}

        {views.length > 1 && (
          <>
            <button
              onClick={() => setViewIndex(v => Math.max(0, v - 1))}
              className={`absolute left-4 top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white shadow-sm transition hover:scale-105 hover:border-ink lg:left-8 ${viewIndex === 0 ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b6b6b" strokeWidth="1.5"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button
              onClick={() => setViewIndex(v => Math.min(views.length - 1, v + 1))}
              className={`absolute right-4 top-1/2 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white shadow-sm transition hover:scale-105 hover:border-ink lg:right-8 ${viewIndex === views.length - 1 ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b6b6b" strokeWidth="1.5"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </>
        )}

        <div className="flex flex-1 items-center justify-center p-4 sm:p-8 lg:p-12 overflow-hidden">
          <div
            className={`w-full transition-transform duration-300 ease-in-out ${activeView === "final" && finalPreview.hasWaistcoat ? "max-w-[840px]" : "max-w-[280px] sm:max-w-[350px] lg:max-w-[420px]"}`}
            style={{ transform: `scale(${zoom})` }}
          >
            {activeView === "final" && finalPreview.hasWaistcoat && (
              <div className="mb-2 grid grid-cols-2 text-center font-sans text-[10px] font-semibold uppercase tracking-wide text-[#6b6b6b] sm:text-xs">
                <span>Front Suit</span>
                <span>Waistcoat</span>
              </div>
            )}
            <GarmentCanvas
              canvas={activeView === "final" ? finalPreview.canvas : template.canvas}
              nodes={displayNodes}
              className="w-full h-auto drop-shadow-xl"
            />
          </div>
        </div>
      </div>

      <div className="lg:w-[55%] xl:w-[50%] lg:h-full flex flex-col bg-white">
        <div className="flex-1 overflow-y-auto px-5 pt-8 sm:px-10 lg:px-12 lg:pt-10 pb-8">
          <SectionHeading align="left" title={product.name} subtitle={product.description} />

          {activeView === "final" ? (
            <div className="mt-6 rounded-sm border border-border bg-[#faf9f6] p-4">
              <h2 className="font-sans text-sm font-semibold uppercase tracking-wide text-ink">Final design review</h2>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#6b6b6b]">
                Review your selected suit fabric, coat details and trouser style before placing the order.
                {finalPreview.hasWaistcoat ? " Your selected waistcoat is included in the preview." : " No waistcoat is selected."}
              </p>
              <p className="mt-3 font-sans text-xs text-[#808080]">Use the left and right arrows to return and change any selection.</p>
            </div>
          ) : (
            <div className="mt-6">
              <Accordion items={items} openId={openId} onToggle={setOpenId} />
            </div>
          )}

          {activeView !== "final" && (blocked || notices.length > 0) && (
            <div role="status" className={`mt-6 rounded-sm border px-4 py-3 font-sans text-sm leading-relaxed ${blocked ? "border-danger/50 text-danger" : "border-border text-[#808080]"}`}>
              {blocked || notices.map((n) => <p key={n}>{n}</p>)}
            </div>
          )}

          {activeView !== "final" && <button type="button" onClick={reset} className="mt-6 font-sans text-xs uppercase tracking-wide text-[#808080] underline underline-offset-4 hover:text-ink">Reset all choices</button>}
        </div>

        <div className="shrink-0 border-t border-border bg-white px-5 py-4 sm:px-10 lg:px-12 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className={TYPE.label}>Total</p>
              <p className={TYPE.bold} aria-live="polite">{formatCurrency(price)}</p>
              {embroideryActive && (
                <p className="font-sans text-[10px] text-[#808080]">incl. +{formatCurrency(embroideryPrice)} embroidery</p>
              )}
            </div>
            {onAddToCart ? (
              <button
                type="button"
                onClick={() => {
                  if (hasFinalReview && activeView !== "final") {
                    setViewIndex(views.indexOf("final"));
                    return;
                  }
                  onAddToCart({
                    selections: resolved.selections,
                    fabricId: resolved.fabric?.id ?? null,
                    collarFabricId,
                    nodeFabricIds,
                    resolved,
                    previewNodes: displayNodes,
                    previewCanvas: activeView === "final" ? finalPreview.canvas : template.canvas,
                    view: activeView,
                    paintSide,
                    buttonColor,
                    price,
                    embroidery: embroideryActive ? { ...embroidery, price: Number(template.embroidery.price) || 0 } : null,
                  });
                }}
                className="w-full max-w-[200px] rounded-sm bg-ink py-3 font-sans text-sm font-semibold uppercase tracking-wide text-cream transition hover:bg-ink-3"
              >
                {hasFinalReview ? (activeView === "final" ? "Place Order" : "Review Final Design") : actionLabel}
              </button>
            ) : <span className={TYPE.label}>Preview only</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
