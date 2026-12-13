import { useEffect, useRef } from "react";
import NodeImage from "./NodeImage.jsx";
import CropSelector from "./CropSelector.jsx";
import ExtendSelector from "./ExtendSelector.jsx";

export default function GarmentCanvas({
  canvas,
  nodes,
  guideImage,
  selectedId,
  onSelect,
  onGeometryChange,
  className = "",
  style,
  cropMode = false,
  onCropChange,
  onCropCancel,
  extendMode = false,
  onExtendChange,
  onExtendCancel,
  forceUnlockedNodeIds = [],
  renderFabric = true,
  onRenderPendingChange,
  largeResizeHandles = false,
}) {
  const rootRef = useRef(null);
  const dragRef = useRef(null);
  const pointerListenersRef = useRef(null);
  const ratio = canvas.width / canvas.height;

  const clearPointerListeners = () => {
    const listeners = pointerListenersRef.current;
    if (!listeners) return;
    document.removeEventListener("pointermove", listeners.move, true);
    document.removeEventListener("pointerup", listeners.end, true);
    document.removeEventListener("pointercancel", listeners.end, true);
    pointerListenersRef.current = null;
  };

  useEffect(() => () => clearPointerListeners(), []);

  const toUnits = (clientX, clientY) => {
    const r = rootRef.current.getBoundingClientRect();
    return {
      x: ((clientX - r.left) / r.width) * canvas.width,
      y: ((clientY - r.top) / r.height) * canvas.height,
    };
  };

  const startDrag = (e, node, mode) => {
    e.stopPropagation();
    e.preventDefault();
    const forceUnlocked = forceUnlockedNodeIds.includes(node.id);
    const blocked = (node.locked && !forceUnlocked) || cropMode || extendMode;
    if (blocked) return;
    onSelect?.(node.id);
    const p = toUnits(e.clientX, e.clientY);
    dragRef.current = {
      id: node.id,
      mode,
      pointerId: e.pointerId,
      startX: p.x,
      startY: p.y,
      startNode: { x: node.x, y: node.y, width: node.width, height: node.height },
    };
    // Keep receiving drag events after the pointer leaves the narrow garment
    // layer. This matters especially when moving tall trouser images.
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // Document-level capture listeners below keep the drag working if the
      // browser cannot capture this pointer on a transient resize handle.
    }
    clearPointerListeners();
    const move = (event) => moveDrag(event);
    const end = (event) => {
      if (event.pointerId !== dragRef.current?.pointerId) return;
      endDrag();
    };
    pointerListenersRef.current = { move, end };
    // Capture before React or another canvas layer can stop propagation.
    // This also keeps long trouser drags alive after leaving the image bounds.
    document.addEventListener("pointermove", move, true);
    document.addEventListener("pointerup", end, true);
    document.addEventListener("pointercancel", end, true);
  };

  const moveDrag = (e) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.pointerId) return;
    if (e.cancelable) e.preventDefault();
    const p = toUnits(e.clientX, e.clientY);
    const dx = p.x - d.startX;
    const dy = p.y - d.startY;
    if (d.mode === "move") {
      const geometry = {
        x: Math.round(d.startNode.x + dx),
        y: Math.round(d.startNode.y + dy),
      };
      onGeometryChange?.(d.id, geometry);
    } else {
      const direction = d.mode.slice("resize-".length);
      const west = direction.includes("w");
      const east = direction.includes("e");
      const north = direction.includes("n");
      const south = direction.includes("s");
      const width = Math.max(1, Math.round(d.startNode.width + (east ? dx : west ? -dx : 0)));
      const height = Math.max(1, Math.round(d.startNode.height + (south ? dy : north ? -dy : 0)));
      const geometry = {
        ...(west && { x: Math.round(d.startNode.x + d.startNode.width - width) }),
        ...(north && { y: Math.round(d.startNode.y + d.startNode.height - height) }),
        ...(east || west ? { width } : {}),
        ...(north || south ? { height } : {}),
      };
      onGeometryChange?.(d.id, geometry);
    }
  };

  const endDrag = () => {
    dragRef.current = null;
    clearPointerListeners();
  };

  return (
    <div
      ref={rootRef}
      className={`relative select-none ${className}`}
      style={{ aspectRatio: ratio, ...style }}
    >
      {guideImage && (
        <img
          src={guideImage}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
          style={{ objectFit: "contain" }}
          draggable={false}
        />
      )}

      {[...nodes]
        .sort((a, b) => a.zIndex - b.zIndex)
        .map((node) => {
          if (!node.visible) return null;
          const active = node.id === selectedId;
          const canEditNode = !node.locked || forceUnlockedNodeIds.includes(node.id);
          const canvasRect = rootRef.current?.getBoundingClientRect();
          const pixelWidth = (node.width / canvas.width) * (canvasRect?.width || canvas.width);
          const pixelHeight = (node.height / canvas.height) * (canvasRect?.height || canvas.height);
          const smallestPixelDimension = Math.min(pixelWidth, pixelHeight);
          const tinyNode = smallestPixelDimension < 30;
          const handleSize = Math.round(Math.max(8, Math.min(largeResizeHandles ? 16 : 12, smallestPixelDimension / 3)));
          const resizeHandles = [
            ["nw", "left-0 top-0 cursor-nwse-resize"],
            ["n", "left-1/2 top-0 cursor-ns-resize"],
            ["ne", "right-0 top-0 cursor-nesw-resize"],
            ["e", "right-0 top-1/2 cursor-ew-resize"],
            ["se", "right-0 bottom-0 cursor-nwse-resize"],
            ["s", "left-1/2 bottom-0 cursor-ns-resize"],
            ["sw", "left-0 bottom-0 cursor-nesw-resize"],
            ["w", "left-0 top-1/2 cursor-ew-resize"],
          ];
          const visibleResizeHandles = tinyNode
            ? resizeHandles.filter(([direction]) => ["nw", "ne", "se", "sw"].includes(direction))
            : resizeHandles;
          return (
            <div
              key={node.id}
              className="absolute"
              style={{
                left: `${(node.x / canvas.width) * 100}%`,
                top: `${(node.y / canvas.height) * 100}%`,
                width: `${(node.width / canvas.width) * 100}%`,
                height: `${(node.height / canvas.height) * 100}%`,
                transform: `rotate(${node.rotation || 0}deg) scaleX(${node.flipX ? -1 : 1}) scaleY(${node.flipY ? -1 : 1})`,
                zIndex: active && canEditNode ? Math.max(Number(node.zIndex) || 0, 100) : node.zIndex,
                cursor: !canEditNode ? "not-allowed" : (cropMode || extendMode) ? "default" : "move",
                touchAction: active && canEditNode && !cropMode && !extendMode ? "none" : undefined,
                outline: active && !cropMode && !extendMode ? "2px solid rgba(212,175,55,0.9)" : "none",
              }}
              onPointerDown={(e) => startDrag(e, node, "move")}
            >
   <NodeImage
  src={node.image}
  maskImage={node.maskImage}
  crop={node.crop}
  tint={node.tint}
  textureBoxRatio={node.width / node.height}
  textureSpace={{
    x: node.fabricSpaceX ?? node.x,
    y: node.fabricSpaceY ?? node.y,
    w: node.width,
    h: node.height,
    canvasW: node.fabricCanvasW ?? canvas.width,
  }}
  renderFabric={renderFabric}
  nodeId={node.id}
  onRenderPendingChange={onRenderPendingChange}
  pocketLayer={node.pocketLayer || node.id.startsWith("pocket-")}
  embroidery={node.embroidery}
  svgButton={node.svgButton}
  buttonColor={node.buttonColor}
/>
              {active && canEditNode && !cropMode && !extendMode && (
                <>
                  {visibleResizeHandles.map(([direction, position]) => (
                    <div
                      key={direction}
                      role="button"
                      aria-label={`Resize ${node.name} from ${direction}`}
                      className={`absolute z-50 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-ink bg-gold shadow ${position}`}
                      style={{
                        width: largeResizeHandles && (direction === "e" || direction === "w") ? Math.max(20, handleSize) : handleSize,
                        height: largeResizeHandles && (direction === "e" || direction === "w") ? Math.max(32, handleSize) : handleSize,
                        touchAction: "none",
                      }}
                      onPointerDown={(e) => startDrag(e, node, `resize-${direction}`)}
                    />
                  ))}
                </>
              )}

              {cropMode && active && (
                <CropSelector
                  crop={node.crop}
                  onCommit={(c) => onCropChange?.(node.id, c)}
                  onCancel={onCropCancel}
                />
              )}
            </div>
          );
        })}

      {extendMode && selectedId && nodes.find(n => n.id === selectedId) && (
        <ExtendSelector
          node={nodes.find((n) => n.id === selectedId)}
          canvas={canvas}
          onCommit={(rect) => onExtendChange?.(selectedId, rect)}
          onCancel={onExtendCancel}
        />
      )}
    </div>
  );
}
