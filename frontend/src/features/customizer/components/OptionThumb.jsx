import { useMemo } from "react";
import GarmentCanvas from "./GarmentCanvas.jsx";
import { resolveGarment } from "../engine/configurationResolver.js";

export default function OptionThumb({ template, selections, groupId, optionId, fabricId, focus, view = "front", paintSide = "front" }) {
  const nodes = useMemo(() => {
    const resolved = resolveGarment(template, { ...selections, [groupId]: optionId }, { fabricId });
    // 👈 Yahan hum filter laga rahe hain taaki sirf active view wale nodes dikhein
    const visibleNodes = resolved.nodes.filter(n =>
      (n.view || "front") === view &&
      (view !== "paint" || !n.paintSide || n.paintSide === paintSide)
    );
    return visibleNodes;
  }, [template, selections, groupId, optionId, fabricId, view, paintSide]);

  return (
    <div className="relative w-full overflow-hidden bg-[#f1f1ef]" style={{ aspectRatio: `${focus.width} / ${focus.height}` }}>
      <div className="absolute" style={{ width: `${(template.canvas.width / focus.width) * 100}%`, left: `${(-focus.x / focus.width) * 100}%`, top: `${(-focus.y / focus.height) * 100}%` }}>
        <GarmentCanvas canvas={template.canvas} nodes={nodes} className="w-full" renderFabric={false} />
      </div>
    </div>
  );
}
