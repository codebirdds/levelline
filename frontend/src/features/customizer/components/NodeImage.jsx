import { useEffect, useId, useState } from "react";
import {
  normalizeCrop,
  getCropBBox,
  isFullRect,
} from "../engine/cropUtils.js";
import { resolveImageSrc } from "../storage/assetStorage.js";
import { renderFabricImage } from "../engine/fabricRender.js";

export default function NodeImage({
  src,
  maskImage,
  crop,
  tint,
  embroidery,
  svgButton = false,
  buttonColor = "#292929",
  className = "",
  style,
  textureBoxRatio = 1,
  textureSpace = null,
  pocketLayer = false,
  renderFabric = true,
  debugLabel = "unknown node",
  nodeId,
  onRenderPendingChange,
}) {
  const rawId = useId().replace(/[:]/g, "");
  const maskId = `mk-${rawId}`;
  const filterId = `fl-${rawId}`;
  const patternId = `pt-${rawId}`;
  const alphaMaskId = `am-${rawId}`;

  const resolved = resolveImageSrc(src);
  const resolvedMask = resolveImageSrc(maskImage || src);
  const tex = tint?.texture ? resolveImageSrc(tint.texture) : "";
  const textureTile = Math.max(0.05, Math.min(1, Number(tint?.tile) || 1));
  const [textureRatio, setTextureRatio] = useState(1);

  const c = normalizeCrop(crop);
  const isFull = isFullRect(c);

  useEffect(() => {
    if (!tex || !renderFabric) {
      setTextureRatio(1);
      return undefined;
    }
    let active = true;
    const textureImage = new Image();
    textureImage.onload = () => {
      if (active && textureImage.naturalHeight) {
        setTextureRatio(textureImage.naturalWidth / textureImage.naturalHeight);
      }
    };
    textureImage.src = tex;
    return () => {
      active = false;
    };
  }, [tex, renderFabric]);

  const patternWidth = 100 * textureTile;
  const patternHeight = Math.max(1, (patternWidth * textureBoxRatio) / textureRatio);

  const [pocketBounds, setPocketBounds] = useState(null);

  useEffect(() => {
    if (!resolvedMask || !embroidery?.text?.trim()) {
      setPocketBounds(null);
      return undefined;
    }
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      try {
        const width = img.naturalWidth;
        const height = img.naturalHeight;
        if (!width || !height) {
          setPocketBounds(null);
          return;
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          setPocketBounds(null);
          return;
        }
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const pixels = ctx.getImageData(0, 0, width, height).data;
        let minX = width, minY = height, maxX = -1, maxY = -1;
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const alpha = pixels[(y * width + x) * 4 + 3];
            if (alpha > 10) {
              minX = Math.min(minX, x);
              minY = Math.min(minY, y);
              maxX = Math.max(maxX, x);
              maxY = Math.max(maxY, y);
            }
          }
        }
        if (maxX >= minX && maxY >= minY) {
          setPocketBounds({
            x: minX,
            y: minY,
            width: maxX - minX + 1,
            height: maxY - minY + 1,
            imageWidth: width,
            imageHeight: height,
          });
        } else {
          setPocketBounds(null);
        }
      } catch (error) {
        console.error("Embroidery pocket bounds calculation failed:", error);
        setPocketBounds(null);
      }
    };
    img.onerror = () => {
      if (!cancelled) setPocketBounds(null);
    };
    img.src = resolvedMask;
    return () => {
      cancelled = true;
    };
  }, [resolvedMask, embroidery?.text]);

  // ---- Realistic fabric (canvas compositing) ----
  const canRenderFabric =
    renderFabric && !!tex && !!textureSpace && !maskImage && !svgButton && !tint?.color;
  const mirrorTex = tint?.mirror !== false;
  const spaceKey = textureSpace
    ? [textureSpace.x, textureSpace.y, textureSpace.w, textureSpace.h, textureSpace.canvasW].join("|")
    : "";
  const [fabricResult, setFabricResult] = useState(null);
  const [fabricFailed, setFabricFailed] = useState(false);
  const renderKey = [resolved, tex, textureTile, mirrorTex, pocketLayer, spaceKey].join("|");

  useEffect(() => {
    if (!canRenderFabric) {
      setFabricResult(null);
      setFabricFailed(false);
      return undefined;
    }
    let cancelled = false;
    const startedAt = performance.now();
    setFabricFailed(false);
    renderFabricImage({
      garmentSrc: resolved,
      textureSrc: tex,
      tile: textureTile,
      mirror: mirrorTex,
      pocketLayer,
      space: textureSpace,
    })
      .then((url) => {
        if (!cancelled) {
          setFabricResult({ key: renderKey, url });
        }
      })
      .catch((error) => {
        console.warn("Fabric render failed (CORS check karo):", error);
        if (!cancelled) {
          setFabricFailed(true);
        }
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canRenderFabric, renderKey]);

  const usingRenderedFabric = canRenderFabric && !fabricFailed && !!fabricResult;
  const fabricPending = canRenderFabric && !fabricFailed && fabricResult?.key !== renderKey;
  const showLegacyTint = !!tint && !usingRenderedFabric;
  const garmentHref = usingRenderedFabric ? fabricResult.url : resolved;

  useEffect(() => {
    if (!onRenderPendingChange || !nodeId) return undefined;
    onRenderPendingChange(nodeId, fabricPending);
    return () => onRenderPendingChange(nodeId, false);
  }, [nodeId, onRenderPendingChange, fabricPending]);

  if (svgButton) {
    return (
      <svg viewBox="0 0 100 100" className={`h-full w-full ${className}`} style={{ pointerEvents: "none", ...style }} aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill={buttonColor} stroke="#151515" strokeWidth="5" />
        <circle cx="50" cy="50" r="39" fill="none" stroke="#ffffff" strokeOpacity=".32" strokeWidth="3" />
        <circle cx="38" cy="38" r="4.2" fill="#e6e1d6" />
        <circle cx="62" cy="38" r="4.2" fill="#e6e1d6" />
        <circle cx="38" cy="62" r="4.2" fill="#e6e1d6" />
        <circle cx="62" cy="62" r="4.2" fill="#e6e1d6" />
      </svg>
    );
  }

  const bbox = getCropBBox(c);

  const imgX = (-bbox.x * 100) / bbox.w;
  const imgY = (-bbox.y * 100) / bbox.h;
  const imgW = 10000 / bbox.w;
  const imgH = 10000 / bbox.h;

  const toVB = (x, y) => [
    ((x - bbox.x) * 100) / bbox.w,
    ((y - bbox.y) * 100) / bbox.h,
  ];

  const shapeSvg =
    c.type === "polygon" ? (
      <polygon
        points={c.points
          .map(([x, y]) => {
            const [vx, vy] = toVB(x, y);
            return `${vx},${vy}`;
          })
          .join(" ")}
        fill="white"
      />
    ) : (
      <rect x="0" y="0" width="100" height="100" fill="white" />
    );

  if (!resolved) return null;

  if (isFull && !tint && !maskImage && !embroidery) {
    return (
      <img
        src={resolved}
        draggable={false}
        className={`h-full w-full select-none ${className}`}
        style={{ objectFit: "fill", pointerEvents: "none", ...style }}
      />
    );
  }

  let embroideryPosition = null;
  if (pocketBounds) {
    const visibleX = imgX + (pocketBounds.x / pocketBounds.imageWidth) * imgW;
    const visibleY = imgY + (pocketBounds.y / pocketBounds.imageHeight) * imgH;
    const visibleWidth = (pocketBounds.width / pocketBounds.imageWidth) * imgW;
    const visibleHeight = (pocketBounds.height / pocketBounds.imageHeight) * imgH;
    embroideryPosition = {
      x: visibleX + visibleWidth / 2,
      y: visibleY + visibleHeight * 0.4,
      width: visibleWidth * 0.68,
      fontSize: visibleHeight * 0.18,
    };
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ pointerEvents: "none", ...style }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          filter: fabricPending ? "blur(3px)" : undefined,
          transition: "filter 160ms ease-out",
        }}
      >
        <defs>
          {!isFull && (
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
              <g filter={c.feather > 0 ? `url(#${filterId})` : undefined}>{shapeSvg}</g>
            </mask>
          )}

          {c.feather > 0 && (
            <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation={c.feather / 10} />
            </filter>
          )}

          {(tint || maskImage || embroidery) && (
            <mask
              id={alphaMaskId}
              maskUnits="userSpaceOnUse"
              maskContentUnits="userSpaceOnUse"
              x="0" y="0" width="100" height="100"
              style={{ maskType: "alpha" }}
            >
              <image href={resolvedMask} x={imgX} y={imgY} width={imgW} height={imgH} preserveAspectRatio="none" />
            </mask>
          )}

          {showLegacyTint && tex && (
            <pattern id={patternId} patternUnits="userSpaceOnUse" width={patternWidth} height={patternHeight}>
              <image href={tex} x="0" y="0" width={patternWidth} height={patternHeight} preserveAspectRatio="none" />
            </pattern>
          )}
        </defs>

        {/* Garment (ya ready-made fabric render) */}
        <image
          href={garmentHref}
          x={imgX}
          y={imgY}
          width={imgW}
          height={imgH}
          preserveAspectRatio="none"
          mask={maskImage ? `url(#${alphaMaskId})` : !isFull ? `url(#${maskId})` : undefined}
        />

        {/* Purana tint: sirf color-only fabrics ya fallback ke liye */}
        {showLegacyTint && (
          <g mask={!isFull ? `url(#${maskId})` : undefined}>
            {tint.color && (
              <rect
                x="0" y="0" width="100" height="100"
                fill={tint.color}
                style={{ mixBlendMode: "color" }}
                mask={`url(#${alphaMaskId})`}
              />
            )}
            {tex && (
              <rect
                x="0" y="0" width="100" height="100"
                fill={`url(#${patternId})`}
                style={{ mixBlendMode: tint.blend || "multiply" }}
                mask={`url(#${alphaMaskId})`}
              />
            )}
          </g>
        )}

        {embroidery?.text?.trim() && embroideryPosition && (
          <g mask={`url(#${alphaMaskId})`}>
            <text
              x={embroideryPosition.x}
              y={embroideryPosition.y}
              textAnchor="middle"
              dominantBaseline="middle"
              textLength={embroideryPosition.width}
              lengthAdjust="spacingAndGlyphs"
              fill={embroidery.color || "#161616"}
              style={{
                fontFamily: embroidery.fontFamily,
                fontStyle: embroidery.fontStyle,
                fontWeight: embroidery.fontWeight,
                fontSize: embroideryPosition.fontSize,
                letterSpacing: 0.15,
                stroke: "rgba(0,0,0,0.12)",
                strokeWidth: 0.12,
                paintOrder: "stroke",
              }}
            >
              {embroidery.text}
            </text>
          </g>
        )}
      </svg>
      {fabricPending && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-white/20 backdrop-blur-[1px]"
          role="progressbar"
          aria-label="Updating garment preview"
        >
          <span className="size-3 animate-spin rounded-full border-2 border-white/70 border-t-ink/80 shadow-sm" />
        </div>
      )}
    </div>
  );
}
