import { Fragment } from "react";
import GarmentCanvas from "./GarmentCanvas.jsx";

export default function CustomFabricOrderPreview({ customizer, className = "" }) {
  const textures = customizer?.preview_textures || {};
  const nodes = customizer?.preview_nodes?.map((node) => node.tint?.texture && textures[node.tint.texture]
    ? { ...node, tint: { ...node.tint, texture: textures[node.tint.texture] } }
    : node);
  const canvas = customizer?.canvas;
  if (!Array.isArray(nodes) || !nodes.length || !canvas?.width || !canvas?.height) return null;

  return (
    <div className={`pointer-events-none overflow-hidden bg-[#F5F1E9] ${className}`} aria-label={`Custom ${customizer.view || "product"} view`}>
      <GarmentCanvas
        canvas={canvas}
        nodes={nodes}
        className="h-full w-full"
      />
    </div>
  );
}

export function CustomFabricOrderDetails({ customizer }) {
  if (!customizer) return null;
  const fabrics = customizer.selected_fabric_names;
  const layers = Object.entries(fabrics?.layers || {});
  const choices = customizer.selection_summary || [];

  return (
    <details className="mt-3 group">
      <summary className="cursor-pointer text-[11px] uppercase tracking-wide text-muted transition hover:text-ink">
        Selected custom design
      </summary>
      <div className="mt-2 rounded-md bg-[#fafafa] p-3 text-[11px]">
        {(fabrics?.main || fabrics?.collar || layers.length > 0) && (
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5">
            {fabrics?.main && <><dt className="text-muted">Main fabric</dt><dd className="text-ink">{fabrics.main}</dd></>}
            {fabrics?.collar && <><dt className="text-muted">Collar fabric</dt><dd className="text-ink">{fabrics.collar}</dd></>}
            {layers.map(([node, name]) => <Fragment key={node}><dt className="text-muted">{node}</dt><dd className="text-ink">{name}</dd></Fragment>)}
            {customizer.button_color && <><dt className="text-muted">Button color</dt><dd className="text-ink">{customizer.button_color}</dd></>}
          </dl>
        )}
        {choices.length > 0 && (
          <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-border pt-2">
            {choices.map(({ group, option }) => <Fragment key={`${group}-${option}`}><dt className="text-muted">{group}</dt><dd className="text-ink">{option}</dd></Fragment>)}
          </dl>
        )}
      </div>
    </details>
  );
}
