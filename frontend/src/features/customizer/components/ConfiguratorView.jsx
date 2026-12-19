import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { axiosConfig } from "../../../api/axiosConfig.js";
import GarmentCanvas from "./GarmentCanvas.jsx";
import EmbroideryPanel from "./EmbroideryPanel.jsx";
import CustomizerCanvasLoader from "../customer/CustomizerCanvasLoader.jsx";
import CustomizerProfileMenu from "../customer/CustomizerProfileMenu.jsx";
import MobileMenu from "../../../components/layout/MobileMenu.jsx";
import { TYPE } from "../../../components/common/typography";
import { formatCurrency } from "../../../utils/formatCurrency";
import { defaultFabricId, defaultSelections, getOptionState, resolveGarment, selectOption } from "../engine/configurationResolver.js";
import { getOptionDisplayLabel } from "../engine/optionDisplayLabel.js";
import { getSections } from "../engine/previewFocus.js";
import { resolveImageSrc } from "../storage/assetStorage.js";
import { toPng } from "html-to-image";
import { selectIsAuthed } from "../../auth/authSlice";
import "./ConfiguratorView.mobile.css";

const Check = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
);
function PanelImage({ src, fallbackSrc, alt = "", className = "", imageClassName = "" }) {
  const primarySrc = resolveImageSrc(src);
  const resolvedFallbackSrc = fallbackSrc ? resolveImageSrc(fallbackSrc) : "";
  const [sourceOverride, setSourceOverride] = useState({ primary: "", source: "" });
  const [loadedSource, setLoadedSource] = useState("");
  const [failedSource, setFailedSource] = useState("");
  const activeSrc = sourceOverride.primary === primarySrc ? sourceOverride.source : primarySrc;
  const isLoaded = loadedSource === activeSrc;
  const hasFailed = failedSource === activeSrc;

  return (
    <span className={`relative grid min-w-0 shrink-0 place-items-center overflow-hidden ${className}`} aria-hidden={alt ? undefined : "true"}>
      {!isLoaded && !hasFailed && <span className="pointer-events-none absolute inset-0 z-[1] grid place-items-center" aria-hidden="true"><span className="size-3 animate-spin rounded-full border-2 border-[#dedbd6] border-t-[#f58216]" /></span>}
      {activeSrc && !hasFailed && <img
        src={activeSrc}
        alt={alt}
        className={`h-full w-full max-h-full max-w-full object-contain ${imageClassName}`}
        style={{ width: "100%", height: "100%", maxWidth: "100%", maxHeight: "100%", objectFit: "contain", ...(isLoaded ? {} : { opacity: 0 }) }}
        onLoad={() => setLoadedSource(activeSrc)}
        onError={() => {
          if (resolvedFallbackSrc && activeSrc === primarySrc) {
            setSourceOverride({ primary: primarySrc, source: resolvedFallbackSrc });
            return;
          }
          setFailedSource(activeSrc);
        }}
      />}
    </span>
  );
}
const delta = (n) => (n ? `+${formatCurrency(n)}` : "");
const POCKET_PANEL_IMAGES = {
  "pocket-point": "/panel-image/standard.png",
  "pocket-rounded": "/panel-image/round.png",
  "pocket-square": "/panel-image/staight.png",
  "pocket-with-flap": "/panel-image/with-flap.png",
  "pocket-double-welted": "/panel-image/double-welted.png",
  "pocket-patched": "/panel-image/patched.png",
  "pocket-with-flap-x3": "/panel-image/with-flap-x3.png",
  "pocket-double-welted-x3": "/panel-image/double-welted-x3.png",
};
const BACK_STYLE_PANEL_IMAGES = {
  "back-coat-1": "/panel-image/center-vent.png",
  "back-coat-2": "/panel-image/side-vents.png",
};
const WAISTCOAT_PANEL_IMAGES = {
  "no-waistcoat": "/panel-image/single-breasted-waistcoat.png",
  "single-breasted": "/panel-image/single-breasted-waistcoat.png",
  "double-breasted": "/panel-image/double-breasted-waistcoat.png",
};
const TROUSER_STYLE_PANEL_IMAGES = {
  "paint-style-1": "/panel-image/bell-bottom.png",
  "paint-style-2": "/panel-image/straight-fit.png",
  "paint-style-3": "/panel-image/regular-fit.png",
  "paint-style-4": "/panel-image/loose-fit.png",
};
const COLLAR_PANEL_IMAGES = {
  "collar-buttondown": "/panel-image/cutaway.png",
  "collar-club": "/panel-image/club-collar.png",
  "collar-band": "/panel-image/classic.png",
  "collar-cutaway": "/panel-image/spread.png",
  "collar-point": "/panel-image/large.png",
  "collar-wing": "/panel-image/mandarin.png",
  "buttondown-collar": "/panel-image/button-down.png",
  "shallow-collar": "/panel-image/shallow.png",
};
const COLLAR_CUSTOMIZER_FALLBACKS = {
  "collar-buttondown": "/customizer/collar-buttondown.png",
  "collar-club": "/customizer/collar-club.png",
  "collar-band": "/customizer/collar-band.png",
  "collar-cutaway": "/customizer/collar-cutaway.png",
  "collar-point": "/customizer/collar-point.png",
  "collar-wing": "/customizer/collar-wing.png",
  "buttondown-collar": "/customizer/buttondown-collar.png",
  "shallow-collar": "/customizer/shallow-collar.png",
};
const OPTION_PANEL_IMAGE_CLASS = "mx-auto h-[52px] w-[42px] max-w-full";
const SUIT_PANTS_FABRIC_NODES = ["product-pant", "pants-front", "pants-back", "pants-waistcoat", "paint-model-front", "paint-model-back"];
const SUIT_WAISTCOAT_FABRIC_NODES = ["waistcoat-single", "waistcoat-double"];
const SUIT_INSIDE_FABRIC_NODES = ["coat-product-middle", "coat-product-bottom"];
const SUIT_COAT_STYLE_CHOICES = [
  { id: "single-1-button", name: "Single-breasted 1 button", image: "/panel-image/single-bursted.png", coatStyleId: "notch", countGroupId: "single-button-count", countOptionId: "single-1-button" },
  { id: "single-2-buttons", name: "Single-breasted 2 buttons", image: "/panel-image/single-bursted-2.png", coatStyleId: "notch", countGroupId: "single-button-count", countOptionId: "single-2-buttons" },
  { id: "double-2-buttons", name: "Double-breasted 2 buttons", image: "/panel-image/double-bursted.png", coatStyleId: "shawl", countGroupId: "double-button-count", countOptionId: "double-2-buttons" },
  { id: "double-4-buttons", name: "Double-breasted 4 buttons", image: "/panel-image/double-bursted-4.png", coatStyleId: "shawl", countGroupId: "double-button-count", countOptionId: "double-4-buttons" },
  { id: "double-6-buttons", name: "Double-breasted 6 buttons", image: "/panel-image/bouble-bursted-6.png", coatStyleId: "shawl", countGroupId: "double-button-count", countOptionId: "double-6-buttons" },
  { id: "mandarin", name: "Mandarin", image: "/panel-image/mandarine.png", coatStyleId: "mandarin", thumbnailScaleX: 1.12 },
];
const DOUBLE_BREASTED_LAPEL_WIDTHS = {
  Peak: [
    { label: "Slim", optionId: "shawl-2" },
    { label: "Standard", optionId: "shawl-6" },
    { label: "Wide", optionId: "shawl-1" },
  ],
  Shawl: [
    { label: "Slim", optionId: "shawl-5" },
    { label: "Standard", optionId: "shawl-4" },
    { label: "Wide", optionId: "shawl-3" },
  ],
  Notch: [
    { label: "Slim", optionId: "shawl-7" },
    { label: "Standard", optionId: "double-breasted-notch-standard" },
    { label: "Wide", optionId: "double-breasted-notch-wide" },
  ],
};
const SINGLE_BREASTED_LAPEL_WIDTHS = {
  Peak: [
    { label: "Slim", optionId: "notch-5" },
    { label: "Standard", optionId: "notch-4" },
    { label: "Wide", optionId: "notch-1" },
  ],
  Notch: [
    { label: "Slim", optionId: "single-breasted-notch-slim" },
    { label: "Standard", optionId: "notch-2" },
    { label: "Wide", optionId: "single-breasted-notch-wide" },
  ],
  Shawl: [
    { label: "Slim", optionId: "notch-3" },
    { label: "Standard", optionId: "single-breasted-shawl-standard" },
    { label: "Wide", optionId: "single-breasted-shawl-wide" },
  ],
};
const getLapelStyleForOption = (widthOptions, optionId) =>
  Object.entries(widthOptions).find(([, options]) => options.some((option) => option.optionId === optionId))?.[0] || "Peak";

function OptionIllustration({ group, option, compact = false }) {
  const id = `${group.id} ${option.id} ${option.name}`.toLowerCase();
  const illustrationClass = compact ? "mx-auto h-8 w-10 max-w-full" : OPTION_PANEL_IMAGE_CLASS;
  if (group.id === "paint-style") {
    const image = TROUSER_STYLE_PANEL_IMAGES[option.id];
    return image ? <PanelImage src={image} className={illustrationClass} /> : null;
  }
  if (group.id === "collar-style") {
    const image = COLLAR_PANEL_IMAGES[option.id];
    return image ? <PanelImage src={image} fallbackSrc={COLLAR_CUSTOMIZER_FALLBACKS[option.id]} className={illustrationClass} /> : null;
  }
  if (group.id === "back-coat-style") {
    const image = BACK_STYLE_PANEL_IMAGES[option.id];
    return image ? <PanelImage src={image} className={illustrationClass} /> : null;
  }
  if (group.id === "waistcoat-style") {
    const image = WAISTCOAT_PANEL_IMAGES[option.id];
    if (!image) return null;
    return (
      <span className={`relative mx-auto block max-w-full ${compact ? "h-8 w-10" : "h-[52px] w-[42px]"}`}>
        <PanelImage src={image} className={`h-full w-full ${option.id === "no-waistcoat" ? "opacity-35" : ""}`} />
        {option.id === "no-waistcoat" && <svg viewBox="0 0 100 82" className="absolute inset-0 h-full w-full" fill="none" stroke="#77736e" strokeWidth="2.5" aria-hidden="true"><path d="m25 17 50 48M75 17 25 65" /></svg>}
      </span>
    );
  }
  if (group.id.toLowerCase().includes("pocket")) {
    if (option.id === "no-pocket") {
      return (
        <span className={`relative mx-auto block max-w-full ${compact ? "h-8 w-10" : "h-[52px] w-[42px]"}`} aria-hidden="true">
          <PanelImage src={POCKET_PANEL_IMAGES["pocket-square"]} className="h-full w-full opacity-40" />
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M0 100 100 0" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
        </span>
      );
    }
    const pocketImage = POCKET_PANEL_IMAGES[option.id];
    return pocketImage
      ? <PanelImage src={pocketImage} className={illustrationClass} />
      : <span className={`${illustrationClass} block`} aria-hidden="true" />;
  }
  const stroke = "#333333";
  const isPocket = id.includes("pocket");
  const isCollar = id.includes("collar");
  const isTrouser = id.includes("paint") || id.includes("trouser") || id.includes("pant");
  const isCoat = id.includes("coat") || id.includes("lapel") || id.includes("breasted") || id.includes("jacket");
  const buttonCount = Number(id.match(/\b(1|2|4|6)\s*button/)?.[1]) || (id.includes("single") ? 1 : 2);

  return (
    <svg viewBox="0 0 100 82" className={`${illustrationClass} block`} fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {isPocket ? (
        id.includes("no-pocket") ? (
          <><path d="M29 18h42v48H29z" stroke="#c4c1bb" strokeDasharray="3 4" /><path d="M38 43h24" stroke="#a49f97" /></>
        ) : id.includes("round") ? (
          <path d="M31 18h38v32c0 12-8 20-19 20s-19-8-19-20V18Z" />
        ) : id.includes("square") || id.includes("patched") ? (
          <path d="M31 18h38v49H31z" />
        ) : (
          <path d="M31 18h38v34L50 68 31 52V18Z" />
        )
      ) : isCollar ? (
        id.includes("band") ? <path d="M31 19c4-7 11-10 19-10s15 3 19 10l-4 24-15 8-15-8-4-24Z" />
          : id.includes("button") ? <><path d="M29 16c5-6 12-9 21-9s16 3 21 9l-9 30-12-9-12 9-9-30Z" /><circle cx="63" cy="19" r="2" /></>
            : id.includes("spread") || id.includes("cutaway") ? <path d="M30 12c5-4 12-6 20-6s15 2 20 6l-8 46-12-13-12 13-8-46Z" />
              : <path d="M31 11c5-4 11-5 19-5s14 1 19 5l-8 48-11-12-11 12-8-48Z" />
      ) : isTrouser ? (
        <path d="M34 10h32l-3 25 8 38H53l-3-31-3 31H29l8-38-3-25Z" />
      ) : isCoat ? (
        <><path d="M36 9h28l13 12-5 54H28l-5-54L36 9Z" /><path d="m36 9 14 17 14-17M50 26l-8 20 8 7 8-7-8-20ZM50 53v22" />
          {Array.from({ length: Math.min(buttonCount, 3) }, (_, index) => <circle key={index} cx="54" cy={58 + index * 6} r="1.2" fill={stroke} />)}
        </>
      ) : (
        <><path d="M31 15h38v52H31z" /><path d="M31 27h38M50 15v52" /><circle cx="61" cy="37" r="1.6" fill={stroke} /></>
      )}
    </svg>
  );
}

function SectionIllustration({ id, title, compact = false }) {
  const label = `${id} ${title}`.toLowerCase();
  return (
    <svg viewBox="0 0 24 24" className={`${compact ? "size-4" : "size-5"} shrink-0`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {label.includes("fabric") ? <><path d="M4 5h16v14H4z" /><path d="m4 9 4-4m1 14 10-10m-3 10 4-4" /></>
        : label.includes("style") ? <><circle cx="6" cy="7" r="2.5" /><circle cx="6" cy="17" r="2.5" /><path d="m8 8 11 10M8 16 19 6M8.5 12l10.5 6" /></>
          : label.includes("pocket") ? <path d="M6 4h12v10a6 6 0 0 1-12 0V4Z" />
            : label.includes("collar") ? <><path d="m5 5 7 5 7-5-3 14-4-5-4 5L5 5Z" /><path d="m8 4 4 6 4-6" /></>
            : label.includes("button") ? <><circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><circle cx="8" cy="16" r="3" /><circle cx="16" cy="16" r="3" /></>
              : <><path d="m4 19 5-1 10-10-4-4L5 14l-1 5Z" /><path d="m13 6 4 4" /></>}
    </svg>
  );
}

const embroideryInitial = (template) => {
  const cfg = template.embroidery;
  if (!cfg) return null;
  return {
    text: "",
    fontId: cfg.fonts?.[0]?.id ?? null,
    threadColorId: cfg.threadColors?.[0]?.id ?? null,
  };
};

function FabricSwatch({ fabric, active, onPick, showPrice = true, showTrouserPrice = false }) {
  const tex = fabric.image || (fabric.texture ? resolveImageSrc(fabric.texture) : "");
  const tile = Math.max(0.05, Math.min(1, Number(fabric.tile) || 1));
  const [fabricName, fabricDetail] = String(fabric.name || "Fabric").split(/\s*[·|]\s*/, 2);
  const price = (Number(fabric.priceDelta) || 0)
    + (showTrouserPrice ? Number(fabric.trouserPrice) || 0 : 0);
  return (
    <button type="button" onClick={onPick} aria-pressed={active} className="group min-w-0 text-left">
      <span className={`relative block aspect-[4/3] overflow-hidden rounded-lg border transition ${active ? "border-ink ring-1 ring-ink" : "border-border group-hover:border-[#808080]"}`}
        style={{ backgroundColor: fabric.image ? "#e9e6df" : fabric.color, backgroundImage: tex ? `url("${tex}")` : "none", backgroundSize: tex ? (fabric.image ? "cover" : `${tile * 100}% ${tile * 100}%`) : "none", backgroundRepeat: tex && !fabric.image ? "repeat" : "no-repeat", backgroundPosition: "center", backgroundBlendMode: fabric.image ? "normal" : "multiply" }}>
        {active && <span className="absolute right-2 top-2 flex size-5 items-center justify-center rounded-full bg-white text-ink shadow"><Check /></span>}
      </span>
      <span className="mt-2 flex items-baseline justify-between gap-2 font-sans text-[13px] leading-tight text-[#222]">
        <span className="min-w-0 truncate">{fabricName}</span>
        {showPrice && <span className="shrink-0 text-[#665c4e]">{price > 0 ? formatCurrency(price) : "Included"}</span>}
      </span>
      {(fabricDetail || fabric.description) && <span className="mt-1 block truncate font-sans text-xs text-[#858078]">{fabricDetail || fabric.description}</span>}
    </button>
  );
}

async function getFabricReferenceBlob(fabric) {
  if (!fabric) return null;
  const source = fabric.texture || fabric.image;
  if (source) {
    try {
      const response = await fetch(resolveImageSrc(source));
      if (response.ok) {
        const blob = await response.blob();
        if (["image/png", "image/jpeg", "image/webp"].includes(blob.type)) return blob;
      }
    } catch {
      // A solid color swatch below still gives the image model a usable reference.
    }
  }
  if (!fabric.color || typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.fillStyle = fabric.color;
  context.fillRect(0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

function AIReferenceFabric({ fabric, label }) {
  if (!fabric) return null;
  const texture = fabric.texture ? resolveImageSrc(fabric.texture) : "";
  const image = fabric.image ? resolveImageSrc(fabric.image) : "";
  const tile = Math.max(0.05, Math.min(1, Number(fabric.tile) || 1));
  return <div className="final-ai-reference-fabric">
    <span className="final-ai-reference-swatch" style={{
      backgroundColor: fabric.color || "#e9e6df",
      backgroundImage: texture || image ? `url("${texture || image}")` : "none",
      backgroundSize: texture ? `${tile * 100}% ${tile * 100}%` : "cover",
      backgroundRepeat: texture ? "repeat" : "no-repeat",
      backgroundBlendMode: texture ? "multiply" : "normal",
    }} />
    <span className="final-ai-reference-label">{label}</span>
  </div>;
}

function FinalAIImageLoader({ label }) {
  return <div className="final-ai-image-loader" role="status" aria-live="polite">
    <span className="final-ai-loading-pill"><span className="final-ai-image-spinner" aria-hidden="true" /><span>{label}</span></span>
  </div>;
}

export default function ConfiguratorView({ product, template, onAddToCart, onRequireLogin, initialCustomization = null, actionLabel = "Add to cart", embedded = false }) {
  const sections = useMemo(() => getSections(template), [template]);
  const isAuthed = useSelector(selectIsAuthed);
  const [selections, setSelections] = useState(() => initialCustomization?.selections || defaultSelections(template));
  const [fabricId, setFabricId] = useState(() => template.fabrics?.some((fabric) => fabric.id === initialCustomization?.fabricId) ? initialCustomization.fabricId : defaultFabricId(template));
  const [collarFabricId, setCollarFabricId] = useState(() => initialCustomization?.collarFabricId ?? null);
  const [nodeFabricIds, setNodeFabricIds] = useState(() => initialCustomization?.nodeFabricIds || {});
  const [mixMatchMode, setMixMatchMode] = useState("same");
  const [insideFabricPickerOpen, setInsideFabricPickerOpen] = useState(false);
  const [collarFabricPickerOpen, setCollarFabricPickerOpen] = useState(false);
  const [buttonColor, setButtonColor] = useState(() => initialCustomization?.buttonColor || "#292929");
  const [doubleBreastedLapelStyle, setDoubleBreastedLapelStyle] = useState(() => {
    const initialSelections = initialCustomization?.selections || defaultSelections(template);
    return getLapelStyleForOption(DOUBLE_BREASTED_LAPEL_WIDTHS, initialSelections["lapel-shawl"]);
  });
  const [singleBreastedLapelStyle, setSingleBreastedLapelStyle] = useState(() => {
    const initialSelections = initialCustomization?.selections || defaultSelections(template);
    return getLapelStyleForOption(SINGLE_BREASTED_LAPEL_WIDTHS, initialSelections["lapel-notch"]);
  });
  const [notices, setNotices] = useState([]);
  const [blocked, setBlocked] = useState("");
  const [zoom, setZoom] = useState(1);
  const [embroidery, setEmbroidery] = useState(() => initialCustomization?.embroidery || embroideryInitial(template));
  const [optionsOpen, setOptionsOpen] = useState(() => typeof window === "undefined" || window.innerWidth >= 1024);
  const [siteMenuOpen, setSiteMenuOpen] = useState(false);
  const [activeOptionGroupId, setActiveOptionGroupId] = useState("style");
  const [mobileDetailsOpen, setMobileDetailsOpen] = useState(false);
  const [pendingRenderNodes, setPendingRenderNodes] = useState(() => new Set());
  const [fabricChangePending, setFabricChangePending] = useState(true);
  const [loadedPreviewAssetSources, setLoadedPreviewAssetSources] = useState(null);
  const [studioEnhancement, setStudioEnhancement] = useState({ key: "", status: "idle", image: "" });
  const [photoEnhancement, setPhotoEnhancement] = useState({ key: "", status: "idle", image: "" });
  const [waistcoatStudioEnhancement, setWaistcoatStudioEnhancement] = useState({ key: "", status: "idle", image: "" });
  const [waistcoatPhotoEnhancement, setWaistcoatPhotoEnhancement] = useState({ key: "", status: "idle", image: "" });
  const [finalTab, setFinalTab] = useState("studio");
  const [finalGarment, setFinalGarment] = useState("outfit");
  const [userPhoto, setUserPhoto] = useState(null);
  const [userPhotoError, setUserPhotoError] = useState("");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const studioPhotoInputRef = useRef(null);
  const cameraVideoRef = useRef(null);
  const [userPhotoPreview, setUserPhotoPreview] = useState("");
  const fabricChangeTimer = useRef(null);
  const finalCaptureRef = useRef(null);
  const mobileFinalCaptureRef = useRef(null);
  const waistcoatCaptureRef = useRef(null);
  const requestedEnhancementKey = useRef({ studio: "", photo: "" });

  const handleRenderPendingChange = useCallback((nodeId, pending) => {
    setPendingRenderNodes((current) => {
      if (current.has(nodeId) === pending) return current;
      const next = new Set(current);
      if (pending) next.add(nodeId);
      else next.delete(nodeId);
      return next;
    });
  }, []);

  useEffect(() => {
    if (!fabricChangePending || pendingRenderNodes.size > 0) {
      if (fabricChangeTimer.current) clearTimeout(fabricChangeTimer.current);
      fabricChangeTimer.current = null;
      return undefined;
    }
    // Let NodeImage effects register the new render before deciding that the
    // selected canvas is ready (including cache-hit renders).
    fabricChangeTimer.current = setTimeout(() => {
      setFabricChangePending(false);
      fabricChangeTimer.current = null;
    }, 120);
    return () => {
      if (fabricChangeTimer.current) clearTimeout(fabricChangeTimer.current);
      fabricChangeTimer.current = null;
    };
  }, [fabricChangePending, pendingRenderNodes]);

  useEffect(() => () => {
    if (fabricChangeTimer.current) clearTimeout(fabricChangeTimer.current);
  }, []);

  useEffect(() => {
    if (!userPhoto) {
      setUserPhotoPreview("");
      return undefined;
    }
    const previewUrl = URL.createObjectURL(userPhoto);
    setUserPhotoPreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [userPhoto]);

  useEffect(() => {
    if (cameraVideoRef.current && cameraStream) {
      cameraVideoRef.current.srcObject = cameraStream;
    }
    return () => {
      if (cameraVideoRef.current) cameraVideoRef.current.srcObject = null;
      cameraStream?.getTracks().forEach((track) => track.stop());
    };
  }, [cameraStream]);

  const hasWaistcoatView = template.nodes.some((node) => node.view === "waistcoat");
  const hasFinalReview = template.productId === "custom-suit" && hasWaistcoatView;
  const hasAIReview = hasFinalReview || ["real-front-shirt", "custom-trousers"].includes(template.productId);
  const views = template.viewMode === "paint-only"
    ? ["paint", ...(hasAIReview && isAuthed ? ["final"] : [])]
    : ["product", "front", "back", ...(product.hasFlatView ? ["paint"] : []), ...(hasWaistcoatView ? ["waistcoat"] : []), ...(hasAIReview && isAuthed ? ["final"] : [])];
  const navigationViews = views.filter((view) => view !== "waistcoat");
  const [viewIndex, setViewIndex] = useState(() => Math.max(0, views.indexOf(initialCustomization?.view || "product")));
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
    const geometrySourceByProductNode = {
      "body-product": "body-front",
      "collar-product": "collar-front",
      "pocket-product": "pocket-front",
    };
    const shirtGeometrySynced = template.productId === "real-front-shirt"
      ? (() => {
          const nodesById = new Map(resolved.nodes.map((node) => [node.id, node]));
          return resolved.nodes.map((node) => {
            const frontNodeId = geometrySourceByProductNode[node.id];
            const frontNode = frontNodeId && nodesById.get(frontNodeId);
            if (!frontNode) return node;
            return {
              ...node,
              x: frontNode.x,
              y: frontNode.y,
              width: frontNode.width,
              height: frontNode.height,
              rotation: frontNode.rotation,
            };
          });
        })()
      : resolved.nodes;
    const filtered = shirtGeometrySynced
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
  }, [resolved.nodes, resolved.selections, buttonColor, embroideryActive, embroidery, template.embroidery, template.productId]);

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
    return {
      canvas,
      nodes: [...frontScene, ...waistcoatScene],
      outfitCanvas: template.canvas,
      outfitNodes: frontScene,
      hasWaistcoat,
    };
  }, [configuredNodes, template.canvas]);

  const waistcoatPreview = useMemo(() => {
    const nodes = configuredNodes
      .filter((node) => node.view === "waistcoat" && node.visible)
      .map((node) => ({ ...node, view: "final", fabricCanvasW: template.canvas.width, fabricSpaceX: node.x, fabricSpaceY: node.y }));
    return { canvas: template.canvas, nodes };
  }, [configuredNodes, template.canvas]);

  const displayNodes = useMemo(() => activeView === "final"
    ? finalPreview.nodes
    : configuredNodes.filter((node) =>
        (node.view || "front") === activeView &&
        (activeView !== "paint" || !node.paintSide || node.paintSide === paintSide)
      ), [activeView, configuredNodes, finalPreview.nodes, paintSide]);

  const finalSceneKey = useMemo(() => JSON.stringify({
    selections: resolved.selections,
    fabricId: resolved.fabric?.id,
    nodes: finalPreview.nodes.map(({ id, image, maskImage, crop, tint, x, y, width, height, rotation, visible, embroidery, buttonColor }) =>
      ({ id, image, maskImage, crop, tint, x, y, width, height, rotation, visible, embroidery, buttonColor })),
  }), [resolved.selections, resolved.fabric?.id, finalPreview.nodes]);
  const latestFinalSceneKey = useRef(finalSceneKey);
  latestFinalSceneKey.current = finalSceneKey;
  const userPhotoKey = userPhoto ? `${userPhoto.name}:${userPhoto.size}:${userPhoto.lastModified}` : "";
  const latestPhotoKey = useRef(userPhotoKey);
  latestPhotoKey.current = userPhotoKey;

  const selectedMainFabric = template.fabrics?.find((fabric) => fabric.id === fabricId) || resolved.fabric;
  const selectedPantsFabricId = SUIT_PANTS_FABRIC_NODES.map((id) => nodeFabricIds[id]).find(Boolean);
  const selectedPantsFabric = template.fabrics?.find((fabric) => fabric.id === selectedPantsFabricId);
  const separatePantsFabric = template.productId === "custom-suit"
    && selectedPantsFabric
    && selectedPantsFabric.id !== selectedMainFabric?.id
    ? selectedPantsFabric
    : null;
  const selectedWaistcoatFabricId = SUIT_WAISTCOAT_FABRIC_NODES.map((id) => nodeFabricIds[id]).find(Boolean);
  const selectedGarmentFabric = finalGarment === "waistcoat"
    ? template.fabrics?.find((fabric) => fabric.id === selectedWaistcoatFabricId) || selectedMainFabric
    : selectedMainFabric;
  const fabricReferenceLabel = template.productId === "real-front-shirt"
    ? "Shirt fabric"
    : template.productId === "custom-trousers"
      ? "Trouser fabric"
      : finalGarment === "waistcoat"
        ? "Waistcoat fabric"
        : "Coat fabric";

  const generateFinalImage = useCallback(async (photoFile = null, garment = "outfit") => {
    const capture = garment === "waistcoat"
      ? waistcoatCaptureRef.current
      : (typeof window !== "undefined" && window.innerWidth < 1024 ? mobileFinalCaptureRef.current : finalCaptureRef.current);
    if (!capture) throw new Error("The final garment preview is not ready.");
    const previewDataUrl = await toPng(capture, {
      cacheBust: true,
      pixelRatio: 1,
      backgroundColor: "#f4f3f1",
    });
    const imageBlob = await (await fetch(previewDataUrl)).blob();
    const form = new FormData();
    form.append("image", imageBlob, "suit-preview.png");
    const previewType = template.productId === "real-front-shirt"
      ? "shirt"
      : template.productId === "custom-trousers"
        ? "trousers"
        : garment;
    form.append("previewType", previewType);
    if (photoFile) form.append("userPhoto", photoFile, photoFile.name || "full-length-photo.png");
    const mainFabric = garment === "waistcoat"
      ? template.fabrics?.find((fabric) => fabric.id === selectedWaistcoatFabricId) || selectedMainFabric
      : selectedMainFabric;
    const fabricBlob = await getFabricReferenceBlob(mainFabric);
    if (fabricBlob) form.append("fabricImage", fabricBlob, "main-fabric-reference.png");
    if (garment !== "waistcoat" && separatePantsFabric) {
      const trouserFabricBlob = await getFabricReferenceBlob(separatePantsFabric);
      if (trouserFabricBlob) form.append("trouserFabricImage", trouserFabricBlob, "trouser-fabric-reference.png");
    }
    const baseUrl = axiosConfig.baseURL.replace(/\/$/, "");
    const token = localStorage.getItem("auth_token");
    const response = await fetch(`${baseUrl}/v1/customizer-preview/enhance`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,
      signal: AbortSignal.timeout(165_000),
    });
    if (!response.ok) throw new Error("Image enhancement unavailable");
    const result = await response.json();
    if (!result.image) throw new Error("Image enhancement returned no image");
    return result.image;
  }, [template.productId, template.fabrics, selectedMainFabric, selectedWaistcoatFabricId, separatePantsFabric]);

  useEffect(() => {
    if (!isAuthed || activeView !== "final" || fabricChangePending || pendingRenderNodes.size > 0 || requestedEnhancementKey.current.studio === finalSceneKey) return undefined;
    let started = false;
    const timer = setTimeout(async () => {
      if (!finalCaptureRef.current) return;
      started = true;
      requestedEnhancementKey.current.studio = finalSceneKey;
      setStudioEnhancement({ key: finalSceneKey, status: "loading", image: "" });
      try {
        const image = await generateFinalImage();
        if (latestFinalSceneKey.current === finalSceneKey) setStudioEnhancement({ key: finalSceneKey, status: "ready", image });
      } catch (error) {
        console.warn("AI preview enhancement failed; showing the selected configurator render.", error);
        if (latestFinalSceneKey.current === finalSceneKey) setStudioEnhancement({ key: finalSceneKey, status: "error", image: "" });
      }
    }, 350);
    return () => {
      if (!started) clearTimeout(timer);
    };
  }, [isAuthed, activeView, finalSceneKey, fabricChangePending, pendingRenderNodes.size, generateFinalImage]);

  useEffect(() => {
    if (!isAuthed || activeView !== "final" || !userPhoto || fabricChangePending || pendingRenderNodes.size > 0) return undefined;
    const key = `${finalSceneKey}:${userPhotoKey}`;
    if (requestedEnhancementKey.current.photo === key) return undefined;
    let started = false;
    const timer = setTimeout(async () => {
      if (!finalCaptureRef.current) return;
      started = true;
      requestedEnhancementKey.current.photo = key;
      setPhotoEnhancement({ key, status: "loading", image: "" });
      try {
        const image = await generateFinalImage(userPhoto);
        if (latestFinalSceneKey.current === finalSceneKey && latestPhotoKey.current === userPhotoKey) setPhotoEnhancement({ key, status: "ready", image });
      } catch (error) {
        console.warn("AI try-on with the selected photo failed; showing the original configurator preview.", error);
        if (latestFinalSceneKey.current === finalSceneKey && latestPhotoKey.current === userPhotoKey) setPhotoEnhancement({ key, status: "error", image: "" });
      }
    }, 350);
    return () => { if (!started) clearTimeout(timer); };
  }, [isAuthed, activeView, finalSceneKey, userPhotoKey, userPhoto, fabricChangePending, pendingRenderNodes.size, generateFinalImage]);

  const waistcoatSceneKey = `${finalSceneKey}:waistcoat`;
  const waistcoatPhotoKey = `${waistcoatSceneKey}:${userPhotoKey}`;
  useEffect(() => {
    if (!isAuthed || activeView !== "final" || !finalPreview.hasWaistcoat || fabricChangePending || pendingRenderNodes.size > 0 || requestedEnhancementKey.current.waistcoatStudio === waistcoatSceneKey) return undefined;
    let started = false;
    const timer = setTimeout(async () => {
      if (!waistcoatCaptureRef.current) return;
      started = true;
      requestedEnhancementKey.current.waistcoatStudio = waistcoatSceneKey;
      setWaistcoatStudioEnhancement({ key: waistcoatSceneKey, status: "loading", image: "" });
      try {
        const image = await generateFinalImage(null, "waistcoat");
        if (latestFinalSceneKey.current === finalSceneKey) setWaistcoatStudioEnhancement({ key: waistcoatSceneKey, status: "ready", image });
      } catch (error) {
        console.warn("Waistcoat preview enhancement failed; showing the selected configurator render.", error);
        if (latestFinalSceneKey.current === finalSceneKey) setWaistcoatStudioEnhancement({ key: waistcoatSceneKey, status: "error", image: "" });
      }
    }, 500);
    return () => { if (!started) clearTimeout(timer); };
  }, [isAuthed, activeView, finalPreview.hasWaistcoat, finalSceneKey, waistcoatSceneKey, fabricChangePending, pendingRenderNodes.size, generateFinalImage]);

  useEffect(() => {
    if (!isAuthed || activeView !== "final" || !finalPreview.hasWaistcoat || !userPhoto || fabricChangePending || pendingRenderNodes.size > 0 || requestedEnhancementKey.current.waistcoatPhoto === waistcoatPhotoKey) return undefined;
    let started = false;
    const timer = setTimeout(async () => {
      if (!waistcoatCaptureRef.current) return;
      started = true;
      requestedEnhancementKey.current.waistcoatPhoto = waistcoatPhotoKey;
      setWaistcoatPhotoEnhancement({ key: waistcoatPhotoKey, status: "loading", image: "" });
      try {
        const image = await generateFinalImage(userPhoto, "waistcoat");
        if (latestFinalSceneKey.current === finalSceneKey && latestPhotoKey.current === userPhotoKey) setWaistcoatPhotoEnhancement({ key: waistcoatPhotoKey, status: "ready", image });
      } catch (error) {
        console.warn("Waistcoat photo try-on failed; showing the selected configurator render.", error);
        if (latestFinalSceneKey.current === finalSceneKey && latestPhotoKey.current === userPhotoKey) setWaistcoatPhotoEnhancement({ key: waistcoatPhotoKey, status: "error", image: "" });
      }
    }, 500);
    return () => { if (!started) clearTimeout(timer); };
  }, [isAuthed, activeView, finalPreview.hasWaistcoat, finalSceneKey, userPhotoKey, waistcoatPhotoKey, userPhoto, fabricChangePending, pendingRenderNodes.size, generateFinalImage]);

  const enhancementSource = finalTab === "photo" || userPhoto ? "photo" : "studio";
  const selectedFinalEnhancement = finalGarment === "waistcoat"
    ? (enhancementSource === "studio" ? waistcoatStudioEnhancement : waistcoatPhotoEnhancement)
    : (enhancementSource === "studio" ? studioEnhancement : photoEnhancement);
  const selectedFinalEnhancementKey = finalGarment === "waistcoat"
    ? (enhancementSource === "studio" ? waistcoatSceneKey : waistcoatPhotoKey)
    : (enhancementSource === "studio" ? finalSceneKey : `${finalSceneKey}:${userPhotoKey}`);
  const selectedStudioEnhancement = finalGarment === "waistcoat" ? waistcoatStudioEnhancement : studioEnhancement;
  const selectedStudioEnhancementKey = finalGarment === "waistcoat" ? waistcoatSceneKey : finalSceneKey;
  const selectedPhotoEnhancement = finalGarment === "waistcoat" ? waistcoatPhotoEnhancement : photoEnhancement;
  const selectedPhotoEnhancementKey = finalGarment === "waistcoat" ? waistcoatPhotoKey : `${finalSceneKey}:${userPhotoKey}`;
  const isStudioEnhancementLoading = selectedStudioEnhancement.key === selectedStudioEnhancementKey
    && selectedStudioEnhancement.status === "loading";
  const isPhotoEnhancementLoading = !!userPhoto && selectedPhotoEnhancement.key === selectedPhotoEnhancementKey
    && selectedPhotoEnhancement.status === "loading";
  const useStudioEnhancementImage = selectedStudioEnhancement.key === selectedStudioEnhancementKey
    && selectedStudioEnhancement.status === "ready";
  const usePhotoEnhancementImage = selectedPhotoEnhancement.key === selectedPhotoEnhancementKey
    && selectedPhotoEnhancement.status === "ready";
  const isFinalEnhancementLoading = selectedFinalEnhancement.key === selectedFinalEnhancementKey
    && selectedFinalEnhancement.status === "loading";
  const useFinalEnhancementImage = activeView === "final"
    && selectedFinalEnhancement.key === selectedFinalEnhancementKey
    && selectedFinalEnhancement.status === "ready";
  const finalStatusText = enhancementSource === "photo"
    ? (!userPhoto ? "Add a full-length photo to try this design on you" : selectedFinalEnhancement.key === selectedFinalEnhancementKey && selectedFinalEnhancement.status === "ready" ? "Your AI try-on is ready" : selectedFinalEnhancement.key === selectedFinalEnhancementKey && selectedFinalEnhancement.status === "error" ? "AI try-on failed. Upload again to retry." : "Generating your AI try-on...")
    : (selectedFinalEnhancement.key === selectedFinalEnhancementKey && selectedFinalEnhancement.status === "ready" ? "AI preview ready" : selectedFinalEnhancement.key === selectedFinalEnhancementKey && selectedFinalEnhancement.status === "error" ? "AI preview unavailable. Showing configurator preview." : "Preparing AI preview...");
  const showGeneratedPhotoPair = useStudioEnhancementImage && usePhotoEnhancementImage;
  const photoReviewStatus = !userPhoto
    ? "Waiting for photo"
    : showGeneratedPhotoPair
      ? "Ready"
      : selectedPhotoEnhancement.status === "error"
        ? "AI try-on failed"
        : selectedStudioEnhancement.status === "error"
          ? "AI model unavailable"
          : isPhotoEnhancementLoading
            ? "Creating your AI photo..."
            : isStudioEnhancementLoading
              ? "Preparing AI model..."
              : "Preparing your preview...";
  const aiGarmentLabel = template.productId === "real-front-shirt"
    ? "shirt"
    : template.productId === "custom-trousers"
      ? "trousers"
      : "suit";

  const visibleSections = useMemo(() => {
    const coatStyle = resolved.selections["coat-style"];
    return sections.filter(s =>
      (template.productId === "custom-suit" || !s.views || s.views.includes(activeView)) &&
      (s.id !== "pocket-customization" || coatStyle === "notch" || coatStyle === "shawl" || coatStyle === "mandarin") &&
      (!(s.id === "button-count" || s.id === "button-color") || coatStyle === "notch" || coatStyle === "shawl")
    );
  }, [sections, activeView, resolved.selections, template.productId]);

  const standaloneWaistcoat = product.categoryName === "Customized Waist Coat" || template.productId === "custom-waistcoat";
  const suitWaistcoatSelected = template.productId === "custom-suit"
    && ["single-breasted", "double-breasted"].includes(resolved.selections["waistcoat-style"]);
  const waistcoatSelected = standaloneWaistcoat || suitWaistcoatSelected;
  useEffect(() => {
    if (!suitWaistcoatSelected && finalGarment === "waistcoat") setFinalGarment("outfit");
  }, [suitWaistcoatSelected, finalGarment]);
  const waistcoatPrice = waistcoatSelected
    ? Number(resolved.fabric?.waistcoatPrice) || 0
    : 0;
  const trouserPrice = (product.categoryName === "Customized Trousers" || template.productId === "custom-trousers")
    ? Number(resolved.fabric?.trouserPrice) || 0
    : 0;
  const price = product.basePrice + resolved.priceDelta + embroideryPrice + waistcoatPrice + trouserPrice;
  const openView = (view) => {
    const nextIndex = views.indexOf(view);
    if (nextIndex >= 0) setViewIndex(nextIndex);
  };
  const navigateView = (direction, wrap = false) => {
    if (navigationViews.length < 2) return;
    const currentIndex = Math.max(0, views.indexOf(activeView));
    for (let step = 1; step <= views.length; step += 1) {
      let nextIndex = currentIndex + direction * step;
      if (wrap) nextIndex = (nextIndex + views.length) % views.length;
      else if (nextIndex < 0 || nextIndex >= views.length) break;
      if (navigationViews.includes(views[nextIndex])) {
        setViewIndex(nextIndex);
        setZoom(1);
        return;
      }
    }
  };
  const choose = (groupId, optionId) => {
    const r = selectOption(template, selections, groupId, optionId);
    setBlocked(r.blocked?.message ?? "");
    setNotices(r.notices);
    if (!r.blocked) {
      setSelections(r.selections);
      const targetView = {
        "back-coat-style": "back",
        "paint-style": "front",
        "waistcoat-style": "waistcoat",
        "coat-pocket-style": "front",
        "pocket-style": "front",
      }[groupId];
      if (["coat-style", "lapel-shawl", "lapel-notch"].includes(groupId) && activeView !== "product") openView("front");
      if (targetView) openView(targetView);
    }
  };
  const changeLapelStyle = (groupId, widthOptions, nextStyle, setLapelStyle) => {
    const selectedOptionId = resolved.selections[groupId];
    const selectedWidth = Object.values(widthOptions).flat()
      .find(({ optionId }) => optionId === selectedOptionId)?.label || "Standard";
    const nextWidth = widthOptions[nextStyle]?.find(({ label }) => label === selectedWidth)
      || widthOptions[nextStyle]?.find(({ label }) => label === "Standard")
      || widthOptions[nextStyle]?.[0];
    setLapelStyle(nextStyle);
    if (nextWidth) choose(groupId, nextWidth.optionId);
  };
  const chooseSuitCoatStyle = (choice) => {
    const styleResult = selectOption(template, selections, "coat-style", choice.coatStyleId);
    if (styleResult.blocked) {
      setBlocked(styleResult.blocked.message);
      setNotices([]);
      return;
    }

    if (!choice.countGroupId) {
      setBlocked("");
      setNotices(styleResult.notices);
      setSelections(styleResult.selections);
      if (activeView !== "product") openView("front");
      return;
    }

    const countResult = selectOption(template, styleResult.selections, choice.countGroupId, choice.countOptionId);
    if (countResult.blocked) {
      setBlocked(countResult.blocked.message);
      setNotices([]);
      return;
    }
    setBlocked("");
    setNotices([...styleResult.notices, ...countResult.notices]);
    setSelections(countResult.selections);
    if (activeView !== "product") openView("front");
  };

  const reset = () => {
    setSelections(defaultSelections(template));
    setFabricId(defaultFabricId(template));
    setCollarFabricId(null);
    setNodeFabricIds({});
    setMixMatchMode("same");
    setInsideFabricPickerOpen(false);
    setCollarFabricPickerOpen(false);
    setButtonColor("#292929");
    setNotices([]);
    setBlocked("");
    setZoom(1);
    setViewIndex(0);
    if (template.embroidery) setEmbroidery(embroideryInitial(template));
  };

  const selectedName = (g) => g.options.find((o) => o.id === resolved.selections[g.id])?.name ?? "";
  const previewCanvas = activeView === "final" && finalGarment === "waistcoat"
    ? waistcoatPreview.canvas
    : activeView === "final"
      ? finalPreview.outfitCanvas
      : template.canvas;
  const previewNodes = activeView === "final" && finalGarment === "waistcoat"
    ? waistcoatPreview.nodes
    : activeView === "final"
      ? finalPreview.outfitNodes
      : displayNodes;
  const previewAssetSources = useMemo(() => Array.from(new Set([
      ...previewNodes.filter((node) => node.visible).flatMap((node) => [node.image, node.maskImage, node.tint?.texture]),
      ...(useFinalEnhancementImage ? [selectedFinalEnhancement.image] : []),
    ].filter(Boolean).map(resolveImageSrc))), [previewNodes, useFinalEnhancementImage, selectedFinalEnhancement.image]);
  useEffect(() => {
    let cancelled = false;
    Promise.all(previewAssetSources.map((source) => new Promise((resolve) => {
      const image = new Image();
      image.onload = resolve;
      image.onerror = resolve;
      image.src = source;
      if (image.complete) resolve();
    }))).then(() => {
      if (!cancelled) setLoadedPreviewAssetSources(previewAssetSources);
    });
    return () => { cancelled = true; };
  }, [previewAssetSources]);
  const previewLoading = loadedPreviewAssetSources !== previewAssetSources
    || fabricChangePending
    || pendingRenderNodes.size > 0;
  const ratio = previewCanvas.width / previewCanvas.height;

  const renderGroup = (g, showLabel) => {
    if (g.dependsOn && !Object.values(resolved.selections).includes(g.dependsOn)) return null;

    return (
      <div key={g.id} className={showLabel ? "mt-5 first:mt-0" : ""}>
        {showLabel && <p className={`mb-2 ${TYPE.label}`}>{g.name}</p>}

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {g.options.map((o) => {
            const active = resolved.selections[g.id] === o.id;
            const st = getOptionState(template, selections, g.id, o.id);
            return (
              <button key={o.id} type="button" onClick={() => choose(g.id, o.id)} aria-pressed={active} title={st.disabled ? st.reason : st.hint}
                className={`relative flex min-w-0 flex-col items-center gap-1 text-center transition-opacity ${st.disabled ? "opacity-40" : "hover:opacity-75"}`}>
                <OptionIllustration group={g} option={o} />
                {active && <span className="absolute right-1 top-0 flex size-5 items-center justify-center rounded-full border border-[#222] bg-white text-[#222]"><Check /></span>}
                <span className="block min-h-10 w-full px-2 text-center font-sans text-[11px] leading-snug text-[#525252]">{o.name}</span>
                {o.priceDelta ? <span className="block text-center font-sans text-[10px] text-[#808080]">{delta(o.priceDelta)}</span> : null}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const isShirt = /shirt/i.test(template.productId || "") || /shirt/i.test(product.category || "");
  const showSuitCoatStyleChoices = template.productId === "custom-suit"
    && visibleSections.some((section) => section.id === "coat-customization");
  const fabricSectionKinds = ["fabric", ...(!isShirt ? ["collar-fabric"] : [])];
  const accentSectionKinds = ["embroidery", "node-fabric", "button-color", ...(isShirt ? ["collar-fabric"] : [])];

  const items = visibleSections.map((s) => {
    if (s.kind === "fabric") {
      return {
        id: s.id, title: s.title, sectionKind: s.kind, value: resolved.fabric?.name ?? "",
        content: (
          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            {template.fabrics?.map((f) => <FabricSwatch key={f.id} fabric={f} showTrouserPrice={template.productId === "custom-trousers"} active={resolved.fabric?.id === f.id} onPick={() => {
              if (resolved.fabric?.id !== f.id) setFabricChangePending(true);
              setFabricId(f.id);
              if (activeView !== "product") openView("front");
            }} />)}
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
        sectionKind: s.kind,
        value: selectedCollarFabric?.name ?? "",
        content: isShirt ? (
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "default", name: "By default", image: "/panel-image/by-default-color.png" },
              { id: "all", name: "All", image: "/panel-image/all-collar.png" },
            ].map((choice) => {
              const active = choice.id === "all" ? collarFabricId !== null : collarFabricId === null;
              return <button key={choice.id} type="button" aria-pressed={active} className="relative min-w-0 text-center"
                onClick={() => {
                  if (choice.id === "all") setCollarFabricPickerOpen(true);
                  else {
                    setCollarFabricId(null);
                    setCollarFabricPickerOpen(false);
                  }
                }}>
                <span className="relative mx-auto block h-[92px] w-full"><PanelImage src={choice.image} className="mx-auto h-[76px] w-[100px]" />{active && <span className="absolute left-1/2 top-0 flex size-5 -translate-x-1/2 items-center justify-center rounded-full border border-[#222] bg-white text-[#222]"><Check /></span>}</span>
                <span className="mt-1 block font-sans text-[11px] text-[#858078]">{choice.name}</span>
              </button>;
            })}
          </div>
        ) : (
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
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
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
      const isInsideFabric = s.id === "inside-fabric";
      const customInsideFabricSelected = SUIT_INSIDE_FABRIC_NODES.some((id) => nodeFabricIds[id]);

      return {
        id: s.id,
        title: s.title,
        sectionKind: s.kind,
        value: selectedNodeFabric?.name ?? "",
        content: isInsideFabric ? (
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "default", name: "By default", image: "/panel-image/by-default-inside.png" },
              { id: "custom", name: "Custom colour", image: "/panel-image/custom-color-inside.png" },
            ].map((choice) => {
              const active = choice.id === "custom" ? customInsideFabricSelected : !customInsideFabricSelected;
              return <button key={choice.id} type="button" aria-pressed={active} className="relative min-w-0 text-center"
                onClick={() => {
                  if (choice.id === "custom") {
                    setInsideFabricPickerOpen(true);
                  } else {
                    setNodeFabricIds((current) => {
                      const next = { ...current };
                      SUIT_INSIDE_FABRIC_NODES.forEach((id) => delete next[id]);
                      return next;
                    });
                    setInsideFabricPickerOpen(false);
                  }
                }}>
                <span className="relative mx-auto block h-[92px] w-full"><PanelImage src={choice.image} className="mx-auto h-[76px] w-[100px]" />{active && <span className="absolute left-1/2 top-0 flex size-5 -translate-x-1/2 items-center justify-center rounded-full border border-[#222] bg-white text-[#222]"><Check /></span>}</span>
                <span className="mt-1 block font-sans text-[11px] text-[#858078]">{choice.name}</span>
              </button>;
            })}
          </div>
        ) : (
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
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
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
        sectionKind: s.kind,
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
                <PanelImage src={v.image} className="aspect-square w-full" />
                {selectedVariantId === v.id && <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-ink text-cream"><Check /></span>}
                <span className="mt-1 block font-sans text-xs leading-tight text-[#6b6b6b]">{v.name}</span>
              </button>
            ))}
          </div>
        ),
      };
    }

    if (s.kind === "embroidery") {
      if (!isShirt || !embroideryAllowed || !embroidery || !template.embroidery) return null;
      return {
        id: s.id,
        title: s.title,
        sectionKind: s.kind,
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

    const groups = (s.groupIds ?? [])
      .map((id) => template.groups.find((g) => g.id === id))
      .filter(Boolean)
      .filter((group) => !showSuitCoatStyleChoices || !["coat-style", "single-button-count", "double-button-count", "lapel-shawl", "lapel-notch"].includes(group.id))
      .filter((group) => !showSuitCoatStyleChoices || !group.dependsOn || Object.values(resolved.selections).includes(group.dependsOn));
    if (showSuitCoatStyleChoices && s.id === "coat-customization" && groups.length === 0) return null;
    return {
      id: s.id,
      title: s.title,
      sectionKind: "style",
      value: groups.map(selectedName).join(" · "),
      content: (
        <>
          {groups.map((g) => renderGroup(g, groups.length > 1))}
        </>
      ),
    };
  }).filter(Boolean);

  const hasButtonOptions = visibleSections.some((section) => section.id === "coat-customization")
    && ["notch", "shawl"].includes(resolved.selections["coat-style"]);
  const buttonColors = ["#292929", "#b8944b", "#c7c7c7", "#f1eee7", "#7b2532", "#243a62"];
  const mixMatchFabricItem = showSuitCoatStyleChoices ? {
    id: "suit-mix-match-fabrics",
    title: "Mix & match fabrics",
    sectionKind: "style",
    value: "",
    content: (
      <div>
        <div className="grid grid-cols-2 gap-4">
          {[{ id: "same", name: "Same Fabric", image: "/panel-image/same-fabric.png" }, { id: "different", name: "Different Fabrics", image: "/panel-image/different-fabric.png" }].map((choice) => (
            <button key={choice.id} type="button" aria-pressed={mixMatchMode === choice.id}
              onClick={() => {
                setMixMatchMode(choice.id);
                if (choice.id === "same") {
                  setNodeFabricIds((current) => {
                    const next = { ...current };
                    [...SUIT_PANTS_FABRIC_NODES, ...SUIT_WAISTCOAT_FABRIC_NODES].forEach((id) => delete next[id]);
                    return next;
                  });
                }
              }} className="relative min-w-0 text-center">
              <span className="mix-match-thumbnail relative mx-auto flex h-[52px] w-full items-center justify-center">
                <PanelImage src={choice.image} className="h-[52px] w-[42px]" />
                {mixMatchMode === choice.id && <span className="absolute left-1/2 top-0 flex size-5 -translate-x-1/2 items-center justify-center rounded-full border border-[#222] bg-white text-[#222]"><Check /></span>}
              </span>
              <span className="mt-1 block font-sans text-[11px] text-[#858078]">{choice.name}</span>
            </button>
          ))}
        </div>
      </div>
    ),
  } : null;
  const suitCoatStyleItem = showSuitCoatStyleChoices ? {
    id: "suit-coat-style-choices",
    title: "Coat Style",
    sectionKind: "style",
    value: "",
    content: (
      <div className="grid grid-cols-2 gap-x-4 gap-y-4">
        {SUIT_COAT_STYLE_CHOICES.map((choice) => {
          const active = resolved.selections["coat-style"] === choice.coatStyleId
            && (!choice.countGroupId || resolved.selections[choice.countGroupId] === choice.countOptionId);
          return (
            <button key={choice.id} type="button" onClick={() => chooseSuitCoatStyle(choice)} aria-pressed={active}
              className="relative flex min-w-0 flex-col items-center gap-1 text-center">
              <span className="coat-style-thumbnail relative mx-auto flex h-[52px] w-full items-center justify-center">
                <PanelImage src={choice.image} className="h-[52px] w-[42px] max-w-full" imageClassName={choice.thumbnailScaleX ? "scale-x-[1.12]" : ""} />
                {active && <span className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full border border-[#222] bg-white text-[#222]"><Check /></span>}
              </span>
              <span className="block min-h-10 w-full px-2 font-sans text-[11px] leading-snug text-[#858078]">{choice.name}</span>
            </button>
          );
        })}
      </div>
    ),
  } : null;
  const doubleBreastedLapelItem = showSuitCoatStyleChoices && resolved.selections["coat-style"] === "shawl" ? {
    id: "double-breasted-lapel-controls",
    title: "Lapel style",
    sectionKind: "style",
    value: "",
    content: (
      <div className="lapel-options space-y-8">
        <div>
          <div className="lapel-option-grid grid grid-cols-3 gap-3">
            {["Notch", "Peak", "Shawl"].map((style) => (
              <button key={style} type="button" onClick={() => changeLapelStyle("lapel-shawl", DOUBLE_BREASTED_LAPEL_WIDTHS, style, setDoubleBreastedLapelStyle)} aria-pressed={doubleBreastedLapelStyle === style} className="lapel-option-card text-center">
                <span className="lapel-option-image relative mx-auto block h-[52px] w-[42px]"><PanelImage src={`/panel-image/${style.toLowerCase()}-lapel.png`} className="lapel-option-thumbnail h-full w-full" />{doubleBreastedLapelStyle === style && <span className="absolute right-0 top-0 flex size-4 items-center justify-center rounded-full border border-[#222] bg-white text-[#222]"><Check /></span>}</span>
                <span className="mt-1 block font-sans text-[11px] text-[#858078]">{style}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-sans text-[13px] font-medium">Lapel Width</h4>
          <div className="lapel-option-grid grid grid-cols-3 gap-3">
            {DOUBLE_BREASTED_LAPEL_WIDTHS[doubleBreastedLapelStyle].map(({ label, optionId }) => {
              const active = resolved.selections["lapel-shawl"] === optionId;
              return (
                <button key={optionId} type="button" onClick={() => choose("lapel-shawl", optionId)} aria-pressed={active} className="lapel-option-card text-center">
                  <span className="lapel-option-image relative mx-auto block h-[52px] w-[42px]"><PanelImage src={`/panel-image/${label.toLowerCase()}-lapel.png`} className="lapel-option-thumbnail h-full w-full" />{active && <span className="absolute right-0 top-0 flex size-4 items-center justify-center rounded-full border border-[#222] bg-white text-[#222]"><Check /></span>}</span>
                  <span className="mt-1 block font-sans text-[11px] text-[#858078]">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    ),
  } : null;
  const singleBreastedLapelItem = showSuitCoatStyleChoices && resolved.selections["coat-style"] === "notch" ? {
    id: "single-breasted-lapel-controls",
    title: "Lapel style",
    sectionKind: "style",
    value: "",
    content: (
      <div className="lapel-options space-y-8">
        <div>
          <div className="lapel-option-grid grid grid-cols-3 gap-3">
            {["Notch", "Peak", "Shawl"].map((style) => (
              <button key={style} type="button" onClick={() => changeLapelStyle("lapel-notch", SINGLE_BREASTED_LAPEL_WIDTHS, style, setSingleBreastedLapelStyle)} aria-pressed={singleBreastedLapelStyle === style} className="lapel-option-card text-center">
                <span className="lapel-option-image relative mx-auto block h-[52px] w-[42px]"><PanelImage src={`/panel-image/${style.toLowerCase()}-lapel.png`} className="lapel-option-thumbnail h-full w-full" />{singleBreastedLapelStyle === style && <span className="absolute right-0 top-0 flex size-4 items-center justify-center rounded-full border border-[#222] bg-white text-[#222]"><Check /></span>}</span>
                <span className="mt-1 block font-sans text-[11px] text-[#858078]">{style}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-sans text-[13px] font-medium">Lapel Width</h4>
          <div className="lapel-option-grid grid grid-cols-3 gap-3">
            {SINGLE_BREASTED_LAPEL_WIDTHS[singleBreastedLapelStyle].map(({ label, optionId }) => {
              const active = resolved.selections["lapel-notch"] === optionId;
              return (
                <button key={optionId} type="button" onClick={() => choose("lapel-notch", optionId)} aria-pressed={active} className="lapel-option-card text-center">
                  <span className="lapel-option-image relative mx-auto block h-[52px] w-[42px]"><PanelImage src={`/panel-image/${label.toLowerCase()}-lapel.png`} className="lapel-option-thumbnail h-full w-full" />{active && <span className="absolute right-0 top-0 flex size-4 items-center justify-center rounded-full border border-[#222] bg-white text-[#222]"><Check /></span>}</span>
                  <span className="mt-1 block font-sans text-[11px] text-[#858078]">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    ),
  } : null;
  const buttonColorItem = hasButtonOptions ? {
      id: "button-color",
      title: "Button Color",
      sectionKind: "button-color",
      value: "",
      content: (
        <div className="flex flex-wrap items-center gap-3">
          {buttonColors.map((color) => (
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
      ),
  } : null;
  const optionItems = [
    ...(mixMatchFabricItem ? [mixMatchFabricItem] : []),
    ...(suitCoatStyleItem ? [suitCoatStyleItem] : []),
    ...(doubleBreastedLapelItem ? [doubleBreastedLapelItem] : []),
    ...(singleBreastedLapelItem ? [singleBreastedLapelItem] : []),
    ...items,
    ...(buttonColorItem ? [buttonColorItem] : []),
  ];
  const styleItemOrder = [
    "suit-coat-style-choices",
    "suit-mix-match-fabrics",
    "single-breasted-lapel-controls",
    "double-breasted-lapel-controls",
    "pocket-customization",
    "back-coat-customization",
    "paint-customization",
    "waistcoat-customization",
  ];
  optionItems.sort((a, b) => {
    const left = styleItemOrder.indexOf(a.id);
    const right = styleItemOrder.indexOf(b.id);
    return (left < 0 ? styleItemOrder.length : left) - (right < 0 ? styleItemOrder.length : right);
  });

  const optionPanelGroups = [
    {
      id: "fabric",
      title: "Fabric",
      items: optionItems.filter((item) => fabricSectionKinds.includes(item.sectionKind)),
    },
    ...(showSuitCoatStyleChoices && mixMatchMode === "different" ? [
      {
        id: "pants-fabric",
        title: "Pants Fabric",
        items: [{
          id: "suit-pants-fabric",
          title: "Pants Fabric",
          sectionKind: "fabric",
          content: (
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              {template.fabrics?.map((fabric) => <FabricSwatch key={fabric.id} fabric={fabric} showPrice={false}
                active={(nodeFabricIds[SUIT_PANTS_FABRIC_NODES[0]] || nodeFabricIds[SUIT_PANTS_FABRIC_NODES[1]] || nodeFabricIds[SUIT_PANTS_FABRIC_NODES[2]] || fabricId) === fabric.id}
                onPick={() => {
                  setNodeFabricIds((current) => ({ ...current, ...Object.fromEntries(SUIT_PANTS_FABRIC_NODES.map((id) => [id, fabric.id])) }));
                  openView("front");
                }} />)}
            </div>
          ),
        }],
      },
      ...(suitWaistcoatSelected ? [{
        id: "waistcoat-fabric",
        title: "Waistcoat Fabric",
        items: [{
          id: "suit-waistcoat-fabric",
          title: "Waistcoat Fabric",
          sectionKind: "fabric",
          content: (
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              {template.fabrics?.map((fabric) => <FabricSwatch key={fabric.id} fabric={fabric} showPrice={false}
                active={(nodeFabricIds[SUIT_WAISTCOAT_FABRIC_NODES[0]] || nodeFabricIds[SUIT_WAISTCOAT_FABRIC_NODES[1]] || fabricId) === fabric.id}
                onPick={() => {
                  setNodeFabricIds((current) => ({ ...current, ...Object.fromEntries(SUIT_WAISTCOAT_FABRIC_NODES.map((id) => [id, fabric.id])) }));
                  openView("waistcoat");
                }} />)}
            </div>
          ),
        }],
      }] : []),
    ] : []),
    {
      id: "style",
      title: "Style",
      items: optionItems.filter((item) => ![...fabricSectionKinds, ...accentSectionKinds].includes(item.sectionKind)),
    },
    {
      id: "accents",
      title: "Accents",
      items: optionItems.filter((item) => accentSectionKinds.includes(item.sectionKind)),
    },
  ].filter((group) => group.items.length > 0);
  const activeOptionGroup = optionPanelGroups.find((group) => group.id === activeOptionGroupId) || optionPanelGroups[0];
  const mobileOptionNavGroups = ["style", "fabric", "accents"]
    .map((groupId) => optionPanelGroups.find((group) => group.id === groupId))
    .filter(Boolean);
  const sectionNavGroups = [
    ...mobileOptionNavGroups,
    ...optionPanelGroups.filter((group) => !mobileOptionNavGroups.some((primaryGroup) => primaryGroup.id === group.id)),
  ];
  const optionGroupDisplayTitle = (group) => {
    if (group?.id === "style" && showSuitCoatStyleChoices) return "Coat Style";
    if (group?.id === "fabric") return "Fabric & Colour";
    if (group?.id === "accents") return "Design Details";
    return group?.title || "Options";
  };
  const selectOptionGroup = (groupId) => {
    setActiveOptionGroupId(groupId);
    setOptionsOpen(true);
    if (groupId === "style" && activeView !== "product") openView("front");
  };
  const handleCustomizerMenuClick = () => {
    setOptionsOpen(false);
    setSiteMenuOpen(true);
  };

  const selectedOptions = template.groups
    .filter((group) => !group.dependsOn || Object.values(resolved.selections).includes(group.dependsOn))
    .map((group) => ({ group, option: group.options.find((option) => option.id === resolved.selections[group.id]) }))
    .filter(({ option }) => option);
  const selectedSuitCoatStyle = showSuitCoatStyleChoices
    ? SUIT_COAT_STYLE_CHOICES.find((choice) => resolved.selections["coat-style"] === choice.coatStyleId
      && (!choice.countGroupId || resolved.selections[choice.countGroupId] === choice.countOptionId))
    : null;
  const selectedLapelGroupId = resolved.selections["coat-style"] === "shawl" ? "lapel-shawl" : "lapel-notch";
  const selectedLapelStyle = selectedLapelGroupId === "lapel-shawl" ? doubleBreastedLapelStyle : singleBreastedLapelStyle;
  const selectedLapelGroupOptions = selectedLapelGroupId === "lapel-shawl"
    ? DOUBLE_BREASTED_LAPEL_WIDTHS
    : SINGLE_BREASTED_LAPEL_WIDTHS;
  const selectedLapelWidth = selectedLapelGroupOptions[selectedLapelStyle]?.find(
    ({ optionId }) => optionId === resolved.selections[selectedLapelGroupId],
  );
  const suitDetailGroupIds = ["coat-style", "single-button-count", "double-button-count", "lapel-shawl", "lapel-notch"];
  const designDetailRows = [
    ...(selectedSuitCoatStyle ? [{ label: "Coat Style", value: selectedSuitCoatStyle.name, image: selectedSuitCoatStyle.image }] : []),
    ...(showSuitCoatStyleChoices && ["notch", "shawl"].includes(resolved.selections["coat-style"]) && selectedLapelStyle ? [{
      label: "Lapel Style",
      value: selectedLapelStyle,
      image: `/panel-image/${selectedLapelStyle.toLowerCase()}-lapel.png`,
    }] : []),
    ...(showSuitCoatStyleChoices && ["notch", "shawl"].includes(resolved.selections["coat-style"]) && selectedLapelWidth ? [{
      label: "Lapel Width",
      value: selectedLapelWidth.label,
      image: `/panel-image/${selectedLapelWidth.label.toLowerCase()}-lapel.png`,
    }] : []),
    ...selectedOptions
      .filter(({ group }) => !showSuitCoatStyleChoices || !suitDetailGroupIds.includes(group.id))
      .map(({ group, option }) => ({
        label: group.name,
        value: getOptionDisplayLabel(group.id, option),
        group,
        option,
      })),
  ];
  const renderDesignDetailRows = () => designDetailRows.map((row) => (
    <div key={`${row.label}-${row.value}`} className="flex min-h-[44px] items-center gap-2 py-1.5 font-sans text-[11px]">
      <span className="flex h-8 w-10 shrink-0 items-center justify-center">
        {row.image
          ? <PanelImage src={row.image} className="h-full w-full" />
          : row.option && row.group
            ? <OptionIllustration group={row.group} option={row.option} compact />
            : null}
      </span>
      <span className="min-w-0 flex-1 text-[#89857f]">{row.label}</span>
      <span className="max-w-[48%] text-right leading-snug text-[#242424]">{row.value}</span>
    </div>
  ));
  const renderFabricDetail = () => resolved.fabric && (
    <div className="flex min-h-[44px] items-center gap-2 py-1.5 font-sans text-[11px]">
      <span className="flex h-8 w-10 shrink-0 items-center justify-center overflow-hidden rounded border border-[#e7e5e2] bg-white">
        {resolved.fabric.image || resolved.fabric.texture
          ? <PanelImage src={resolved.fabric.image || resolved.fabric.texture} className="h-full w-full" />
          : <span className="h-full w-full" style={{ backgroundColor: resolved.fabric.color || "#e9e6df" }} />}
      </span>
      <span className="min-w-0 flex-1 text-[#89857f]">Fabric</span>
      <span className="max-w-[48%] text-right leading-snug text-[#242424]">{resolved.fabric.name}</span>
    </div>
  );
  const currentCustomization = (view = activeView) => ({
    selections: resolved.selections,
    fabricId: resolved.fabric?.id ?? null,
    collarFabricId,
    nodeFabricIds,
    resolved,
    previewNodes: view === "final" ? finalPreview.nodes : displayNodes,
    previewCanvas: view === "final" ? finalPreview.canvas : template.canvas,
    view,
    paintSide,
    buttonColor,
    price,
    embroidery: embroideryActive ? { ...embroidery, price: Number(template.embroidery.price) || 0 } : null,
  });
  const acceptUserPhoto = (file) => {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      setUserPhotoError("Choose a PNG, JPG, or WebP full-length photo.");
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setUserPhotoError("Photo must be 12 MB or smaller.");
      return;
    }
    setUserPhotoError("");
    setPhotoEnhancement({ key: "", status: "idle", image: "" });
    requestedEnhancementKey.current.photo = "";
    setUserPhoto(file);
    setFinalTab("photo");
  };
  const selectUserPhoto = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    acceptUserPhoto(file);
  };
  const openCamera = async () => {
    setUserPhotoError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setUserPhotoError("Camera access needs a secure connection (HTTPS) and a browser that supports camera access.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "user" } },
        audio: false,
      });
      setCameraStream(stream);
      setCameraOpen(true);
    } catch (error) {
      const message = error?.name === "NotAllowedError" || error?.name === "PermissionDeniedError"
        ? "Allow camera access in your browser settings, then try again."
        : error?.name === "NotFoundError" || error?.name === "DevicesNotFoundError"
          ? "No camera was found on this device. You can upload a photo instead."
          : error?.name === "NotReadableError" || error?.name === "TrackStartError"
            ? "The camera is busy in another app. Close it and try again."
            : "The camera could not be opened. Check camera permission and try again.";
      setUserPhotoError(message);
    }
  };
  const closeCamera = () => {
    setCameraOpen(false);
    setCameraStream(null);
  };
  const captureCameraPhoto = () => {
    const video = cameraVideoRef.current;
    if (!video?.videoWidth || !video?.videoHeight) {
      setUserPhotoError("The camera is still starting. Try again in a moment.");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) {
      setUserPhotoError("This browser could not capture the photo. Please upload an image instead.");
      return;
    }
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) {
        setUserPhotoError("The photo could not be captured. Please try again.");
        return;
      }
      acceptUserPhoto(new File([blob], `levelline-camera-${Date.now()}.jpg`, { type: "image/jpeg" }));
      closeCamera();
    }, "image/jpeg", 0.92);
  };
  const continueToOrder = () => {
    if (hasAIReview && activeView !== "final") {
      if (!isAuthed) {
        onRequireLogin?.(currentCustomization("final"));
        return;
      }
      setOptionsOpen(false);
      setViewIndex(views.indexOf("final"));
      return;
    }
    onAddToCart?.(currentCustomization());
  };

  return (
    <>
    <div className={`customizer-root customizer-scrollbar relative flex min-h-0 w-full max-w-[100vw] flex-col overflow-hidden bg-transparent text-[#242424] ${activeView === "final" ? "customizer-root--final" : ""} ${optionsOpen ? "customizer-root--options-open" : ""}`}>
      <header className="customizer-header relative z-20 flex h-[76px] shrink-0 items-center gap-4 border-b border-[#e7e5e2] bg-white px-4 sm:px-7">
        <button type="button" onClick={handleCustomizerMenuClick} aria-label="Open navigation menu" className="customizer-header-menu flex size-10 shrink-0 flex-col items-center justify-center gap-[5px] rounded-sm hover:bg-[#eceae6]"><span className="h-[1.5px] w-6 bg-[#252525]" /><span className="h-[1.5px] w-6 bg-[#252525]" /><span className="h-[1.5px] w-6 bg-[#252525]" /></button>
        <div className="customizer-header-brand min-w-0 flex-1"><p className="truncate font-sans text-xl font-semibold tracking-tight sm:text-[25px]">Levelline</p><p className="truncate font-sans text-[8px] uppercase tracking-[0.14em] text-[#85817c] sm:text-[10px]">{product.name}</p></div>
        <div className="customizer-header-title pointer-events-none absolute left-1/2 hidden -translate-x-1/2 lg:block"><p className="whitespace-nowrap font-serif text-[21px] text-[#242424]">Customize Your {product.name}</p></div>
        <div className="customizer-header-actions ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
          <Link to="/" aria-label="Home" title="Home" className="customizer-header-home flex size-9 items-center justify-center rounded-sm text-[#555] hover:bg-[#eceae6]">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z" /></svg>
          </Link>
          <CustomizerProfileMenu />
          <button type="button" onClick={() => setMobileDetailsOpen(true)} aria-label="Product details" className="customizer-header-details rounded-sm p-2 text-[#555] hover:bg-[#eceae6] lg:hidden"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></svg></button>
        </div>
      </header>
      <div className="customizer-workspace flex min-h-0 flex-1 w-full">
      {activeView !== "final" && <nav className="customizer-section-nav hidden shrink-0 flex-col gap-1 border-r border-[#e7e5e2] bg-white px-3 py-3 lg:flex" aria-label="Customizer sections">
        {sectionNavGroups.map((group) => <button key={group.id} type="button" onClick={() => selectOptionGroup(group.id)} aria-pressed={activeOptionGroup?.id === group.id} className={`customizer-section-nav-button flex w-full shrink-0 items-center gap-2 rounded-xl border px-2.5 py-2 text-left shadow-[0_2px_7px_rgba(45,35,25,0.04)] transition-colors ${activeOptionGroup?.id === group.id ? "border-[#e9dfd5] bg-[#e9dfd5] text-[#242424]" : "border-[#f0eeeb] bg-white text-[#6d6963] hover:bg-[#f7f5f2] hover:text-[#242424]"}`}>
          <SectionIllustration id={group.id} title={group.title} compact />
          <span className="min-w-0 font-sans text-[13px] font-medium leading-snug lg:text-[9px] xl:text-[10px]">{optionGroupDisplayTitle(group)}</span>
        </button>)}
      </nav>}
      {optionsOpen && activeView !== "final" && <>
        <button type="button" aria-label="Close options" onClick={() => setOptionsOpen(false)} className="mobile-options-backdrop absolute inset-0 z-30 bg-black/25 lg:hidden" />
        <aside className="mobile-options-panel absolute inset-y-0 left-0 z-40 flex w-[min(88vw,390px)] flex-col border-r border-[#e4e2df] bg-white shadow-xl lg:relative lg:z-10 lg:w-[clamp(290px,24vw,400px)] lg:shadow-none">
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#e4e2df] px-5">
            <div className="desktop-options-heading hidden lg:block"><p className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#88847f]">Customize</p><p className="mt-0.5 font-sans text-sm font-semibold">Choose {optionGroupDisplayTitle(activeOptionGroup)}</p></div>
            <div className="mobile-options-heading flex min-w-0 flex-1 flex-col justify-center gap-[5px] lg:hidden">
              <p className="flex items-center gap-2 truncate font-sans text-[13px] font-semibold text-[#242424]">
                {activeOptionGroup?.id === "style" && <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="m7 3 5 3 5-3 4 4-2 14H5L3 7l4-4Z" /><path d="m7 3 5 7 5-7M12 10v11m-4-9 4 3 4-3" /></svg>}
                <span className="truncate">{optionGroupDisplayTitle(activeOptionGroup)}</span>
              </p>
              {activeOptionGroup?.id === "style" && showSuitCoatStyleChoices && <span className="w-fit rounded-full bg-[#fff0e2] px-2.5 py-1 font-sans text-[9px] font-semibold text-[#242424]">{SUIT_COAT_STYLE_CHOICES.length} Styles</span>}
            </div>
            <button type="button" onClick={() => setOptionsOpen(false)} aria-label="Close options" className="rounded-full p-2 text-[#555] hover:bg-[#eeece8]"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
          </div>
          {activeView !== "final" && <nav className="flex shrink-0 gap-2 overflow-x-auto border-b border-[#e9e7e3] px-4 py-3 lg:hidden" aria-label="Customizer sections">
            {mobileOptionNavGroups.map((group) => <button key={group.id} type="button" onClick={() => selectOptionGroup(group.id)} aria-pressed={activeOptionGroup?.id === group.id} className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 font-sans text-[10px] font-semibold uppercase tracking-wide ${activeOptionGroup?.id === group.id ? "border-[#252525] bg-[#252525] text-white" : "border-[#e1ded8] bg-white text-[#77736e]"}`}>
              <SectionIllustration id={group.id} title={group.title} />{optionGroupDisplayTitle(group)}
            </button>)}
          </nav>}
          {activeView === "final" ? <div className="flex-1 overflow-y-auto p-5"><h2 className="font-sans text-sm font-semibold uppercase">Final design review</h2><p className="mt-3 font-sans text-sm leading-relaxed text-[#74716d]">Review your selected garment details before continuing.</p></div> : (
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-6">
              {activeOptionGroup && <section key={activeOptionGroup.id} className="py-5">
                {activeOptionGroup.id === "accents" && (insideFabricPickerOpen || collarFabricPickerOpen) ? (
                  <div>
                    <div className="mb-5 flex items-center justify-end">
                      <button type="button" onClick={() => { setInsideFabricPickerOpen(false); setCollarFabricPickerOpen(false); }} aria-label="Back to accents" className="flex size-10 items-center justify-center text-[#77736e] hover:text-[#222]"><svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M20 12H4m0 0 7-7m-7 7 7 7" /></svg></button>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                      {template.fabrics?.map((fabric) => <FabricSwatch key={fabric.id} fabric={fabric} showPrice={false}
                        active={collarFabricPickerOpen ? collarFabricId === fabric.id : SUIT_INSIDE_FABRIC_NODES.some((id) => nodeFabricIds[id] === fabric.id)}
                        onPick={() => {
                          if (collarFabricPickerOpen) setCollarFabricId(fabric.id);
                          else {
                            setNodeFabricIds((current) => ({ ...current, ...Object.fromEntries(SUIT_INSIDE_FABRIC_NODES.map((id) => [id, fabric.id])) }));
                            openView("product");
                          }
                        }} />)}
                    </div>
                  </div>
                ) : <div className="space-y-7">
                  {activeOptionGroup.items.map((item) => <div key={item.id}>
                    <div className="mb-3 flex items-baseline justify-between gap-3">
                      <h3 className="font-sans text-[13px] font-medium text-[#393733]">{item.title}</h3>
                      {item.value && <span className="max-w-[55%] truncate font-sans text-xs text-[#88837b]">{item.value}</span>}
                    </div>
                    {item.content}
                  </div>)}
                </div>}
              </section>}
              {blocked && <p role="alert" className="mt-4 rounded-sm border border-red-200 bg-red-50 p-3 font-sans text-xs text-red-700">{blocked}</p>}
              {notices.length > 0 && <div role="status" className="mt-4 space-y-1 font-sans text-xs text-[#77736e]">{notices.map((notice) => <p key={notice}>{notice}</p>)}</div>}
              <button type="button" onClick={reset} className="mt-5 font-sans text-xs uppercase tracking-wide text-[#77736e] underline underline-offset-4">Reset all choices</button>
            </div>
          )}
        </aside>
      </>}

      <section className="relative flex min-h-0 min-w-0 flex-1 flex-col">
        <main className={`customizer-main relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden px-0 sm:px-7 ${activeView === "final" ? `customizer-main--final ${finalTab === "photo" ? "customizer-main--final-photo pt-2 pb-2" : "customizer-main--final-studio"}` : "pt-2 pb-[84px] sm:pb-20 lg:pb-4"}`}>
          {activeView === "paint" && <div className="paint-side-tabs absolute left-4 top-4 z-20 hidden items-center gap-1 rounded-full border border-[#e3e0dc] bg-white/90 p-1 shadow-sm lg:flex">{["front", "back"].map((side) => <button key={side} type="button" onClick={() => setPaintSide(side)} aria-pressed={paintSide === side} className={"rounded-full px-3 py-1.5 font-sans text-[10px] font-semibold uppercase " + (paintSide === side ? "bg-[#252525] text-white" : "text-[#77736e]")}>{side}</button>)}</div>}
          {activeView === "final" && <div className="final-preview-tabs absolute left-2 right-2 top-2 z-20 flex max-w-[calc(100%-1rem)] flex-col items-start gap-1 rounded-2xl border border-[#e3e0dc] bg-white/95 p-1 shadow-sm sm:left-4 sm:right-auto sm:top-3 2xl:flex-row 2xl:items-center">
            {finalPreview.hasWaistcoat && <div className="desktop-waistcoat-tabs flex items-center gap-1">{[["outfit", "Full outfit"], ["waistcoat", "Waistcoat"]].map(([garment, label]) => <button key={garment} type="button" onClick={() => setFinalGarment(garment)} aria-pressed={finalGarment === garment} className={`whitespace-nowrap rounded-full px-2.5 py-1.5 font-sans text-[10px] font-semibold ${finalGarment === garment ? "bg-[#252525] text-white" : "text-[#77736e]"}`}>{label}</button>)}</div>}
            {finalPreview.hasWaistcoat && <div className="mobile-waistcoat-tabs hidden items-center gap-1 lg:hidden">{[["outfit", "Full outfit"], ["waistcoat", "Waistcoat"]].map(([garment, label]) => <button key={garment} type="button" onClick={() => setFinalGarment(garment)} aria-pressed={finalGarment === garment} className={`whitespace-nowrap rounded-full px-2.5 py-1.5 font-sans text-[10px] font-semibold ${finalGarment === garment ? "bg-[#252525] text-white" : "text-[#77736e]"}`}>{label}</button>)}</div>}
            <div className="ai-photo-tabs flex items-center gap-1">{[["studio", "AI model"], ["photo", "Your photo"]].map(([tab, label]) => <button key={tab} type="button" onClick={() => setFinalTab(tab)} aria-pressed={finalTab === tab} className={`whitespace-nowrap rounded-full px-2.5 py-1.5 font-sans text-[10px] font-semibold ${finalTab === tab ? "bg-[#252525] text-white" : "text-[#77736e]"}`}>{label}</button>)}</div>
          </div>}
          {!(activeView === "final" && finalTab === "photo") && <div className="mobile-preview-controls lg:hidden" aria-label="Preview controls">
            {activeView === "paint" && <>
              <span className="mobile-control-divider" />
              <div className="mobile-paint-side-toggle" role="group" aria-label="Paint side">
                {["front", "back"].map((side) => <button key={side} type="button" onClick={() => { setPaintSide(side); setZoom(1); }} aria-pressed={paintSide === side}>{side}</button>)}
              </div>
            </>}
            <span className="mobile-control-divider" />
            <button type="button" onClick={() => setZoom((value) => Math.max(0.6, +(value - 0.2).toFixed(1)))} aria-label="Zoom out"><svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5M7.8 10.8h6" /></svg></button>
            <span className="mobile-view-label">{Math.round(zoom * 100)}%</span>
            <button type="button" onClick={() => setZoom((value) => Math.min(2, +(value + 0.2).toFixed(1)))} aria-label="Zoom in"><svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5M7.8 10.8h6m-3-3v6" /></svg></button>
          </div>}
          {activeView === "final" && finalTab === "studio" && <div role="status" aria-live="polite" className="mobile-ai-status lg:hidden">
            <span aria-hidden="true" className={`mobile-ai-status-indicator ${isFinalEnhancementLoading ? "is-loading" : ""}`}>{useFinalEnhancementImage ? "✓" : isFinalEnhancementLoading ? "" : "✦"}</span>
            <span className="mobile-ai-status-copy">
              <strong>{useFinalEnhancementImage ? "AI model ready" : selectedFinalEnhancement.status === "error" ? "AI preview unavailable" : isFinalEnhancementLoading ? "Creating your AI model" : "Preparing your AI model"}</strong>
              <span>Selected garment · {finalGarment === "waistcoat" ? "Waistcoat" : product.name}</span>
            </span>
          </div>}
          {activeView === "final" && <div className="fixed -left-[10000px] top-0 pointer-events-none" aria-hidden="true">
            <div ref={finalCaptureRef} style={{ width: 900, aspectRatio: `${finalPreview.canvas.width} / ${finalPreview.canvas.height}` }}>
              <GarmentCanvas canvas={finalPreview.canvas} nodes={finalPreview.nodes} className="h-full w-full" />
            </div>
            <div ref={mobileFinalCaptureRef} className="mt-2" style={{ width: 900, aspectRatio: `${finalPreview.outfitCanvas.width} / ${finalPreview.outfitCanvas.height}` }}>
              <GarmentCanvas canvas={finalPreview.outfitCanvas} nodes={finalPreview.outfitNodes} className="h-full w-full" />
            </div>
            {finalPreview.hasWaistcoat && <div ref={waistcoatCaptureRef} className="mt-2" style={{ width: 900, aspectRatio: `${waistcoatPreview.canvas.width} / ${waistcoatPreview.canvas.height}` }}>
              <GarmentCanvas canvas={waistcoatPreview.canvas} nodes={waistcoatPreview.nodes} className="h-full w-full" />
            </div>}
          </div>}
          {activeView === "final" && finalTab === "photo" ? <div className="final-photo-review">
            <section className="final-photo-card final-photo-original" aria-label="Original garment and AI model preview">
              <div className="final-photo-card-heading">
                <div><p className="final-photo-card-title">{showGeneratedPhotoPair ? "AI model" : "Selected garment"}</p><p className="final-photo-card-subtitle">{showGeneratedPhotoPair ? "Configured front view" : finalGarment === "waistcoat" ? "Waistcoat" : product.name}</p></div>
                <div className="final-photo-actions final-photo-actions--desktop">
                  <button type="button" onClick={() => studioPhotoInputRef.current?.click()} className="final-photo-upload-button">{userPhoto ? "Change photo" : "Upload photo"}</button>
                  <button type="button" onClick={openCamera} className="final-photo-camera-button">Take photo</button>
                </div>
              </div>
              <div className="final-photo-image-frame">
                {showGeneratedPhotoPair
                  ? <img src={selectedStudioEnhancement.image} alt={`AI model wearing the configured ${aiGarmentLabel}`} className="final-photo-image" />
                  : <GarmentCanvas canvas={previewCanvas} nodes={previewNodes} className="final-photo-design-canvas pointer-events-none" />}
                {(previewLoading || (userPhoto && !showGeneratedPhotoPair && (isStudioEnhancementLoading || isPhotoEnhancementLoading))) && <FinalAIImageLoader label={previewLoading ? "Preparing front view" : isStudioEnhancementLoading ? "Preparing AI model" : "Creating your AI photo"} />}
              </div>
              {userPhotoError && <p role="alert" className="final-photo-error">{userPhotoError}</p>}
            </section>
            <div className="final-photo-arrow" aria-hidden="true"><svg viewBox="0 0 32 24" fill="none"><path d="M2 12h25m-9-9 9 9-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
            <section className="final-photo-card final-photo-result" aria-label="Uploaded photo and AI generated version">
              <div className="final-photo-card-heading"><div><p className="final-photo-card-title">{showGeneratedPhotoPair ? "Your AI photo" : "Your photo"}</p><p className="final-photo-card-subtitle">{showGeneratedPhotoPair ? `AI version · ${finalGarment === "waistcoat" ? "Waistcoat" : product.name}` : userPhoto ? `Selected · ${finalGarment === "waistcoat" ? "Waistcoat" : product.name}` : `Selected garment · ${finalGarment === "waistcoat" ? "Waistcoat" : product.name}`}</p></div><span aria-live="polite" className={`final-photo-status ${showGeneratedPhotoPair ? "is-ready" : ""}`}>{photoReviewStatus}</span>
                <input ref={studioPhotoInputRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={selectUserPhoto} />
                <div className="final-photo-actions final-photo-actions--mobile">
                  <button type="button" onClick={() => studioPhotoInputRef.current?.click()} className="final-photo-upload-button">{userPhoto ? "Change photo" : "Upload photo"}</button>
                  <button type="button" onClick={openCamera} className="final-photo-camera-button">Take photo</button>
                </div>
              </div>
              <div className="final-photo-image-frame">
                {showGeneratedPhotoPair
                  ? <img src={selectedPhotoEnhancement.image} alt={finalGarment === "waistcoat" ? "AI waistcoat preview based on your photo" : `AI ${aiGarmentLabel} try-on based on your photo`} className="final-photo-image" />
                  : userPhotoPreview
                    ? <img src={userPhotoPreview} alt="Your original, uncropped photo" className="final-photo-image" />
                    : <div className="final-photo-placeholder"><span className="final-photo-placeholder-icon" aria-hidden="true">✦</span><p>Upload your photo first</p><span>Then we’ll create your AI version.</span></div>}
                {userPhoto && !showGeneratedPhotoPair && (isPhotoEnhancementLoading || isStudioEnhancementLoading) && <FinalAIImageLoader label={isPhotoEnhancementLoading ? "Creating your AI photo" : "Preparing AI model"} />}
              </div>
              {userPhotoError && <p role="alert" className="final-photo-error final-photo-error--mobile">{userPhotoError}</p>}
            </section>
          </div> : <div className={`customizer-preview-stage relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden [container-type:size] ${activeView === "final" && finalTab === "studio" ? "customizer-preview-stage--ai" : ""}`}>
            {activeView === "final" && finalTab === "studio" && <aside className="final-ai-reference-rail" aria-label="AI generation references">
              <p className="final-ai-reference-heading">AI references</p>
              <div className="final-ai-reference-card">
                <div className="final-ai-reference-front pointer-events-none" style={{ width: `min(100%, ${82 * ratio}px)`, height: 82 }}><GarmentCanvas canvas={previewCanvas} nodes={previewNodes} className="h-full w-full" /></div>
                <span className="final-ai-reference-label">Front view</span>
              </div>
              <AIReferenceFabric fabric={selectedGarmentFabric} label={fabricReferenceLabel} />
              {separatePantsFabric && <AIReferenceFabric fabric={separatePantsFabric} label="Trouser fabric" />}
            </aside>}
            <div className="mobile-preview-canvas relative max-h-full max-w-full shrink-0 transition-transform duration-200 ease-out" style={{ width: `min(100cqw, ${ratio * 100}cqh)`, height: `min(100cqh, ${(100 / ratio).toFixed(3)}cqw)`, aspectRatio: ratio, transform: "scale(" + zoom + ")", transformOrigin: "center center" }}>
              {useFinalEnhancementImage
                ? <img src={selectedFinalEnhancement.image} alt={finalGarment === "waistcoat" ? (enhancementSource === "photo" ? "AI waistcoat preview on your photo" : "AI waistcoat preview") : (enhancementSource === "photo" ? `AI ${aiGarmentLabel} try-on on your photo` : `AI generated ${aiGarmentLabel} preview`)} className="h-full w-full object-contain" />
                : <GarmentCanvas canvas={previewCanvas} nodes={previewNodes} className="h-full w-full" onRenderPendingChange={handleRenderPendingChange} />}
              {previewLoading && activeView !== "final" && <CustomizerCanvasLoader label={loadedPreviewAssetSources !== previewAssetSources ? "Preparing your design" : "Rendering your fabric"} />}
              {activeView === "final" && previewLoading && <FinalAIImageLoader label={loadedPreviewAssetSources !== previewAssetSources ? "Preparing front view" : "Rendering selected fabric"} />}
              {activeView === "final" && !previewLoading && isFinalEnhancementLoading && <FinalAIImageLoader label={enhancementSource === "photo" ? "Creating your AI model" : "Preparing your AI model"} />}
            </div>
            {activeView !== "final" && navigationViews.length > 1 && <>
              <button type="button" aria-label="Previous model view" onClick={() => navigateView(-1, true)} className="model-view-arrow model-view-arrow--previous"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m15 18-6-6 6-6" /></svg></button>
              <button type="button" aria-label="Next model view" onClick={() => navigateView(1, true)} className="model-view-arrow model-view-arrow--next"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m9 18 6-6-6-6" /></svg></button>
            </>}
          </div>}
          {/* <div className="absolute right-2 top-2 z-20 hidden max-w-[calc(100%-1rem)] items-center gap-0.5 rounded-full border border-[#e1dfdc] bg-white/90 px-1.5 py-1 shadow-sm backdrop-blur-sm lg:flex lg:gap-1 lg:px-2">
            <button type="button" onClick={() => setZoom((value) => Math.max(0.6, +(value - 0.2).toFixed(1)))} aria-label="Zoom out" className="rounded-full p-1 text-[#555] hover:bg-[#efeeeb]"><svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 12h14" /></svg></button>
            <span className="min-w-8 text-center font-sans text-[9px] text-[#77736e]">{Math.round(zoom * 100)}%</span><button type="button" onClick={() => setZoom((value) => Math.min(2, +(value + 0.2).toFixed(1)))} aria-label="Zoom in" className="rounded-full p-1 text-[#555] hover:bg-[#efeeeb]"><svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 5v14M5 12h14" /></svg></button>
          </div> */}
        </main>
      </section>

      <aside className="hidden h-full w-[clamp(260px,22vw,360px)] shrink-0 flex-col border-l border-[#e7e5e2] bg-white lg:flex">
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4 pt-7 xl:px-6">
          <p className="font-serif text-[18px] font-semibold leading-tight text-[#242424]">Your Design</p><h1 className="mt-4 text-left font-serif text-[24px] font-normal leading-[1.08] text-[#242424]">{product.name}</h1>
          {product.description && <p className="mt-2 text-left font-sans text-[12px] leading-relaxed text-[#77736e]">{product.description}</p>}
          <div className="mt-5 divide-y divide-[#e7e5e2] border-y border-[#e7e5e2]">
            {renderDesignDetailRows()}
            {renderFabricDetail()}
            {waistcoatPrice > 0 && <div className="flex justify-between gap-3 py-3 font-sans text-xs"><span className="text-[#89857f]">Waistcoat add-on</span><span className="text-right">{formatCurrency(waistcoatPrice)}</span></div>}
            {embroideryActive && <div className="flex justify-between gap-3 py-3 font-sans text-xs"><span className="text-[#89857f]">Embroidery</span><span className="text-right">{embroidery.text}</span></div>}
          </div>
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#e3e0dc] pt-3"><div className="min-w-0"><p className="font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-[#89857f]">Estimated total</p>{waistcoatPrice > 0 && <p className="mt-1 font-sans text-[9px] text-[#89857f]">Includes {formatCurrency(waistcoatPrice)} waistcoat</p>}{embroideryActive && <p className="mt-1 font-sans text-[9px] text-[#89857f]">Includes {formatCurrency(embroideryPrice)} embroidery</p>}</div><p className="shrink-0 font-sans text-[22px] font-light tracking-tight" aria-live="polite">{formatCurrency(price)}</p></div>
        </div>
        <div className="shrink-0 border-t border-[#e3e0dc] px-4 py-4">{onAddToCart ? <button type="button" onClick={continueToOrder} disabled={!!blocked} className="flex w-full items-center justify-between rounded-xl bg-[#827567] px-4 py-3 font-sans text-[13px] font-semibold tracking-wide text-white hover:bg-[#716558] disabled:opacity-60"><span>{hasAIReview ? (activeView === "final" ? "Place order" : "Next") : actionLabel}</span><svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></button> : <p className="text-center font-sans text-xs text-[#89857f]">Preview only</p>}<p className="mt-3 text-center font-sans text-[10px] text-[#89857f]">Made to your measurements. Crafted for you.</p></div>
      </aside>

      {activeView === "final" && <section className="mobile-review-sheet lg:hidden" aria-label="Final design review">
        <div className="mobile-review-body">
          <div className="mobile-review-handle" aria-hidden="true" />
          <div>
            <h2 className="font-sans text-[18px] font-semibold uppercase leading-tight tracking-wide text-[#242424]">Final Design Review</h2>
            <p className="mt-1 font-sans text-xs leading-snug text-[#77736e]">Review your selected garment details before continuing.</p>
          </div>
          <button type="button" onClick={() => setMobileDetailsOpen(true)} className="mobile-product-details font-sans" aria-label="Open product details">
            <span className="flex items-center gap-2"><svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>Product Details</span>
            <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m9 18 6-6-6-6" /></svg>
          </button>
          {blocked && <p role="alert" className="mt-2 font-sans text-xs text-red-700">{blocked}</p>}
        </div>
        <div className="mobile-review-footer">
          <div className="mobile-review-order-summary">
            <p className="mobile-review-order-name" title={product.name}>{product.name}</p>
            <div className="mobile-review-order-price"><span>Estimated total</span><strong aria-live="polite">{formatCurrency(price)}</strong></div>
          </div>
          <div className="mobile-review-action">
            {onAddToCart ? <button type="button" onClick={continueToOrder} disabled={!!blocked} className="rounded-full bg-[#f58216] px-3 font-sans font-semibold text-white shadow-sm hover:bg-[#df6f0b] disabled:opacity-60">Place order</button> : <p className="text-center font-sans text-xs text-[#89857f]">Preview only</p>}
            <p className="mobile-review-tagline">Made to your measurements. Crafted for you.</p>
          </div>
        </div>
      </section>}

      {activeView !== "final" && <div className="mobile-bottom-stack lg:hidden">
        <nav className="mobile-section-nav" aria-label="Customizer sections">
          {mobileOptionNavGroups.map((group) => <button key={group.id} type="button" onClick={() => selectOptionGroup(group.id)} aria-pressed={activeOptionGroup?.id === group.id}>
            <SectionIllustration id={group.id} title={group.title} /><span className="truncate">{group.title}</span>
          </button>)}
        </nav>
        <div className="mobile-action-bar">
          <button type="button" onClick={() => setMobileDetailsOpen(true)} className="min-w-0 flex-1 text-left">
            <span className="block truncate font-sans text-[10px] uppercase tracking-wide text-[#89857f]">Estimated total</span>
            <span className="font-sans text-xl font-semibold leading-tight">{formatCurrency(price)}</span>
          </button>
          {onAddToCart ? <button type="button" onClick={continueToOrder} disabled={!!blocked} className="min-w-[120px] rounded-full bg-[#f58216] px-5 py-2 font-sans text-sm font-semibold text-white disabled:opacity-50">{hasAIReview ? "Next" : actionLabel}</button> : <span className="font-sans text-xs text-[#89857f]">Preview only</span>}
        </div>
      </div>}
      {mobileDetailsOpen && <div className="absolute inset-0 z-50 flex items-end bg-black/35 lg:hidden" onClick={() => setMobileDetailsOpen(false)}>
        <section className="mobile-details-dialog max-h-[78%] w-full overflow-y-auto rounded-t-2xl bg-white p-5 pb-8 shadow-xl" role="dialog" aria-modal="true" aria-label="Product details" onClick={(event) => event.stopPropagation()}>
          <div className="mb-5 flex items-start justify-between gap-4"><div><p className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#89857f]">Product details</p><h2 className="mt-1 font-sans text-xl font-semibold">{product.name}</h2></div><button type="button" onClick={() => setMobileDetailsOpen(false)} aria-label="Close product details" className="rounded-full p-2 hover:bg-[#eceae6]"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M6 6l12 12M18 6 6 18" /></svg></button></div>
          {product.description && <p className="mb-4 font-sans text-sm leading-relaxed text-[#77736e]">{product.description}</p>}
          <div className="divide-y divide-[#e7e5e2] border-y border-[#e7e5e2]">{renderDesignDetailRows()}{renderFabricDetail()}{waistcoatPrice > 0 && <div className="flex justify-between gap-3 py-3 font-sans text-xs"><span className="text-[#89857f]">Waistcoat add-on</span><span>{formatCurrency(waistcoatPrice)}</span></div>}{embroideryActive && <div className="flex justify-between gap-3 py-3 font-sans text-xs"><span className="text-[#89857f]">Embroidery</span><span>{embroidery.text}</span></div>}</div>
          <p className="mt-5 font-sans text-xs text-[#89857f]">Estimated total</p><p className="font-sans text-3xl font-light">{formatCurrency(price)}</p>
        </section>
      </div>}
      </div>
    </div>
    {cameraOpen && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4" role="presentation" onClick={closeCamera}>
      <section className="camera-capture-dialog" role="dialog" aria-modal="true" aria-label="Take a photo" onClick={(event) => event.stopPropagation()}>
        <div className="camera-capture-heading"><div><p>Take a photo</p><span>Keep your full body in the frame.</span></div><button type="button" onClick={closeCamera} aria-label="Close camera">×</button></div>
        <div className="camera-capture-preview"><video ref={cameraVideoRef} autoPlay playsInline muted aria-label="Camera preview" /></div>
        <div className="camera-capture-actions"><button type="button" onClick={closeCamera} className="camera-cancel-button">Cancel</button><button type="button" onClick={captureCameraPhoto} className="camera-capture-button">Capture photo</button></div>
      </section>
    </div>}
    <MobileMenu open={siteMenuOpen} onClose={() => setSiteMenuOpen(false)} side="right" showOnDesktop />
    </>
  );
}
