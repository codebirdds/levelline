import { applyNodeUpdate } from "./patchMerger.js";

const isTrouserNodeId = (nodeId = "") => nodeId.startsWith("pants-") || nodeId.startsWith("paint-model-");

export const getGroup = (t, id) => t.groups.find((g) => g.id === id);
export function findOption(t, optionId) {
  for (const group of t.groups) {
    const option = group.options.find((o) => o.id === optionId);
    if (option) return { group, option };
  }
  return null;
}
export const optionName = (t, id) => findOption(t, id)?.option.name ?? id;

export function defaultSelections(t) {
  const s = {};
  for (const g of t.groups) {
    const d = g.options.find((o) => o.id === g.defaultOptionId) ?? g.options[0];
    if (d) s[g.id] = d.id;
  }

  const picked = new Set(Object.values(s));
  for (const rule of t.rules ?? []) {
    if (rule.type === "excludes" && picked.has(rule.optionId)) {
      for (const target of rule.targetOptionIds) {
        if (picked.has(target)) {
          const targetGroup = t.groups.find((g) => g.options.some((o) => o.id === target));
          if (targetGroup) {
            delete s[targetGroup.id];
            picked.delete(target);
          }
        }
      }
    }
  }
  return s;
}

export function normalizeSelections(t, sel = {}) {
  const out = defaultSelections(t);
  for (const node of t.nodes) {
    if (sel?.[node.id] !== undefined) out[node.id] = sel[node.id];
  }
  for (const g of t.groups) {
    const id = sel?.[g.id];
    if (id && g.options.some((o) => o.id === id)) out[g.id] = id;
  }
  return out;
}

export const getFabric = (t, id) => (t.fabrics ?? []).find((f) => f.id === id) ?? null;
export const defaultFabricId = (t) => getFabric(t, t.defaultFabricId)?.id ?? t.fabrics?.[0]?.id ?? null;
export const normalizeFabricId = (t, id) => getFabric(t, id)?.id ?? defaultFabricId(t);

export function getPocketLayoutKey(selections = {}) {
  if (selections["collar-style"]) return `collar-style:${selections["collar-style"]}`;
  const coatStyle = selections["coat-style"];
  if (coatStyle === "notch") return selections["lapel-notch"] ? `lapel-notch:${selections["lapel-notch"]}` : null;
  if (coatStyle === "shawl") return selections["lapel-shawl"] ? `lapel-shawl:${selections["lapel-shawl"]}` : null;
  if (coatStyle === "mandarin") return "coat-style:mandarin";
  return null;
}

function withTint(node, fabric) {
  if (!node.fabric || !fabric) return node;
  return {
    ...node,
tint: {
  color: fabric.color,
  texture: node.useFabricTexture === false ? null : (fabric.texture ?? null),
  tile: fabric.tile ?? 0.9,
  blend: node.fabricBlend ?? fabric.blend ?? "multiply",
  mirror: fabric.mirror ?? false,
  mask: node.fabricMask ?? null,
},
  };
}

export function resolveGarment(t, selections, { skipGroupId, skipButtonLayout = false, skipPocketLayout = false, skipLapelLayout = false, fabricId, nodeFabricIds = {}, preferGroupIdForNode, preferNodeId } = {}) {
  const sel = normalizeSelections(t, selections);
  const fabric = getFabric(t, normalizeFabricId(t, fabricId));
  let priceDelta = Number(fabric?.priceDelta) || 0;
  const state = new Map(t.nodes.map((n) => [n.id, n]));
  const order = t.nodes.map((n) => n.id);
  const owner = new Map();
  const conflicts = [];
  const missing = [];

  const violations = getRuleViolations(t, sel);
  const blockedOptionIds = new Set();
  violations.forEach(v => {
    if (v.kind === "excludes") v.conflicting.forEach(id => blockedOptionIds.add(id));
  });

  // Resolve base groups before dependent groups. Lapel-specific options are
  // nested under the coat style and may carry their own pants geometry; those
  // more specific updates must win over the shared trouser-style geometry.
  const groupDepth = (group) => {
    let parentOptionId = group.dependsOn;
    let depth = 0;
    const visitedGroupIds = new Set([group.id]);
    while (parentOptionId) {
      const parentGroup = t.groups.find((candidate) =>
        candidate.options.some((option) => option.id === parentOptionId)
      );
      if (!parentGroup || visitedGroupIds.has(parentGroup.id)) break;
      depth += 1;
      visitedGroupIds.add(parentGroup.id);
      parentOptionId = parentGroup.dependsOn;
    }
    return depth;
  };
  const resolutionGroups = t.groups
    .map((group, index) => ({ group, index, depth: groupDepth(group) }))
    .sort((a, b) => a.depth - b.depth || a.index - b.index)
    .map(({ group }) => group);
  const preferredGroup = t.groups.find((group) => group.id === preferGroupIdForNode);
  const preferredGroupOrder = preferredGroup ? resolutionGroups.indexOf(preferredGroup) : -1;

  for (const group of resolutionGroups) {
    // 👈 FIX: Agar group kisi option pe depend karta hai, aur wo option select nahi hai, toh skip karo
    if (group.dependsOn && !Object.values(sel).includes(group.dependsOn)) {
      continue;
    }

    const option = group.options.find((o) => o.id === sel[group.id]);
    if (!option) continue;
    
    // Skip if option is blocked by a rule
    if (blockedOptionIds.has(option.id)) continue;
    
    if (group.id !== skipGroupId) priceDelta += Number(option.priceDelta) || 0;
    if (group.id === skipGroupId || !option.updates) continue;
    
    const ids = Object.keys(option.updates).sort((a, b) => order.indexOf(a) - order.indexOf(b));
    for (const nodeId of ids) {
      // Suit pocket options own pocket layers only. Older saved options also
      // contain pants geometry, which used to overwrite the selected lapel's
      // trouser placement when a pocket style changed.
      if (group.id === "coat-pocket-style" && isTrouserNodeId(nodeId)) continue;
      // In the admin editor, let the group being edited own the selected
      // node's geometry. Otherwise a dependent lapel patch can mask a trouser
      // drag: the patch is saved, but the canvas keeps rendering the child.
      if (nodeId === preferNodeId
        && preferredGroup
        && group.id !== preferGroupIdForNode
        && resolutionGroups.indexOf(group) > preferredGroupOrder) continue;
      // Older drafts may still contain coat/button geometry under count options.
      // Those layouts now belong to the selected lapel + count combination.
      if (["single-button-count", "double-button-count"].includes(group.id)
        && (nodeId === "coat-front" || t.nodes.find((item) => item.id === nodeId)?.svgButton)) continue;
      const node = state.get(nodeId);
      if (!node) { missing.push({ optionId: option.id, nodeId }); continue; }
      const { node: next, touched } = applyNodeUpdate(node, option.updates[nodeId]);
      for (const prop of touched) {
        const key = `${nodeId}.${prop}`;
        if (owner.has(key) && owner.get(key) !== option.id) {
          conflicts.push({ nodeId, prop, overriddenOptionId: owner.get(key), winnerOptionId: option.id });
        }
        owner.set(key, option.id);
      }
      state.set(nodeId, next);
    }
  }

  // Trouser placements can vary by both trouser fit and selected lapel.
  // Keep these pair-specific overrides after shared style and lapel patches.
  if (!skipLapelLayout && ["notch", "shawl"].includes(sel["coat-style"])) {
    const lapelGroupId = sel["coat-style"] === "notch" ? "lapel-notch" : "lapel-shawl";
    const lapelOptionId = sel[lapelGroupId];
    const trouserGroup = t.groups.find((group) => group.id === "paint-style");
    const trouserOption = trouserGroup?.options.find((option) => option.id === sel[trouserGroup.id]);
    const lapelKey = `${lapelGroupId}:${lapelOptionId}`;
    if (skipGroupId !== "paint-style" && skipGroupId !== lapelGroupId) {
      for (const [nodeId, update] of Object.entries(trouserOption?.lapelLayouts?.[lapelKey] || {})) {
        const node = state.get(nodeId);
        if (!node) { missing.push({ optionId: trouserOption.id, nodeId }); continue; }
        const { node: next, touched } = applyNodeUpdate(node, update);
        for (const prop of touched) owner.set(`${nodeId}.${prop}`, trouserOption.id);
        state.set(nodeId, next);
      }

      // Current templates keep paint/pants placement under the selected lapel,
      // keyed by trouser fit. This runs after shared options so pocket selection
      // cannot move it.
      const lapelOption = t.groups.find((group) => group.id === lapelGroupId)
        ?.options.find((option) => option.id === lapelOptionId);
      const lapelPaintLayout = lapelOption?.paintLayouts?.[sel["paint-style"]] || {};
      for (const [nodeId, update] of Object.entries(lapelPaintLayout)) {
        const node = state.get(nodeId);
        if (!node) { missing.push({ optionId: lapelOption.id, nodeId }); continue; }
        const { node: next, touched } = applyNodeUpdate(node, update);
        for (const prop of touched) owner.set(`${nodeId}.${prop}`, lapelOption.id);
        state.set(nodeId, next);
      }
    }
  }

  const pocketLayoutKey = getPocketLayoutKey(sel);
  if (!skipPocketLayout && pocketLayoutKey) {
    const pocketGroupId = sel["pocket-style"] ? "pocket-style" : "coat-pocket-style";
    const pocketOption = t.groups.find((group) => group.id === pocketGroupId)?.options.find((option) => option.id === sel[pocketGroupId]);
    const pocketUpdates = pocketOption?.pocketLayouts?.[pocketLayoutKey] || {};
    for (const [nodeId, update] of Object.entries(pocketUpdates)) {
      if (pocketGroupId === "coat-pocket-style" && isTrouserNodeId(nodeId)) continue;
      const node = state.get(nodeId);
      if (!node) { missing.push({ optionId: pocketOption.id, nodeId }); continue; }
      const { node: next, touched } = applyNodeUpdate(node, update);
      for (const prop of touched) {
        const key = `${nodeId}.${prop}`;
        if (owner.has(key) && owner.get(key) !== pocketOption.id) {
          conflicts.push({ nodeId, prop, overriddenOptionId: owner.get(key), winnerOptionId: pocketOption.id });
        }
        owner.set(key, pocketOption.id);
      }
      state.set(nodeId, next);
    }
  }

  if (!skipButtonLayout && ["notch", "shawl"].includes(sel["coat-style"])) {
    const buttonStyle = sel["coat-style"] === "notch" ? "single" : "double";
    const lapelGroupId = buttonStyle === "single" ? "lapel-notch" : "lapel-shawl";
    const countGroupId = buttonStyle === "single" ? "single-button-count" : "double-button-count";
    const lapelOption = t.groups.find((group) => group.id === lapelGroupId)?.options.find((option) => option.id === sel[lapelGroupId]);
    const countOptionId = sel[countGroupId];
    const buttonUpdates = lapelOption?.buttonLayouts?.[countOptionId] || {};
    for (const [nodeId, update] of Object.entries(buttonUpdates)) {
      const node = state.get(nodeId);
      if (!node) { missing.push({ optionId: lapelOption.id, nodeId }); continue; }
      const { node: next, touched } = applyNodeUpdate(node, update);
      for (const prop of touched) {
        const key = `${nodeId}.${prop}`;
        if (owner.has(key) && owner.get(key) !== lapelOption.id) {
          conflicts.push({ nodeId, prop, overriddenOptionId: owner.get(key), winnerOptionId: lapelOption.id });
        }
        owner.set(key, lapelOption.id);
      }
      state.set(nodeId, next);
    }
  }

  // No Pocket is a final visibility choice. Keep later option patches from
  // accidentally making either shirt pocket layer visible again.
  if (sel["pocket-style"] === "no-pocket") {
    for (const nodeId of ["pocket-front", "pocket-product"]) {
      const node = state.get(nodeId);
      if (node) state.set(nodeId, { ...node, visible: false });
    }
  }

  // Keep each front-view button aligned to the selected coat image while
  // preserving its independently editable offset from the base coat.
  const baseCoat = t.nodes.find((node) => node.id === "coat-front");
  const resolvedCoat = state.get("coat-front");
  if (baseCoat && resolvedCoat) {
    for (const button of t.nodes.filter((node) => node.svgButton && node.view === "front")) {
      const changedByOption = ["x", "y", "width", "height"].some((prop) => owner.has(`${button.id}.${prop}`));
      if (changedByOption) continue;
      const scaleX = resolvedCoat.width / baseCoat.width;
      const scaleY = resolvedCoat.height / baseCoat.height;
      const centerX = resolvedCoat.x + ((button.x + button.width / 2 - baseCoat.x) / baseCoat.width) * resolvedCoat.width;
      const centerY = resolvedCoat.y + ((button.y + button.height / 2 - baseCoat.y) / baseCoat.height) * resolvedCoat.height;
      const width = button.width * scaleX;
      const height = button.height * scaleY;
      state.set(button.id, {
        ...state.get(button.id),
        x: Math.round(centerX - width / 2),
        y: Math.round(centerY - height / 2),
        width: Math.round(width),
        height: Math.round(height),
      });
    }
  }

  const overriddenNodes = new Set();
  for (const [nodeId, node] of state) {
    if (!node.useVariants) continue;
    const variantId = sel[nodeId];
    if (!variantId || !node.imageVariants?.length) continue;
    const variant = node.imageVariants.find((v) => v.id === variantId);
    if (!variant) continue;
    
    state.set(nodeId, { ...node, image: variant.image, maskImage: node.image });
    overriddenNodes.add(nodeId);
  }

  return {
    nodes: order.map((id) => {
      const node = state.get(id);
      if (overriddenNodes.has(id)) return node;

      const specificFabricId = nodeFabricIds?.[id];
      const nodeFabric = specificFabricId ? getFabric(t, specificFabricId) : fabric;
      return withTint(node, nodeFabric);
    }),
    selections: sel,
    fabric,
    priceDelta,
    conflicts,
    missing,
  };
}

export function getRuleViolations(t, selections) {
  const picked = new Set(Object.values(normalizeSelections(t, selections)));
  const out = [];
  for (const rule of t.rules ?? []) {
    if (!picked.has(rule.optionId)) continue;
    const targets = rule.targetOptionIds ?? [];
    if (rule.type === "requires" && !targets.some((id) => picked.has(id))) out.push({ rule, kind: "requires", conflicting: [] });
    if (rule.type === "excludes") {
      const hit = targets.filter((id) => picked.has(id));
      if (hit.length) out.push({ rule, kind: "excludes", conflicting: hit });
    }
  }
  return out;
}

const involves = (v, optionId) => v.rule.optionId === optionId || v.conflicting.includes(optionId);

function resetGroup(t, next, groupId, notices, because) {
  const group = getGroup(t, groupId);
  const candidates = [group.defaultOptionId, ...group.options.map((o) => o.id)];
  for (const cand of candidates) {
    const trial = { ...next, [groupId]: cand };
    if (!getRuleViolations(t, trial).some((v) => involves(v, cand))) {
      notices.push(`${optionName(t, next[groupId])} was reset to ${optionName(t, cand)} ${because}.`);
      next[groupId] = cand;
      return;
    }
  }
}

export function selectOption(t, selections, groupId, optionId) {
  const start = normalizeSelections(t, selections);
  const group = getGroup(t, groupId);
  if (!group?.options.some((o) => o.id === optionId)) return { selections: start, notices: [], blocked: { message: "Unknown option." } };
  const next = { ...start, [groupId]: optionId };
  const notices = [];
  const blocked = (message) => ({ selections: start, notices: [], blocked: { message } });

  for (let guard = 0; guard < 12; guard++) {
    const v = getRuleViolations(t, next)[0];
    if (!v) break;
    const { rule } = v;
    if (v.kind === "excludes") {
      if (involves(v, optionId)) return blocked(rule.message || `${optionName(t, optionId)} can't be combined with ${v.conflicting.map((id) => optionName(t, id)).join(" / ")}.`);
      resetGroup(t, next, findOption(t, rule.optionId).group.id, notices, "because of a compatibility rule");
    } else if (rule.optionId === optionId) {
      let satisfied = false;
      for (const targetId of rule.targetOptionIds) {
        const hit = findOption(t, targetId);
        if (!hit) continue;
        const trial = { ...next, [hit.group.id]: targetId };
        if (getRuleViolations(t, trial).some((x) => x.kind === "excludes" && involves(x, targetId))) continue;
        next[hit.group.id] = targetId;
        notices.push(`${optionName(t, optionId)} requires ${hit.option.name} - selected automatically.`);
        satisfied = true;
        break;
      }
      if (!satisfied) return blocked(rule.message || `${optionName(t, optionId)} requires: ${rule.targetOptionIds.map((id) => optionName(t, id)).join(" / ")}.`);
    } else {
      resetGroup(t, next, findOption(t, rule.optionId).group.id, notices, `because it requires ${rule.targetOptionIds.map((id) => optionName(t, id)).join(" / ")}`);
    }
  }
  return { selections: next, notices, blocked: null };
}

export function getOptionState(t, selections, groupId, optionId) {
  const r = selectOption(t, selections, groupId, optionId);
  return { disabled: !!r.blocked, reason: r.blocked?.message ?? "", hint: r.notices[0] ?? "" };
}
