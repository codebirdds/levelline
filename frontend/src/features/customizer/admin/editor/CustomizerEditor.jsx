// src/admin/customizer/CustomizerEditor.jsx
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import GarmentCanvas from "../../components/GarmentCanvas.jsx";
import ConfiguratorView from "../../components/ConfiguratorView.jsx";
import NodesPanel from "./NodesPanel.jsx";
import OptionsPanel from "./OptionsPanel.jsx";
import RulesPanel from "./RulesPanel.jsx";
import PropertiesPanel from "./PropertiesPanel.jsx";
import PatchPanel from "./PatchPanel.jsx";
import AddNodeModal from "./AddNodeModal.jsx";
import FabricsPanel from "./FabricsPanel.jsx";
import ReplaceGarmentModal from "./ReplaceGarmentModal.jsx";
import EraseTool from "../../components/EraseTool.jsx";
import Icon from "../../ui/Icon.jsx";
import { ConfirmModal, Modal } from "../../ui/Modal.jsx";
import { ToastHost, toast } from "../../ui/toast.jsx";
import { btnCls, btnGold, inputCls, labelCls } from "../../ui/controls";
import { useStored } from "../../hooks/useStorage.js";
import { getPocketLayoutKey, resolveGarment, defaultSelections } from "../../engine/configurationResolver.js";
import { validateTemplate } from "../../engine/configurationValidator.js";
import { buildLayoutPatch, touchesImage } from "../../engine/patchMerger.js";
import { flattenCrop, extendCanvas } from "../../engine/extendImage.js";
import { assetExists, assetMeta, saveImageFile } from "../../storage/assetStorage.js";
import { getDraft, getProduct, isDraftDirty, publish, saveDraft } from "../../storage/productStorage.js";
import { addNode, deleteNode, replaceFullGarment, setButtonLayoutUpdate, setLapelLayoutUpdate, setLapelPaintLayoutUpdate, setNodeUpdate, setPocketLayoutUpdate, uniqueId, updateNode, setCropShape } from "./editorUtils.js";

const TABS = [["nodes", "Nodes"], ["options", "Options"], ["fabrics", "Fabrics"], ["rules", "Rules"]];
const PANE = (active, name, base) => `${active === name ? "flex" : "hidden"} lg:flex ${base}`;

function selectionsForTarget(draft, preview, target) {
  if (!target) return null;
  const selections = { ...preview, [target.groupId]: target.optionId };
  let group = draft.groups.find((item) => item.id === target.groupId);
  while (group?.dependsOn) {
    const parentOptionId = group.dependsOn;
    const parentGroup = draft.groups.find((item) => item.options.some((option) => option.id === parentOptionId));
    if (!parentGroup) break;
    selections[parentGroup.id] = parentOptionId;
    group = parentGroup;
  }
  return selections;
}

const targetNodePriority = (target, nodeId) => target && nodeId
  && !(target.groupId === "paint-style" && (nodeId.startsWith("pants-") || nodeId.startsWith("paint-model-")))
  ? { preferGroupIdForNode: target.groupId, preferNodeId: nodeId }
  : {};

export default function CustomizerEditor() {
  const { productId } = useParams();
  const product = useStored(() => getProduct(productId));
  const unpublished = useStored(() => isDraftDirty(productId));

  const [draft, setDraft] = useState(() => getDraft(productId));
  const [dirty, setDirty] = useState(false);
  const [activeView, setActiveView] = useState(() => draft?.viewMode === "paint-only" ? "paint" : "product");
  const [paintSide, setPaintSide] = useState("front");
  const [selectedId, setSelectedId] = useState(null);
  const [target, setTarget] = useState(null);
  const [preview, setPreview] = useState({});
  const [tab, setTab] = useState("nodes");
  const [pane, setPane] = useState("canvas");
  const [zoom, setZoom] = useState(1);
  const [guide, setGuide] = useState(false);
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [area, setArea] = useState({ w: 800, h: 600 });
  const [cropMode, setCropMode] = useState(null);
  const [extendMode, setExtendMode] = useState(null);
  const [eraseFor, setEraseFor] = useState(null);
  const areaRef = useRef(null);

  const views = draft?.viewMode === "paint-only"
    ? ["paint"]
    : ["product", "front", "back", ...(product?.hasFlatView ? ["paint"] : []), ...(draft?.nodes.some((node) => node.view === "waistcoat") ? ["waistcoat"] : [])];

  const live = useRef({});
  live.current = { target, preview, draft, selectedId, activeView };

  const edit = useCallback((fn) => { setDraft(fn); setDirty(true); }, []);

  const selections = useMemo(() => selectionsForTarget(draft, preview, target), [draft, target, preview]);
  const resolved = useMemo(() => (selections ? resolveGarment(draft, selections, targetNodePriority(target, selectedId)) : null), [draft, selections, target, selectedId]);
  const baseline = useMemo(() => (selections ? resolveGarment(draft, selections, { skipGroupId: target.groupId, ...targetNodePriority(target, selectedId) }) : null), [draft, selections, target, selectedId]);
  
  const allNodes = resolved ? resolved.nodes : draft.nodes;
  const buttonPreview = useMemo(() => {
    const selected = resolved?.selections ?? defaultSelections(draft);
    const style = target?.groupId === "lapel-notch" || target?.groupId === "single-button-count"
      ? "notch"
      : target?.groupId === "lapel-shawl" || target?.groupId === "double-button-count"
        ? "shawl"
        : selected["coat-style"];
    const groupId = style === "notch" ? "single-button-count" : "double-button-count";
    const optionId = target?.groupId === groupId ? target.optionId : selected[groupId];
    const count = optionId?.includes("6") ? 6 : optionId?.includes("4") ? 4 : optionId?.includes("2") ? 2 : 1;
    return { style: style === "notch" ? "single" : "double", count, visible: style === "notch" || style === "shawl" };
  }, [draft, resolved, target]);
  const nodes = useMemo(() => allNodes
    .filter(n => (n.view || "front") === activeView && (activeView !== "paint" || !n.paintSide || n.paintSide === paintSide))
    .map((node) => {
      const targetOption = target && draft.groups
        .find((group) => group.id === target.groupId)?.options
        .find((option) => option.id === target.optionId);
      const editableNode = targetOption?.lockedNodeIds?.includes(node.id) ? { ...node, locked: true } : node;
      return editableNode.svgButton
        ? { ...editableNode, visible: editableNode.visible && buttonPreview.visible && editableNode.buttonStyle === buttonPreview.style && editableNode.buttonSlot <= buttonPreview.count }
        : editableNode;
    }), [allNodes, activeView, paintSide, buttonPreview, target, draft.groups]);

  const validation = useMemo(() => validateTemplate(draft, { assetExists, assetMeta }), [draft]);
  const patchTypes = useMemo(() => {
    if (!target) return null;
    const o = draft.groups.find((g) => g.id === target.groupId)?.options.find((x) => x.id === target.optionId);
    return Object.fromEntries(draft.nodes.map((n) => [n.id, o?.updates?.[n.id]?.type ?? "none"]));
  }, [draft, target]);

  useEffect(() => {
    if (target && !draft.groups.find((g) => g.id === target.groupId)?.options.some((o) => o.id === target.optionId)) setTarget(null);
    if (selectedId && !draft.nodes.some((n) => n.id === selectedId)) setSelectedId(null);
  }, [draft, target, selectedId]);

  useEffect(() => {
    if (!views.includes(activeView)) setActiveView("product");
  }, [views, activeView]);

  const applyLayout = useCallback((nodeId, fields) => {
    setDirty(true);
    setDraft((prev) => {
      const t = live.current.target;
      if (!t) return updateNode(prev, nodeId, fields);
      const targetOption = prev.groups.find((group) => group.id === t.groupId)?.options.find((option) => option.id === t.optionId);
      if (targetOption?.lockedNodeIds?.includes(nodeId)) return prev;
      const sel = selectionsForTarget(prev, live.current.preview, t);
      const baseNode = prev.nodes.find((node) => node.id === nodeId);
      const pantGeometryEdit = baseNode && (nodeId.startsWith("pants-") || nodeId.startsWith("paint-model-"))
        && ["x", "y", "width", "height", "rotation", "zIndex", "visible"].some((key) => Object.prototype.hasOwnProperty.call(fields, key));
      if (["paint-style", "lapel-notch", "lapel-shawl"].includes(t.groupId) && pantGeometryEdit) {
        const selected = resolveGarment(prev, sel).selections;
        const lapelGroupId = selected["coat-style"] === "notch" ? "lapel-notch" : selected["coat-style"] === "shawl" ? "lapel-shawl" : null;
        const lapelOptionId = lapelGroupId && selected[lapelGroupId];
        const lapelGroup = lapelGroupId && prev.groups.find((group) => group.id === lapelGroupId);
        const trouserGroup = prev.groups.find((group) => group.id === "paint-style");
        const trouserOptionId = selected["paint-style"];
        if (lapelGroup?.options.some((option) => option.id === lapelOptionId)
          && trouserGroup?.options.some((option) => option.id === trouserOptionId)) {
          const lapelKey = `${lapelGroupId}:${lapelOptionId}`;
          const eff = resolveGarment(prev, sel).nodes.find((node) => node.id === nodeId);
          const base = resolveGarment(prev, sel, { skipGroupId: "paint-style", skipLapelLayout: true }).nodes.find((node) => node.id === nodeId);
          if (!eff || !base) return prev;
          const patch = buildLayoutPatch(base, { ...eff, ...fields });
          const lapelOption = lapelGroup.options.find((option) => option.id === lapelOptionId);
          const trouserOption = trouserGroup.options.find((option) => option.id === trouserOptionId);
          const saved = lapelOption?.paintLayouts?.[trouserOptionId]?.[nodeId]
            || trouserOption?.lapelLayouts?.[lapelKey]?.[nodeId];
          const legacySaved = trouserOption?.lapelLayouts?.[lapelKey]?.[nodeId];
          if (!Object.keys(patch).length) {
            if (!saved) return prev;
            let next = setLapelPaintLayoutUpdate(prev, lapelGroupId, lapelOptionId, trouserOptionId, nodeId, null);
            if (legacySaved) next = setLapelLayoutUpdate(next, "paint-style", trouserOptionId, lapelKey, nodeId, null);
            return next;
          }
          let next = setLapelPaintLayoutUpdate(prev, lapelGroupId, lapelOptionId, trouserOptionId, nodeId, {
            ...(saved || {}), type: saved?.type === "image" ? "both" : "position", ...patch,
          });
          if (legacySaved) next = setLapelLayoutUpdate(next, "paint-style", trouserOptionId, lapelKey, nodeId, null);
          return next;
        }
      }
      const shirtPocketLayoutNode = t.groupId === "pocket-style"
        && ["pocket-front", "pocket-product", "body-front", "body-product"].includes(nodeId);
      const editsPocketGeometry = ["coat-pocket-style", "pocket-style"].includes(t.groupId)
        && !(t.groupId === "pocket-style" && t.optionId === "no-pocket")
        && (baseNode?.pocketLayer || shirtPocketLayoutNode)
        && ["x", "y", "width", "height", "rotation", "zIndex", "visible"].some((key) => Object.prototype.hasOwnProperty.call(fields, key));
      if (editsPocketGeometry) {
        const selected = resolveGarment(prev, sel).selections;
        const lapelKey = getPocketLayoutKey(selected);
        if (!lapelKey) return prev;
        const resolvedLayout = resolveGarment(prev, selected);
        const resolvedBase = resolveGarment(prev, selected, { skipPocketLayout: true });
        const eff = resolvedLayout.nodes.find((node) => node.id === nodeId);
        const base = resolvedBase.nodes.find((node) => node.id === nodeId);
        if (!eff || !base) return prev;
        const patch = buildLayoutPatch(base, { ...eff, ...fields });
        const saved = prev.groups.find((group) => group.id === t.groupId)?.options.find((option) => option.id === t.optionId)?.pocketLayouts?.[lapelKey]?.[nodeId];
        let next = !Object.keys(patch).length
          ? (saved
            ? setPocketLayoutUpdate(prev, t.optionId, lapelKey, nodeId, saved.image !== undefined ? { type: "image", image: saved.image } : null, t.groupId)
            : prev)
          : setPocketLayoutUpdate(prev, t.optionId, lapelKey, nodeId, {
            ...(saved?.image !== undefined ? { type: "both", image: saved.image } : { type: "position" }),
            ...patch,
          }, t.groupId);

        if (t.groupId === "coat-pocket-style" && selected["coat-style"] === "mandarin" && (nodeId.startsWith("pocket-front-") || nodeId.startsWith("pocket-product-"))) {
          const counterpartId = nodeId.startsWith("pocket-front-")
            ? nodeId.replace("pocket-front-", "pocket-product-")
            : nodeId.replace("pocket-product-", "pocket-front-");
          const counterpart = resolvedLayout.nodes.find((node) => node.id === counterpartId);
          const counterpartBase = resolvedBase.nodes.find((node) => node.id === counterpartId);
          if (counterpart && counterpartBase) {
            const counterpartPatch = buildLayoutPatch(counterpartBase, { ...counterpart, ...fields });
            const counterpartSaved = next.groups.find((group) => group.id === t.groupId)
              ?.options.find((option) => option.id === t.optionId)?.pocketLayouts?.[lapelKey]?.[counterpartId];
            next = !Object.keys(counterpartPatch).length
              ? (counterpartSaved ? setPocketLayoutUpdate(next, t.optionId, lapelKey, counterpartId, null, t.groupId) : next)
              : setPocketLayoutUpdate(next, t.optionId, lapelKey, counterpartId, { type: "position", ...counterpartPatch }, t.groupId);
          }
        }
        return next;
      }
      const editsButtonGeometry = baseNode?.svgButton
        && ["x", "y", "width", "height", "rotation", "zIndex", "visible"].some((key) => Object.prototype.hasOwnProperty.call(fields, key));
      if (editsButtonGeometry) {
        const selected = resolveGarment(prev, sel).selections;
        const lapelGroupId = baseNode.buttonStyle === "single" ? "lapel-notch" : "lapel-shawl";
        const countGroupId = baseNode.buttonStyle === "single" ? "single-button-count" : "double-button-count";
        const lapelGroup = prev.groups.find((group) => group.id === lapelGroupId);
        const countGroup = prev.groups.find((group) => group.id === countGroupId);
        const lapelOptionId = selected[lapelGroupId] ?? lapelGroup?.defaultOptionId;
        const countOptionId = selected[countGroupId] ?? countGroup?.defaultOptionId;
        if (!lapelGroup?.options.some((option) => option.id === lapelOptionId) || !countGroup?.options.some((option) => option.id === countOptionId)) return prev;
        const eff = resolveGarment(prev, selected).nodes.find((node) => node.id === nodeId);
        const base = resolveGarment(prev, selected, { skipButtonLayout: true }).nodes.find((node) => node.id === nodeId);
        if (!eff || !base) return prev;
        const patch = buildLayoutPatch(base, { ...eff, ...fields });
        const saved = lapelGroup.options.find((option) => option.id === lapelOptionId)?.buttonLayouts?.[countOptionId]?.[nodeId];
        if (!Object.keys(patch).length) return saved ? setButtonLayoutUpdate(prev, lapelGroupId, lapelOptionId, countOptionId, nodeId, null) : prev;
        return setButtonLayoutUpdate(prev, lapelGroupId, lapelOptionId, countOptionId, nodeId, { type: "position", ...patch });
      }
      const targetPriority = targetNodePriority(t, nodeId);
      const eff = resolveGarment(prev, sel, targetPriority).nodes.find((n) => n.id === nodeId);
      let layoutTarget = t;
      let layoutSelections = sel;
      if (baseNode?.id === "coat-front"
        && ["x", "y", "width", "height", "rotation"].some((key) => Object.prototype.hasOwnProperty.call(fields, key))) {
        const selected = resolveGarment(prev, sel).selections;
        const lapelGroupId = selected["coat-style"] === "notch" ? "lapel-notch" : selected["coat-style"] === "shawl" ? "lapel-shawl" : null;
        const lapelGroup = lapelGroupId && prev.groups.find((group) => group.id === lapelGroupId);
        const lapelOptionId = selected[lapelGroupId] ?? lapelGroup?.defaultOptionId;
        if (lapelGroup?.options.some((option) => option.id === lapelOptionId)) {
          layoutTarget = { groupId: lapelGroupId, optionId: lapelOptionId };
          layoutSelections = selectionsForTarget(prev, selected, layoutTarget);
        }
      }
      const base = resolveGarment(prev, layoutSelections, { skipGroupId: layoutTarget.groupId, skipButtonLayout: true, ...targetNodePriority(layoutTarget, nodeId) }).nodes.find((n) => n.id === nodeId);
      if (!eff || !base) return prev;
      const currentEff = layoutSelections === sel ? eff : resolveGarment(prev, layoutSelections, targetNodePriority(layoutTarget, nodeId)).nodes.find((n) => n.id === nodeId);
      const patch = buildLayoutPatch(base, { ...currentEff, ...fields });
      const cur = prev.groups.find((g) => g.id === layoutTarget.groupId)?.options.find((o) => o.id === layoutTarget.optionId)?.updates?.[nodeId];
      let type = !cur || cur.type === "none" ? "position" : cur.type === "image" ? "both" : cur.type;
      if (!Object.keys(patch).length) {
        if (type === "position") return setNodeUpdate(prev, layoutTarget.groupId, layoutTarget.optionId, nodeId, null);
        if (type === "both") type = "image";
      }
      const upd = { type };
      if (touchesImage(type) && cur && cur.image !== undefined) upd.image = cur.image;
      return setNodeUpdate(prev, layoutTarget.groupId, layoutTarget.optionId, nodeId, { ...upd, ...patch });
    });
  }, []);

  const selectPatchNode = useCallback((nodeId) => {
    const node = draft.nodes.find((item) => item.id === nodeId);
    if (!node) return;
    const nodeView = node.view || "front";
    setActiveView(nodeView);
    if (nodeView === "paint") setPaintSide(node.paintSide || (node.id.includes("back") ? "back" : "front"));
    setSelectedId(nodeId);
  }, [draft.nodes]);

  const applyImage = useCallback((nodeId, ref) => {
    setDirty(true);
    setDraft((prev) => {
      const t = live.current.target;
      if (!t) return updateNode(prev, nodeId, { image: ref });
      if (t.groupId === "pocket-style" && t.optionId !== "no-pocket"
        && prev.nodes.find((node) => node.id === nodeId)?.pocketLayer) {
        const selected = resolveGarment(prev, selectionsForTarget(prev, live.current.preview, t)).selections;
        const layoutKey = getPocketLayoutKey(selected);
        if (!layoutKey) return prev;
        const option = prev.groups.find((group) => group.id === t.groupId)?.options.find((item) => item.id === t.optionId);
        const current = option?.pocketLayouts?.[layoutKey]?.[nodeId] || {};
        return setPocketLayoutUpdate(prev, t.optionId, layoutKey, nodeId, { ...current, type: "both", image: ref }, t.groupId);
      }
      const cur = prev.groups.find((g) => g.id === t.groupId)?.options.find((o) => o.id === t.optionId)?.updates?.[nodeId];
      const type = !cur || cur.type === "none" ? "image" : cur.type === "position" ? "both" : cur.type;
      return setNodeUpdate(prev, t.groupId, t.optionId, nodeId, { ...(cur || {}), type, image: ref });
    });
  }, []);

  const save = useCallback(() => {
    try { saveDraft(productId, live.current.draft); setDirty(false); toast.success("Draft saved"); return true; }
    catch (e) { toast.error(e.message); return false; }
  }, [productId]);


  // 👈 Ye naya function add karo
  const logJson = () => {
    console.log("=== COPY THIS JSON ===");
    console.log(JSON.stringify(draft, null, 2));
    toast.success("JSON printed to console (F12)");
  };
  const doPublish = () => {
    if (!save()) return;
    try {
      const r = publish(productId);
      debugger
      if (!r.ok) { setModal("validate"); toast.error(`Can't publish: ${r.validation.errors.length} error(s) to fix.`); return; }
      toast.success("Published. Customers now see this version; existing cart items keep theirs.");
    } catch (e) { toast.error(e.message); }
  };

  const nodesRef = useRef(nodes);
  nodesRef.current = nodes;
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); save(); return; }
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      const id = live.current.selectedId;
      const n = id && nodesRef.current.find((x) => x.id === id);
      if (!d || !n || n.locked) return;
      e.preventDefault();
      const k = e.shiftKey ? 10 : 1;
      applyLayout(id, { x: n.x + d[0] * k, y: n.y + d[1] * k });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [save, applyLayout]);

  useEffect(() => {
    const el = areaRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setArea({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const ratio = draft.canvas.width / draft.canvas.height;
  const fit = Math.max(120, Math.min(area.w - 48, (area.h - 48) * ratio));

  const askDelete = ({ message, run }) => setConfirm({ message, run });
  const requestDeleteNode = (n) => askDelete({
    message: `Delete node "${n.name}"? It is also removed from every option patch.`,
    run: () => { edit((d) => deleteNode(d, n.id)); setSelectedId(null); },
  });

  const handleExtendApply = useCallback(async (nodeId, newRect) => {
    const node = live.current.draft.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    setExtendMode(null);

    try {
      const flat = await flattenCrop(node.image, node.crop);
      const extLeft = Math.max(0, node.x - newRect.x);
      const extRight = Math.max(0, (newRect.x + newRect.w) - (node.x + node.width));
      const extTop = Math.max(0, node.y - newRect.y);
      const extBottom = Math.max(0, (newRect.y + newRect.h) - (node.y + node.height));

      if (extLeft + extRight + extTop + extBottom === 0) { toast.error("Nothing to extend"); return; }

      const pxX = flat.width / node.width;
      const pxY = flat.height / node.height;
      const extended = extendCanvas(flat, {
        left: Math.round(extLeft * pxX), right: Math.round(extRight * pxX),
        top: Math.round(extTop * pxY), bottom: Math.round(extBottom * pxY), mode: "mirror",
      });
      const blob = await new Promise((r) => extended.toBlob(r, "image/png"));
      const file = new File([blob], `extended-${nodeId}.png`, { type: "image/png" });
      const { ref } = await saveImageFile(file);

      edit((d) => updateNode(d, nodeId, { image: ref, x: newRect.x, y: newRect.y, width: newRect.w, height: newRect.h, crop: { type: "rect", x: 0, y: 0, w: 100, h: 100, feather: 0 } }));
      toast.success("Area extended seamlessly");
    } catch (e) { toast.error(e.message); }
  }, [edit]);

  if (!product || !draft) return <div className="p-10 font-sans text-sm text-cream">Product not found. <Link className="text-gold underline" to="/admin/customizer">Back to products</Link></div>;

  const targetGroup = target && draft.groups.find((g) => g.id === target.groupId);
  const targetOption = targetGroup?.options.find((o) => o.id === target.optionId);
  const selectedBase = draft.nodes.find((n) => n.id === selectedId);

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-ink font-sans text-cream">
      <header className="flex shrink-0 flex-wrap items-center gap-2 border-b border-ink-4 bg-ink-2 px-3 py-2">
        <Link to="/admin/customizer" className={btnCls}><Icon name="back" /> Products</Link>
        <div className="mr-auto min-w-0">
          <p className="truncate text-sm font-semibold">{product.name}</p>
          <p className="text-xs text-subtle">{dirty ? "Unsaved changes" : "All changes saved"}</p>
        </div>
        
        {/* VIEW SWITCHER */}
        <div className="flex items-center gap-1 rounded-sm border border-ink-4 bg-ink px-1 py-1">
          {views.map(v => (
            <button key={v} onClick={() => {
              setActiveView(v);
              if (target?.groupId === "paint-style") {
                const paintNodeByView = {
                  front: "pants-front",
                  back: "pants-back",
                  waistcoat: "pants-waistcoat",
                  paint: `paint-model-${paintSide}`,
                };
                setSelectedId(paintNodeByView[v] ?? null);
              } else if (target?.groupId === "waistcoat-style" && v === "waistcoat") {
                setSelectedId(target.optionId === "single-breasted" ? "waistcoat-single" : target.optionId === "double-breasted" ? "waistcoat-double" : null);
              } else if (["coat-style", "lapel-notch", "lapel-shawl"].includes(target?.groupId) && (v === "front" || v === "product")) {
                setSelectedId(v === "product" ? "coat-product" : (["lapel-notch", "lapel-shawl"].includes(target.groupId) ? "pants-front" : "coat-front"));
              } else if (["coat-pocket-style", "pocket-style"].includes(target?.groupId) && (v === "front" || v === "product")) {
                setSelectedId(target.groupId === "pocket-style" ? `pocket-${v}` : `pocket-${v}-left-1`);
              } else if (["single-button-count", "double-button-count"].includes(target?.groupId) && (v === "front" || v === "product")) {
                const style = target.groupId === "single-button-count" ? "single" : "double";
                const count = target.optionId.includes("6") ? 6 : target.optionId.includes("4") ? 4 : target.optionId.includes("2") ? 2 : 1;
                const button = draft.nodes
                  .filter((node) => node.svgButton && node.view === v && node.buttonStyle === style && node.buttonSlot <= count)
                  .sort((a, b) => b.buttonSlot - a.buttonSlot)[0];
                setSelectedId(button?.id ?? null);
              } else {
                setSelectedId(null);
              }
            }} className={`rounded-sm px-3 py-1 text-xs font-semibold capitalize transition ${activeView === v ? "bg-gold text-ink" : "text-subtle hover:text-cream"}`}>{v} View</button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button className={btnCls} onClick={() => setZoom((z) => Math.max(0.4, +(z - 0.2).toFixed(1)))}><Icon name="minus" /></button>
          <button className={`${btnCls} w-14`} onClick={() => setZoom(1)}>{Math.round(zoom * 100)}%</button>
          <button className={btnCls} onClick={() => setZoom((z) => Math.min(3, +(z + 0.2).toFixed(1)))}><Icon name="plus" /></button>
        </div>
        <button className={`${btnCls} ${guide ? "border-gold text-gold" : ""}`} onClick={() => setGuide((g) => !g)}>Guide</button>
        <button className={`${btnCls} ${validation.errors.length ? "border-danger/60 text-danger" : ""}`} onClick={() => setModal("validate")}>
          Validate  {validation.errors.length}? {validation.warnings.length}?
        </button>
        <button className={btnCls} onClick={() => setModal("preview")}>Preview draft</button>
        <button className={btnCls} onClick={logJson}>Log JSON</button>
        <button className={btnCls} onClick={save} disabled={!dirty}>Save draft</button>
        <button className={btnGold} onClick={doPublish}>Publish</button>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className={PANE(pane, "left", "w-full shrink-0 flex-col border-r border-ink-4 bg-ink-2 lg:w-72")}>
          <div className="flex shrink-0 border-b border-ink-4">
            {TABS.map(([k, label]) => (
              <button key={k} onClick={() => setTab(k)} className={`flex-1 px-3 py-2.5 text-xs font-semibold uppercase tracking-wide ${tab === k ? "border-b-2 border-gold text-gold" : "text-subtle hover:text-cream"}`}>{label}</button>
            ))}
          </div>
          <div className="min-h-0 flex-1">
            {tab === "nodes" && <NodesPanel nodes={nodes} draft={draft} selectedId={selectedId} onSelect={(id) => { setSelectedId(id); setPane("canvas"); }} edit={edit} onAdd={() => setModal("add")} onDelete={requestDeleteNode} patchTypes={patchTypes} />}
            {tab === "options" && <OptionsPanel draft={draft} target={target} onTarget={(t) => {
              if (t) setPreview((current) => selectionsForTarget(draft, current, t));
              setTarget(t);
              setPane("canvas");
              if (t?.groupId === "paint-style") {
                setActiveView("paint");
                setSelectedId(`paint-model-${paintSide}`);
              }
              if (t?.groupId === "back-coat-style") {
                setActiveView("back");
                setSelectedId(t.optionId === "back-coat-2" ? "coat-back-2" : "coat-back");
              }
              if (["coat-style", "lapel-notch", "lapel-shawl"].includes(t?.groupId)) {
                setActiveView("front");
                setSelectedId(["lapel-notch", "lapel-shawl"].includes(t.groupId) ? "pants-front" : "coat-front");
              }
              if (["single-button-count", "double-button-count"].includes(t?.groupId)) {
                setActiveView("front");
                const style = t.groupId === "single-button-count" ? "single" : "double";
                const count = t.optionId.includes("6") ? 6 : t.optionId.includes("4") ? 4 : t.optionId.includes("2") ? 2 : 1;
                const button = draft.nodes
                  .filter((node) => node.svgButton && node.view === "front" && node.buttonStyle === style && node.buttonSlot <= count)
                  .sort((a, b) => b.buttonSlot - a.buttonSlot)[0];
                setSelectedId(button?.id ?? null);
              }
              if (t?.groupId === "coat-pocket-style") {
                setActiveView("front");
                setSelectedId("pocket-front-left-1");
              }
              if (t?.groupId === "pocket-style") {
                setActiveView("front");
                setSelectedId("pocket-front");
              }
              if (t?.groupId === "waistcoat-style") {
                setActiveView("waistcoat");
                setSelectedId(t.optionId === "single-breasted" ? "waistcoat-single" : t.optionId === "double-breasted" ? "waistcoat-double" : null);
              }
            }} edit={edit} askDelete={askDelete} />}
            {tab === "fabrics" && <FabricsPanel draft={draft} edit={edit} />}
            {tab === "rules" && <RulesPanel draft={draft} edit={edit} />}
          </div>
        </aside>

        <main className={PANE(pane, "canvas", "min-w-0 flex-1 flex-col bg-ink")}>
          <div className="flex shrink-0 flex-wrap items-center gap-3 border-b border-ink-4 px-4 py-2 text-xs">
            <span className="rounded-sm bg-gold px-2 py-1 font-semibold text-ink uppercase">{activeView} VIEW</span>
            {activeView === "paint" && (
              <div className="flex items-center gap-1 rounded-sm border border-ink-4 bg-ink px-1 py-1">
                <span className="px-2 text-subtle">SIDE</span>
                {["front", "back"].map((side) => <button key={side} type="button" onClick={() => { setPaintSide(side); setSelectedId(target?.groupId === "paint-style" ? `paint-model-${side}` : null); }} aria-pressed={paintSide === side} className={`rounded-sm px-3 py-1 font-semibold capitalize transition ${paintSide === side ? "bg-gold text-ink" : "text-subtle hover:text-cream"}`}>{side}</button>)}
              </div>
            )}
            {target ? (
              <>
                <span className="text-subtle">PATCH  {targetGroup?.name} ? {targetOption?.name}</span>
              </>
            ) : (
              <span className="rounded-sm bg-ink-4 px-2 py-1 font-semibold">BASE LAYOUT  editing {activeView} nodes directly</span>
            )}
            <span className="ml-auto hidden text-subtle xl:block">Drag garment body to move  side handles to resize  arrows nudge (Shift 10)</span>
          </div>
          <div ref={areaRef} className="flex min-h-0 flex-1 overflow-auto p-6">
            {nodes.length === 0 && <p className="m-auto font-sans text-sm text-subtle">This view has no nodes yet  add one from the Nodes tab.</p>}
            {nodes.length > 0 && (
              <GarmentCanvas
                canvas={draft.canvas}
                nodes={nodes}
                guideImage={guide ? draft.baseImage : null}
                selectedId={cropMode || extendMode || selectedId}
                onSelect={setSelectedId}
                onGeometryChange={applyLayout}
                forceUnlockedNodeIds={target ? nodes.filter((node) => !targetOption?.lockedNodeIds?.includes(node.id)).map((node) => node.id) : []}
                largeResizeHandles
                className="m-auto shrink-0 bg-cream shadow-lg"
                style={{ width: fit * zoom }}
                cropMode={!!cropMode}
                onCropChange={(id, c) => { edit((d) => setCropShape(d, id, c)); setCropMode(null); }}
                onCropCancel={() => setCropMode(null)}
                extendMode={!!extendMode}
                onExtendChange={handleExtendApply}
                onExtendCancel={() => setExtendMode(null)}
              />
            )}
          </div>
        </main>

        <aside className={PANE(pane, "right", "w-full shrink-0 flex-col border-l border-ink-4 bg-ink-2 lg:w-80")}>
          <div className="shrink-0 border-b border-ink-4 px-3 py-2.5"><span className={`${labelCls} mb-0`}>{target ? "Configuration patch" : "Node properties"}</span></div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            {target
              ? <PatchPanel draft={draft} target={target} baseline={baseline} resolved={resolved} selectedId={selectedId} onSelect={selectPatchNode} edit={edit} applyLayout={applyLayout} applyImage={applyImage} />
              : <PropertiesPanel
                  node={selectedBase}
                  edit={edit}
                  applyLayout={applyLayout}
                  onDelete={requestDeleteNode}
                  onEnterCropMode={(id) => { setCropMode(id); setSelectedId(id); }}
                  onEraseNode={(n) => setEraseFor(n)}
                  onExtendMode={(id) => { setExtendMode(id); setSelectedId(id); }}
                />}
          </div>
        </aside>
      </div>

      <AddNodeModal open={modal === "add"} canvas={draft.canvas} onClose={() => setModal(null)} onAdd={(n) => {
        const id = uniqueId(n.name, draft.nodes.map((x) => x.id));
        edit((d) => addNode(d, { ...n, view: activeView }).draft);
        setSelectedId(id); setModal(null); toast.success(`Node "${n.name}" added to ${activeView}`);
      }} />
      
      <ConfirmModal open={!!confirm} message={confirm?.message} onConfirm={() => confirm?.run()} onClose={() => setConfirm(null)} />
      <ToastHost />
    </div>
  );
}
