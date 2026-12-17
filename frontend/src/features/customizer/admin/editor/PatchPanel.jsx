import { ImageField, NumField } from "../../ui/Fields.jsx";
import { btnCls, iconBtn, inputCls, labelCls } from "../../ui/controls";
import { touchesImage, UPDATE_TYPES, retypeUpdate } from "../../engine/patchMerger.js";
import { getPocketLayoutKey } from "../../engine/configurationResolver.js";
import { setButtonLayoutUpdate, setLapelLayoutUpdate, setLapelPaintLayoutUpdate, setPocketLayoutUpdate, setUpdateType, updateOption } from "./editorUtils.js";
import Icon from "../../ui/Icon.jsx";

const HELP = {
  none: "No changes yet. Editing geometry, layer or visibility creates a position patch for this option.",
  image: "Replaces the image only. Geometry is preserved from the baseline.",
  position: "Changes geometry/visibility/layer only. The image is preserved. Only differences are saved.",
  both: "Replaces the image AND changes geometry. Only differences are saved.",
};

export default function PatchPanel({ draft, target, baseline, resolved, selectedId, onSelect, edit, applyLayout, applyImage }) {
  const group = draft.groups.find((g) => g.id === target.groupId);
  const option = group?.options.find((o) => o.id === target.optionId);
  if (!option) return null;
  const updates = option.updates || {};
  const node = draft.nodes.find((n) => n.id === selectedId);
  const selectedNodeLocked = !!node && (option.lockedNodeIds?.includes(node.id) ?? false);
  const eff = node && resolved.nodes.find((n) => n.id === node.id);
  const base = node && baseline.nodes.find((n) => n.id === node.id);
  const buttonLapelGroupId = node?.buttonStyle === "single" ? "lapel-notch" : "lapel-shawl";
  const buttonCountGroupId = node?.buttonStyle === "single" ? "single-button-count" : "double-button-count";
  const selectedLapelOptionId = resolved.selections?.[buttonLapelGroupId];
  const selectedCountOptionId = resolved.selections?.[buttonCountGroupId];
  const buttonLapelGroup = draft.groups.find((item) => item.id === buttonLapelGroupId);
  const buttonLapelOption = buttonLapelGroup?.options.find((item) => item.id === selectedLapelOptionId);
  const buttonCountOption = draft.groups.find((item) => item.id === buttonCountGroupId)?.options.find((item) => item.id === selectedCountOptionId);
  const buttonLayoutUpdate = node?.svgButton && buttonLapelOption?.buttonLayouts?.[selectedCountOptionId]?.[node.id];
  const paintLapelGroupId = group.id === "lapel-notch" || group.id === "lapel-shawl"
    ? group.id
    : resolved.selections?.["coat-style"] === "notch" ? "lapel-notch"
      : resolved.selections?.["coat-style"] === "shawl" ? "lapel-shawl" : null;
  const paintLapelOptionId = group.id === paintLapelGroupId ? option.id : resolved.selections?.[paintLapelGroupId];
  const paintFitOptionId = resolved.selections?.["paint-style"];
  const paintLapelOption = draft.groups.find((item) => item.id === paintLapelGroupId)
    ?.options.find((item) => item.id === paintLapelOptionId);
  const legacyPaintOption = draft.groups.find((item) => item.id === "paint-style")
    ?.options.find((item) => item.id === paintFitOptionId);
  const isLapelPaintNode = (nodeId) => !!paintLapelGroupId
    && ["paint-style", "lapel-notch", "lapel-shawl"].includes(group.id)
    && (nodeId?.startsWith("pants-") || nodeId?.startsWith("paint-model-"));
  const lapelPaintUpdateFor = (nodeId) => paintLapelOption?.paintLayouts?.[paintFitOptionId]?.[nodeId]
    || legacyPaintOption?.lapelLayouts?.[`${paintLapelGroupId}:${paintLapelOptionId}`]?.[nodeId];
  const groupEditsButtonLayouts = ["coat-style", "lapel-notch", "lapel-shawl", "single-button-count", "double-button-count"].includes(group.id);
  const buttonPositionEditing = !!node?.svgButton && groupEditsButtonLayouts;
  const pocketLapelKey = getPocketLayoutKey(resolved.selections);
  const shirtPocketLayoutNode = group.id === "pocket-style"
    && ["pocket-front", "pocket-product", "body-front", "body-product"].includes(node?.id);
  const pocketLayoutUpdate = (node?.pocketLayer || shirtPocketLayoutNode)
    && pocketLapelKey && option.pocketLayouts?.[pocketLapelKey]?.[node.id];
  const upd = node
    ? isLapelPaintNode(node.id)
      ? lapelPaintUpdateFor(node.id)
      : (group.id === "pocket-style" && pocketLayoutUpdate?.image !== undefined ? pocketLayoutUpdate : updates[node.id])
    : null;
  const type = upd?.type ?? "none";
  const pocketLayoutLabel = resolved.selections?.["collar-style"]
    ? draft.groups.find((item) => item.id === "collar-style")?.options.find((item) => item.id === resolved.selections["collar-style"])?.name || "the selected collar"
    : resolved.selections?.["coat-style"] === "mandarin"
    ? "Mandarin style"
    : resolved.selections?.[resolved.selections?.["coat-style"] === "notch" ? "lapel-notch" : "lapel-shawl"] || "the selected lapel";
  const pocketPositionEditing = !!(node?.pocketLayer || shirtPocketLayoutNode)
    && ["coat-pocket-style", "pocket-style"].includes(group.id)
    && !(group.id === "pocket-style" && option.id === "no-pocket");
  const setType = (nodeId, t) => edit((d) => {
    if (!isLapelPaintNode(nodeId)) return setUpdateType(d, group.id, option.id, nodeId, t);
    const currentLapelOption = d.groups.find((item) => item.id === paintLapelGroupId)
      ?.options.find((item) => item.id === paintLapelOptionId);
    const currentPaintOption = d.groups.find((item) => item.id === "paint-style")
      ?.options.find((item) => item.id === paintFitOptionId);
    const legacyLayout = currentPaintOption?.lapelLayouts?.[`${paintLapelGroupId}:${paintLapelOptionId}`];
    const current = currentLapelOption?.paintLayouts?.[paintFitOptionId]?.[nodeId] || legacyLayout?.[nodeId] || {};
    let next = setLapelPaintLayoutUpdate(d, paintLapelGroupId, paintLapelOptionId, paintFitOptionId, nodeId, retypeUpdate(current, t));
    if (legacyLayout?.[nodeId]) {
      next = setLapelLayoutUpdate(next, "paint-style", paintFitOptionId, `${paintLapelGroupId}:${paintLapelOptionId}`, nodeId, null);
    }
    return next;
  });

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="space-y-3 border-b border-ink-4 p-3">
        <p className={`${labelCls} mb-0`}>Patch  {group.name}</p>
        {["lapel-notch", "lapel-shawl"].includes(group.id) && <p className="rounded-sm border border-ink-4 bg-ink px-2 py-2 font-sans text-xs leading-relaxed text-subtle">Front View Pants position and size are saved for this lapel and the selected trouser fit, and stay consistent across pocket styles. Select the coat node below to adjust the lapel image.</p>}
        {group.name?.toLowerCase().includes("trouser") && <p className="rounded-sm border border-gold/40 bg-ink px-2 py-2 font-sans text-xs leading-relaxed text-gold">Trouser coordinates are saved for this fit and the selected lapel option. Choose a lapel above, then adjust Front View Pants; each lapel option keeps its own placement.</p>}
        {group.id === "paint-style" && <p className="rounded-sm border border-ink-4 bg-ink px-2 py-2 font-sans text-xs leading-relaxed text-subtle">The selected fit controls the trouser artwork. Front View Pants placement is stored on the selected lapel, separately for each fit.</p>}
        {group.id === "waistcoat-style" && <p className="rounded-sm border border-ink-4 bg-ink px-2 py-2 font-sans text-xs leading-relaxed text-subtle">Single and Double images are edited separately. Select one waistcoat option, then drag or resize only its image.</p>}
        <p className="rounded-sm border border-ink-4 bg-ink px-2 py-2 font-sans text-xs leading-relaxed text-subtle">Use the lock beside a node below to keep it fixed for this option only.</p>
        {["single-button-count", "double-button-count"].includes(group.id) && <p className="rounded-sm border border-ink-4 bg-ink px-2 py-2 font-sans text-xs leading-relaxed text-subtle">Button positions are saved for the selected lapel and button count. Pick the lapel option you want first, then choose a count and adjust each visible button.</p>}
        {["lapel-notch", "lapel-shawl"].includes(group.id) && <p className="rounded-sm border border-ink-4 bg-ink px-2 py-2 font-sans text-xs leading-relaxed text-subtle">Each lapel option keeps its own button positions. Choose a button count, then drag the visible buttons to fit this lapel.</p>}
        <div className="grid grid-cols-[1fr_6.5rem] gap-2">
          <label><span className={labelCls}>Option name</span>
            <input className={inputCls} value={option.name} onChange={(e) => edit((d) => updateOption(d, group.id, option.id, { name: e.target.value }))} /></label>
          <NumField label="Price +" value={option.priceDelta || 0} onChange={(v) => edit((d) => updateOption(d, group.id, option.id, { priceDelta: v }))} />
        </div>
        {eff && (
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 rounded-sm border border-ink-4 bg-ink p-2.5">
            <NumField label="Selected node layer (z)" value={eff.zIndex} disabled={selectedNodeLocked} onChange={(v) => applyLayout(node.id, { zIndex: Math.round(v) })} />
            <label className={`mb-2 flex items-center gap-2 whitespace-nowrap font-sans text-sm ${selectedNodeLocked ? "text-subtle" : "text-cream"}`}>
              <input type="checkbox" className="accent-gold" checked={!!eff.visible} disabled={selectedNodeLocked} onChange={(e) => applyLayout(node.id, { visible: e.target.checked })} />
              Visible
            </label>
          </div>
        )}
        {selectedNodeLocked && eff && <p className="-mt-2 font-sans text-xs text-subtle">Unlock this node for the option to change its layer or visibility.</p>}
      </div>

      <ul className="max-h-[42%] shrink-0 overflow-y-auto border-b border-ink-4">
        {draft.nodes.map((n) => {
          const t = (isLapelPaintNode(n.id) ? lapelPaintUpdateFor(n.id) : updates[n.id])?.type ?? "none";
          const lockedForOption = option.lockedNodeIds?.includes(n.id) ?? false;
          return (
            <li key={n.id} className={`flex items-center gap-2 border-l-2 px-3 py-1.5 ${n.id === selectedId ? "border-gold bg-ink-4/60" : "border-transparent"}`}>
              <button className="min-w-0 flex-1 truncate text-left font-sans text-sm text-cream" onClick={() => onSelect(n.id)}>{n.name}</button>
              <button className={iconBtn} title={lockedForOption ? "Unlock this node for this option" : "Lock this node for this option"} aria-label={lockedForOption ? `Unlock ${n.name} for this option` : `Lock ${n.name} for this option`}
                onClick={() => edit((d) => {
                  const current = d.groups.find((item) => item.id === group.id)?.options.find((item) => item.id === option.id);
                  const locked = new Set(current?.lockedNodeIds || []);
                  if (locked.has(n.id)) locked.delete(n.id);
                  else locked.add(n.id);
                  return updateOption(d, group.id, option.id, { lockedNodeIds: [...locked] });
                })}>
                <Icon name={lockedForOption ? "lock" : "unlock"} />
              </button>
              {(n.svgButton && groupEditsButtonLayouts) || ((n.pocketLayer || (group.id === "pocket-style" && ["pocket-front", "pocket-product", "body-front", "body-product"].includes(n.id))) && ["coat-pocket-style", "pocket-style"].includes(group.id) && !(group.id === "pocket-style" && option.id === "no-pocket"))
                ? <span className="rounded-sm border border-ink-4 px-1.5 py-1 font-sans text-xs font-semibold uppercase text-gold">layout</span>
                : <div className="flex overflow-hidden rounded-sm border border-ink-4" role="group" aria-label={`${n.name} update type`}>
                    {UPDATE_TYPES.map((u) => (
                      <button key={u} onClick={() => { setType(n.id, u); onSelect(n.id); }}
                        className={`px-1.5 py-1 font-sans text-xs font-semibold uppercase ${t === u ? "bg-gold text-ink" : "text-subtle hover:text-cream"}`}>{u === "position" ? "pos" : u === "image" ? "img" : u}</button>
                    ))}
                  </div>}
            </li>
          );
        })}
      </ul>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-3">
        {!node ? (
          <p className="font-sans text-sm text-subtle">Select a node to configure what this option changes.</p>
        ) : (
          <>
            <p className="font-sans text-sm font-semibold text-cream">{node.name} <span className="ml-1 rounded-sm bg-ink-4 px-1.5 py-0.5 font-sans text-xs uppercase text-gold">{buttonPositionEditing || pocketPositionEditing ? "position" : type}</span></p>
            {pocketPositionEditing
              ? <p className="rounded-sm border border-ink-4 bg-ink px-2 py-2 font-sans text-xs leading-relaxed text-subtle">{resolved.selections?.["coat-style"] === "mandarin" ? "Mandarin pocket geometry is mirrored between the front and product views for this pocket style." : `This position is saved separately for ${pocketLayoutLabel}, for this pocket style and view.`}</p>
              : buttonPositionEditing
              ? <p className="rounded-sm border border-ink-4 bg-ink px-2 py-2 font-sans text-xs leading-relaxed text-subtle">Saved for {buttonLapelOption?.name || "the selected lapel"} + {buttonCountOption?.name || "the selected button count"}. Choose another lapel or count to edit its separate placement.</p>
              : <p className="font-sans text-xs leading-relaxed text-subtle">{HELP[type]}</p>}
            {touchesImage(type) && (!pocketPositionEditing || group.id === "pocket-style") && (
              <ImageField label="Replacement image" value={upd?.image === undefined ? "" : upd.image} onChange={(ref) => applyImage(node.id, ref)}>
                {upd && "image" in upd && upd.image !== null && <button className={btnCls} onClick={() => applyImage(node.id, null)}>Clear image</button>}
              </ImageField>
            )}
            {eff && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <NumField label="X" value={eff.x} disabled={selectedNodeLocked} onChange={(v) => applyLayout(node.id, { x: v })} />
                  <NumField label="Y" value={eff.y} disabled={selectedNodeLocked} onChange={(v) => applyLayout(node.id, { y: v })} />
                  <NumField label="Width" min={1} value={eff.width} disabled={selectedNodeLocked} onChange={(v) => applyLayout(node.id, { width: v })} />
                  <NumField label="Height" min={1} value={eff.height} disabled={selectedNodeLocked} onChange={(v) => applyLayout(node.id, { height: v })} />
                  <NumField label="Rotation " value={eff.rotation || 0} disabled={selectedNodeLocked} onChange={(v) => applyLayout(node.id, { rotation: v })} />
                </div>
              </>
            )}
            {type !== "none" && !buttonPositionEditing && !pocketPositionEditing && (
              <div>
                <span className={labelCls}>Saved patch (differences only)</span>
                <pre className="max-h-40 overflow-auto rounded-sm bg-ink p-2 font-mono text-xs text-cream/80">{JSON.stringify(upd, null, 1).replace(/"(asset:[^"]{6})[^"]*"/g, '"$1"')}</pre>
                <button className={`${btnCls} mt-2`} onClick={() => setType(node.id, "none")}>Reset node to baseline</button>
              </div>
            )}
            {buttonPositionEditing && buttonLayoutUpdate && (
              <div>
                <span className={labelCls}>Saved button position</span>
                <pre className="max-h-40 overflow-auto rounded-sm bg-ink p-2 font-mono text-xs text-cream/80">{JSON.stringify(buttonLayoutUpdate, null, 1)}</pre>
                <button className={`${btnCls} mt-2`} onClick={() => edit((d) => setButtonLayoutUpdate(d, buttonLapelGroupId, selectedLapelOptionId, selectedCountOptionId, node.id, null))}>Reset this button position</button>
              </div>
            )}
        {pocketPositionEditing && pocketLayoutUpdate && (
              <div>
                <span className={labelCls}>Saved pocket position</span>
                <pre className="max-h-40 overflow-auto rounded-sm bg-ink p-2 font-mono text-xs text-cream/80">{JSON.stringify(pocketLayoutUpdate, null, 1)}</pre>
                <button className={`${btnCls} mt-2`} onClick={() => edit((d) => setPocketLayoutUpdate(
                  d,
                  option.id,
                  pocketLapelKey,
                  node.id,
                  pocketLayoutUpdate.image !== undefined ? { type: "image", image: pocketLayoutUpdate.image } : null,
                  group.id,
                ))}>Reset this pocket position</button>
              </div>
            )}
            {base && type !== "none" && !pocketPositionEditing && <p className="font-sans text-xs text-subtle">Baseline: x {Math.round(base.x)}, y {Math.round(base.y)}, {Math.round(base.width)}{Math.round(base.height)}</p>}
          </>
        )}
      </div>
    </div>
  );
}
