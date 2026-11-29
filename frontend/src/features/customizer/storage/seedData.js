
import { seedRef } from "./seedAssets.js";
import { DEFAULT_CANVAS } from "../engine/coordinateUtils.js";

const node = (id, name, image, x, y, width, height, zIndex, visible = true, fabric = "main", view = "front", extra = {}) => ({
  id, name, image, x, y, width, height, rotation: 0, visible, zIndex, locked: false, fabric, view,
  useVariants: false, imageVariants: [], ...extra,
});
const opt = (groupId, id, name, priceDelta = 0, updates = {}) => ({ id, groupId, name, priceDelta, updates });
const group = (id, name, defaultOptionId, options) => ({ id, name, defaultOptionId, options });

const SHIRT_FABRICS = [
  { id: "white-poplin", name: "White Poplin", color: "#ffffff", priceDelta: 0 },
  { id: "pink-oxford", name: "Pink Oxford", color: "#f2c4cf", texture: "seed:tex-oxford", tile: 0.7, priceDelta: 200 },
  { id: "sky-twill", name: "Sky Blue Twill", color: "#b9d3ec", texture: "seed:tex-twill", tile: 0.8, priceDelta: 150 },
  { id: "mint-linen", name: "Mint Linen", color: "#cfe6d8", texture: "seed:tex-linen", tile: 0.9, priceDelta: 300 },
  { id: "navy-twill", name: "Navy Twill", color: "#3b4a6b", texture: "seed:tex-twill", tile: 0.8, priceDelta: 250 },
];

export function shirtTemplate(productId, fabricId = "sky-twill") {
  const u = (k) => `/customizer/${k}`;
  return {
    productId,
    canvas: { width: 1000, height: 1400 },
    baseImage: "",
    defaultFabricId: fabricId,
    fabrics: SHIRT_FABRICS.map((f) => ({ ...f })),
    sections: [
      { id: "fabric", title: "Fabric", kind: "fabric" },
      { id: "collar", title: "Collar Style", groupIds: ["collar-style"] },
      { id: "collar-fabric", title: "Collar Fabric", kind: "collar-fabric" },
    ],
    nodes: [
      node("model-base", "Male Model", u("model-base.png"), 150, 100, 700, 1200, 0, true, null, "front"),
      node("left-sleeve", "Left Sleeve", u("sleeve-left.png"), 110, 300, 180, 600, 1, true, "main", "front"),
      node("right-sleeve", "Right Sleeve", u("sleeve-right.png"), 710, 300, 180, 600, 1, true, "main", "front"),
      node("body", "Main Body", u("body-front.png"), 250, 280, 500, 650, 2, true, "main", "front"),
      node("collar", "Collar", u("collar-point.png"), 380, 240, 240, 120, 7, true, "main", "front"),
      node("back-model", "Back Model", seedRef("model-back", "ffffff"), 150, 100, 700, 1200, 0, true, null, "back"),
      node("back-shirt", "Back Shirt", seedRef("body-back", "ffffff"), 250, 280, 500, 650, 1, true, "main", "back"),
    ],
    groups: [
      group("collar-style", "Collar Style", "classic-collar", [
        opt("collar-style", "classic-collar", "Point Collar", 0, {}),
        opt("collar-style", "spread-collar", "Spread Collar", 0, { collar: { type: "image", image: u("collar-spread.png") } }),
      ]),
    ],
    rules: [],
  };
}

// Real Front View Shirt Template
export function realFrontShirtTemplate(productId, fabricId = "white-poplin") {
  const u = (k) => `/customizer/${k}`;
  const collarGeo = { x: 60, y: -23, width: 872, height: 1212 };
  const collarProductGeo = { x: 200, y: 250, width: 600, height: 840 };

  return {
    productId,
    canvas: { width: 1000, height: 1400 },
    baseImage: "",
    fabrics: SHIRT_FABRICS.map((f) => ({ ...f })),
    defaultFabricId: fabricId,

    sections: [
      { id: "fabric", title: "Fabric Color", kind: "fabric", views: ["front", "product"] },
      { id: "collar", title: "Collar Style", groupIds: ["collar-style"], views: ["front", "product"] },
      { id: "collar-fabric", title: "Collar Fabric", kind: "collar-fabric", views: ["front", "product"] },
      { id: "pocket", title: "Pocket Style", groupIds: ["pocket-style"], views: ["front", "product"] },
      { id: "embroidery", title: "Embroidery", kind: "embroidery", views: ["front", "product"] },
    ],

    nodes: [
      node("model-base", "Male Model", u("model-base.png"), 74, 50, 849, 1253, 0, true, null, "front", { locked: true }),
      node("body-front", "Shirt Body", u("body-front.png"), 59, -26, 872, 1218, 1, true, "main", "front", { locked: true }),
      node("collar-front", "Collar", u("collar-point.png"), 382, 228, 222, 117, 2, true, "main", "front"),
      node("pocket-front", "Pocket", u("pocket-point.png"), 340, 520, 160, 190, 3, false, "main", "front", { locked: true }),

      node("body-product", "Shirt Body (Flat)", u("body-front.png"), 200, 250, 600, 840, 0, true, "main", "product", { locked: true }),
      node("collar-product", "Collar (Flat)", u("collar-point.png"), 422, 425, 153, 81, 1, true, "main", "product"),
      node("pocket-product", "Pocket (Flat)", u("pocket-point.png"), 393, 627, 110, 131, 2, false, "main", "product", { locked: true }),
    ],

    groups: [
      group("collar-style", "Collar Style", "collar-point", [
        opt("collar-style", "collar-point", "Point Collar", 0, {
          "collar-front": { type: "both", image: u("collar-point.png"), geometry: collarGeo },
          "collar-product": { type: "both", image: u("collar-point.png"), geometry: collarProductGeo },
        }),
        opt("collar-style", "collar-spread", "Spread Collar", 0, {
          "collar-front": { type: "both", image: u("collar-spread.png"), geometry: collarGeo },
          "collar-product": { type: "both", image: u("collar-spread.png"), geometry: collarProductGeo },
        }),
        opt("collar-style", "collar-cutaway", "Cutaway Collar", 0, {
          "collar-front": { type: "both", image: u("collar-cutaway.png"), geometry: collarGeo },
          "collar-product": { type: "both", image: u("collar-cutaway.png"), geometry: collarProductGeo },
        }),
        opt("collar-style", "collar-buttondown", "Button Down", 0, {
          "collar-front": { type: "both", image: u("collar-buttondown.png"), geometry: collarGeo },
          "collar-product": { type: "both", image: u("collar-buttondown.png"), geometry: collarProductGeo },
        }),
        opt("collar-style", "collar-band", "Band Collar", 0, {
          "collar-front": { type: "both", image: u("collar-band.png"), geometry: collarGeo },
          "collar-product": { type: "both", image: u("collar-band.png"), geometry: collarProductGeo },
        }),
        opt("collar-style", "collar-club", "Club Collar", 0, {
          "collar-front": { type: "both", image: u("collar-club.png"), geometry: collarGeo },
          "collar-product": { type: "both", image: u("collar-club.png"), geometry: collarProductGeo },
        }),
        opt("collar-style", "collar-wing", "Wing Collar", 0, {
          "collar-front": { type: "both", image: u("collar-wing.png"), geometry: collarGeo },
          "collar-product": { type: "both", image: u("collar-wing.png"), geometry: collarProductGeo },
        }),
      ]),

      group("pocket-style", "Pocket Style", "no-pocket", [
        opt("pocket-style", "no-pocket", "No Pocket", 0, {
          "pocket-front": { type: "position", visible: false },
          "pocket-product": { type: "position", visible: false },
        }),
        opt("pocket-style", "pocket-point", "Point Pocket", 100, {
          "pocket-front": { type: "both", image: u("pocket-point.png"), visible: true },
          "pocket-product": { type: "both", image: u("pocket-point.png"), visible: true },
        }),
        opt("pocket-style", "pocket-rounded", "Rounded Pocket", 150, {
          "pocket-front": { type: "both", image: u("pocket-rounded.png"), visible: true },
          "pocket-product": { type: "both", image: u("pocket-rounded.png"), visible: true },
        }),
        opt("pocket-style", "pocket-square", "Square Pocket", 100, {
          "pocket-front": { type: "both", image: u("pocket-square.png"), visible: true },
          "pocket-product": { type: "both", image: u("pocket-square.png"), visible: true },
        }),
      ]),
    ],

    rules: [],

    embroidery: {
      price: 5,
      maxLength: 15,
      requiresGroup: "pocket-style",
      hideForOptionIds: ["no-pocket"],
      targetNodeIds: ["pocket-front", "pocket-product"],
      fonts: [
        { id: "script", name: "Script", family: "'Brush Script MT','Lucida Handwriting',cursive", style: "italic", weight: 700 },
        { id: "serif-italic", name: "Serif", family: "'Georgia','Times New Roman',serif", style: "italic", weight: 400 },
        { id: "serif-bold", name: "Block", family: "'Georgia','Times New Roman',serif", style: "normal", weight: 700 },
        { id: "sans-bold", name: "Modern", family: "'Helvetica',Arial,sans-serif", style: "normal", weight: 700 },
      ],
      threadColors: [
        { id: "ivory", name: "Ivory", color: "#f5efe1" },
        { id: "sand", name: "Sand", color: "#d9c9a3" },
        { id: "gold", name: "Gold", color: "#c8a34a" },
        { id: "rust", name: "Rust", color: "#a55c3d" },
        { id: "brick", name: "Brick", color: "#a03a3a" },
        { id: "rose", name: "Rose", color: "#c8879b" },
        { id: "plum", name: "Plum", color: "#6b3d6b" },
        { id: "espresso", name: "Espresso", color: "#4a2e20" },
        { id: "charcoal", name: "Charcoal", color: "#3a3a3a" },
        { id: "sage", name: "Sage", color: "#96a689" },
        { id: "stone", name: "Stone", color: "#b5b0a2" },
        { id: "steel", name: "Steel", color: "#7a8794" },
        { id: "navy", name: "Navy", color: "#2b3a52" },
        { id: "black", name: "Black", color: "#161616" },
        { id: "silver", name: "Silver", color: "#c8c8c8" },
      ],
    },
  };
}

export function jacketImageTestTemplate(productId) {
  const u = (k) => `/customizer/${k}`;
  return {
    productId, canvas: { ...DEFAULT_CANVAS }, baseImage: "",
    fabrics: [], defaultFabricId: null, sections: [],
    nodes: [
      node("model-base", "Fixed Model", u("model-base.png"), 0, 0, 1000, 1400, 0, true, null, "front"),
      node("jacket-body", "Jacket Body", u("jacket-body.png"), 0, 0, 1000, 1400, 1, true, null, "front"),
    ],
    groups: [], rules: [],
  };
}

export function trouserTemplate(productId, fabricId = "charcoal") {
  const r = (k) => seedRef(k, "ffffff");
  return {
    productId, canvas: { ...DEFAULT_CANVAS }, baseImage: r("leg"),
    fabrics: [
      { id: "charcoal", name: "Charcoal Wool", color: "#4a4e57", texture: "seed:tex-twill", tile: 0.8, priceDelta: 0 },
      { id: "navy", name: "Navy Wool", color: "#2f3b57", texture: "seed:tex-twill", tile: 0.8, priceDelta: 200 },
      { id: "stone", name: "Stone Cotton", color: "#cfc8b8", texture: "seed:tex-oxford", tile: 0.7, priceDelta: 100 },
    ],
    defaultFabricId: fabricId,
    sections: [
      { id: "fabric", title: "Fabric", kind: "fabric" },
      { id: "fit", title: "Fit", groupIds: ["fit"] },
      { id: "pleats", title: "Pleats", groupIds: ["pleats-style"] },
      { id: "hem", title: "Hem", groupIds: ["hem-style"] },
    ],
    nodes: [
      node("left-leg", "Left Leg", r("leg"), 260, 250, 230, 1050, 1, true, "main", "front"),
      node("right-leg", "Right Leg", r("leg"), 510, 250, 230, 1050, 1, true, "main", "front"),
      node("left-hem", "Left Hem", r("hem"), 263, 1240, 224, 60, 2, false, "main", "front"),
      node("right-hem", "Right Hem", r("hem"), 513, 1240, 224, 60, 2, false, "main", "front"),
      node("waistband", "Waistband", r("waistband"), 260, 180, 480, 80, 3, true, "main", "front"),
      node("pleats", "Pleats", r("pleats-single"), 300, 270, 80, 140, 4, false, null, "front"),
      node("product-leg", "Flat Leg", r("leg"), 260, 250, 230, 1050, 1, true, "main", "product"),
    ],
    groups: [
      group("fit", "Fit", "slim-fit", [
        opt("fit", "slim-fit", "Slim Fit"),
        opt("fit", "regular-fit", "Regular Fit", 0, {
          "left-leg": { type: "position", geometry: { x: 240, width: 255 } },
          "right-leg": { type: "position", geometry: { x: 505, width: 255 } },
          waistband: { type: "position", geometry: { x: 240, width: 520 } },
        }),
      ]),
      group("pleats-style", "Pleats", "flat-front", [
        opt("pleats-style", "flat-front", "Flat Front"),
        opt("pleats-style", "single-pleat", "Single Pleat", 150, { pleats: { type: "position", visible: true } }),
        opt("pleats-style", "double-pleat", "Double Pleat", 250, { pleats: { type: "both", image: r("pleats-double"), geometry: { width: 130 }, visible: true } }),
      ]),
      group("hem-style", "Hem", "plain-hem", [
        opt("hem-style", "plain-hem", "Plain Hem"),
        opt("hem-style", "cuffed-hem", "Cuffed Hem", 200, { "left-hem": { type: "position", visible: true }, "right-hem": { type: "position", visible: true } }),
      ]),
    ],
    rules: [],
  };
}

export const blankTemplate = (productId) => ({
  productId, canvas: { ...DEFAULT_CANVAS }, baseImage: "", nodes: [], groups: [], rules: [], fabrics: [], defaultFabricId: null, sections: [],
});

const SUIT_WAISTCOAT_NODES = [
  { id: "waistcoat-model-base", name: "Waistcoat Model", image: "/customizer/model-base.png", x: 23, y: 8, width: 965, height: 1431, rotation: 0, visible: true, zIndex: 0, locked: true, fabric: null, view: "waistcoat", useVariants: false, imageVariants: [] },
  { id: "waistcoat-shirt-base", name: "Waistcoat Shirt Base", image: "/customizer/shirt-base.png", x: 388, y: 215, width: 229, height: 316, rotation: 0, visible: true, zIndex: 1, locked: true, fabric: null, view: "waistcoat", useVariants: false, imageVariants: [] },
  { id: "waistcoat-single", name: "Single Breasted Waistcoat", image: "/customizer/waist-coat-single-bursted.png", x: 320, y: 225, width: 360, height: 620, crop: { type: "rect", x: 35.1, y: 12.6, w: 28.2, h: 34.3, feather: 0 }, rotation: 0, visible: false, zIndex: 2, locked: false, fabric: null, view: "waistcoat", useVariants: false, imageVariants: [] },
  { id: "waistcoat-double", name: "Double Breasted Waistcoat", image: "/customizer/waist-coat-doouble-brusted.png", x: 320, y: 225, width: 360, height: 620, crop: { type: "rect", x: 35.1, y: 13.1, w: 28.9, h: 34.4, feather: 0 }, rotation: 0, visible: false, zIndex: 2, locked: false, fabric: null, view: "waistcoat", useVariants: false, imageVariants: [] },
];

const SUIT_WAISTCOAT_SECTION = {
  id: "waistcoat-customization",
  title: "Waistcoat Style",
  groupIds: ["waistcoat-style"],
  views: ["waistcoat"],
};

const SUIT_WAISTCOAT_GROUP = {
  id: "waistcoat-style",
  name: "Waistcoat Style",
  defaultOptionId: "no-waistcoat",
  options: [
    { id: "no-waistcoat", groupId: "waistcoat-style", name: "No Waistcoat", priceDelta: 0, updates: {
      "waistcoat-single": { type: "position", visible: false },
      "waistcoat-double": { type: "position", visible: false },
    } },
    { id: "single-breasted", groupId: "waistcoat-style", name: "Single Breasted", priceDelta: 0, updates: {
      "waistcoat-single": { type: "position", visible: true },
      "waistcoat-double": { type: "position", visible: false },
    } },
    { id: "double-breasted", groupId: "waistcoat-style", name: "Double Breasted", priceDelta: 0, updates: {
      "waistcoat-single": { type: "position", visible: false },
      "waistcoat-double": { type: "position", visible: true },
    } },
  ],
};

const SUIT_BUTTON_COUNT_GROUPS = [
  {
    id: "single-button-count",
    name: "Single Breasted Buttons",
    defaultOptionId: "single-1-button",
    dependsOn: "notch",
    options: [
      { id: "single-1-button", groupId: "single-button-count", name: "Single Breasted - 1 Button", priceDelta: 0, updates: {} },
      { id: "single-2-buttons", groupId: "single-button-count", name: "Single Breasted - 2 Buttons", priceDelta: 0, updates: {} },
    ],
  },
  {
    id: "double-button-count",
    name: "Double Breasted Buttons",
    defaultOptionId: "double-2-buttons",
    dependsOn: "shawl",
    options: [
      { id: "double-2-buttons", groupId: "double-button-count", name: "Double Breasted - 2 Buttons", priceDelta: 0, updates: {} },
      { id: "double-4-buttons", groupId: "double-button-count", name: "Double Breasted - 4 Buttons", priceDelta: 0, updates: {} },
      { id: "double-6-buttons", groupId: "double-button-count", name: "Double Breasted - 6 Buttons", priceDelta: 0, updates: {} },
    ],
  },
];

const SUIT_BUTTON_LAYOUTS = {
  single: [[51, 53], [51, 64]],
  // First 2 are the existing middle row, 3-4 add the lower row, 5-6 add the upper row.
  double: [[42, 60], [58, 60], [42, 68], [58, 68], [42, 52], [58, 52]],
};
const createSuitButtonNodes = (view, coat, zIndex) => Object.entries(SUIT_BUTTON_LAYOUTS).flatMap(([style, points]) =>
  points.map(([xPercent, yPercent], index) => {
    const width = 36;
    const height = 36;
    const centerX = coat.x + (coat.width * xPercent) / 100;
    const centerY = coat.y + (coat.height * yPercent) / 100;
    const slot = index + 1;
    const title = style === "single" ? "Single Breasted" : "Double Breasted";
    return {
      id: `button-${view}-${style}-${slot}`,
      name: `${title} Button ${slot} - ${view === "front" ? "Front" : "Product"} View`,
      image: "/customizer/suit-button.svg",
      x: Math.round(centerX - width / 2),
      y: Math.round(centerY - height / 2),
      width,
      height,
      rotation: 0,
      visible: true,
      zIndex,
      locked: false,
      fabric: null,
      view,
      svgButton: true,
      buttonStyle: style,
      buttonSlot: slot,
      useVariants: false,
      imageVariants: [],
    };
  })
);
const SUIT_BUTTON_NODES = [
  ...createSuitButtonNodes("front", { x: 265, y: 209, width: 481, height: 576 }, 3),
  ...createSuitButtonNodes("product", { x: 200, y: 150, width: 600, height: 900 }, 2),
];

const SUIT_PAINT_BASE_NODES = [
  { id: "paint-base-front", name: "Paint Front Model Base", image: "/customizer/model-base.png", x: 23, y: 8, width: 965, height: 1431, rotation: 0, visible: true, zIndex: 0, locked: true, fabric: null, view: "paint", paintSide: "front", useVariants: false, imageVariants: [] },
  { id: "paint-base-back", name: "Paint Back Model Base", image: "/customizer/model-back.png", x: 23, y: 8, width: 965, height: 1431, rotation: 0, visible: true, zIndex: 0, locked: true, fabric: null, view: "paint", paintSide: "back", useVariants: false, imageVariants: [] },
];
const SUIT_PAINT_OVERLAY_NODES = [
  { id: "paint-model-front", name: "Front Paint Image", image: "/customizer/loosefit-front.png", x: 23, y: 8, width: 965, height: 1431, rotation: 0, visible: true, zIndex: 1, locked: false, fabric: "main", view: "paint", paintSide: "front", useVariants: false, imageVariants: [] },
  { id: "paint-model-back", name: "Back Paint Image", image: "/customizer/loosefit-back.png", x: 23, y: 8, width: 965, height: 1431, rotation: 0, visible: true, zIndex: 1, locked: false, fabric: "main", view: "paint", paintSide: "back", useVariants: false, imageVariants: [] },
];

export function ensureSuitWaistcoatView(template) {
  if (!template || template.productId !== "custom-suit") return template;
  const hasWaistcoatView = template.nodes?.some((item) => item.view === "waistcoat");
  let nodes = hasWaistcoatView
    ? template.nodes
    : [...(template.nodes || []), ...JSON.parse(JSON.stringify(SUIT_WAISTCOAT_NODES))];
  nodes = nodes.filter((item) => item.id !== "buttons-front" && item.id !== "buttons-product");
  const existingButtonNodeIds = new Set(nodes.map((item) => item.id));
  nodes = [
    ...nodes,
    ...SUIT_BUTTON_NODES.filter((item) => !existingButtonNodeIds.has(item.id)).map((item) => JSON.parse(JSON.stringify(item))),
  ];
  const canonicalButtons = new Map(SUIT_BUTTON_NODES.map((node) => [node.id, node]));
  nodes = nodes.map((node) => {
    if (!node.svgButton) return node;
    const canonical = canonicalButtons.get(node.id);
    if (!canonical) return node;
    const outsideCanvas = node.x < 0 || node.y < 0 || node.x >= template.canvas.width || node.y >= template.canvas.height;
    return outsideCanvas
      ? { ...node, x: canonical.x, y: canonical.y, width: canonical.width, height: canonical.height }
      : node;
  });
  const currentPaintNodes = nodes.filter((item) => item.view === "paint");
  const paintNodeIds = new Set(currentPaintNodes.map((item) => item.id));
  const requiredPaintNodes = [...SUIT_PAINT_BASE_NODES, ...SUIT_PAINT_OVERLAY_NODES];
  const missingPaintNodes = requiredPaintNodes.filter((item) => !paintNodeIds.has(item.id));
  nodes = [
    ...nodes.map((item) => {
      if (item.view === "waistcoat" && (item.id === "waistcoat-single" || item.id === "waistcoat-double")) {
        const originalWaistcoat = SUIT_WAISTCOAT_NODES.find((node) => node.id === item.id);
        return { ...item, image: originalWaistcoat.image, imageVariants: [], fabric: null, fabricBlend: undefined, useFabricTexture: false, locked: false };
      }
      if (item.view !== "paint") return item;
      if (item.id.startsWith("paint-base-")) return { ...item, zIndex: 0 };
      const paintSide = item.paintSide || (item.id.includes("back") ? "back" : item.id.includes("front") ? "front" : undefined);
      return {
        ...item,
        ...(paintSide && { paintSide }),
        ...(item.id === "paint-model-front" && { name: "Front Paint Image" }),
        ...(item.id === "paint-model-back" && { name: "Back Paint Image" }),
        zIndex: Math.max(1, Number(item.zIndex) || 0),
      };
    }),
    ...missingPaintNodes.map((item) => JSON.parse(JSON.stringify(item))),
  ];
  const sections = (template.sections || [])
    .filter((section) => !["button-count", "button-color"].includes(section.id))
    .filter((section) => !(section.kind === "fabric" && section.views?.length && section.views.every((view) => view === "paint" || view === "waistcoat")))
    .map((section) => section.kind === "fabric" && section.views
      ? { ...section, views: section.views.filter((view) => view !== "paint" && view !== "waistcoat") }
      : section);
  const groups = template.groups || [];
  const normalizedGroups = groups.map((group) => group.id === "paint-style"
    ? {
        ...group,
        options: (group.options || []).map((option) => ({
          ...option,
          updates: Object.fromEntries(Object.entries(option.updates || {}).map(([nodeId, update]) => {
            if (update?.type !== "image" || update.visible === undefined) return [nodeId, update];
            const { visible: _visible, ...validUpdate } = update;
            return [nodeId, validUpdate];
          })),
        })),
      }
    : group);
  const existingGroup = groups.find((group) => group.id === "waistcoat-style");
  const hasNoWaistcoatOption = existingGroup?.options?.some((option) => option.id === "no-waistcoat");
  const nextGroup = existingGroup && !hasNoWaistcoatOption
    ? {
        ...existingGroup,
        defaultOptionId: "no-waistcoat",
        options: [JSON.parse(JSON.stringify(SUIT_WAISTCOAT_GROUP.options[0])), ...existingGroup.options],
      }
    : existingGroup;
  const groupsWithButtonCounts = normalizedGroups.map((group) => {
    if (group.id === "coat-style") {
      return {
        ...group,
        options: group.options.map((option) => {
          const updates = { ...(option.updates || {}) };
          delete updates["buttons-front"];
          return { ...option, updates };
        }),
      };
    }
    return group;
  });
  const groupsWithWaistcoat = existingGroup
    ? groupsWithButtonCounts.map((group) => group.id === existingGroup.id ? nextGroup : group)
    : [...groupsWithButtonCounts, JSON.parse(JSON.stringify(SUIT_WAISTCOAT_GROUP))];
  const groupsWithCounts = SUIT_BUTTON_COUNT_GROUPS.reduce((result, buttonGroup) => {
    const existing = result.find((group) => group.id === buttonGroup.id);
    if (!existing) return [...result, JSON.parse(JSON.stringify(buttonGroup))];
    const requiredIds = new Set(buttonGroup.options.map((option) => option.id));
    const options = buttonGroup.options.map((option) => {
      const saved = existing.options.find((item) => item.id === option.id);
      return saved ? { ...saved, name: option.name } : JSON.parse(JSON.stringify(option));
    });
    return result.map((group) => group.id === buttonGroup.id
      ? {
          ...group,
          name: buttonGroup.name,
          dependsOn: buttonGroup.dependsOn,
          defaultOptionId: buttonGroup.defaultOptionId,
          options: [...options, ...existing.options.filter((option) => !requiredIds.has(option.id))],
        }
      : group);
  }, groupsWithWaistcoat);
  const sectionsWithButtons = sections.map((section) => section.id === "coat-customization"
    ? { ...section, groupIds: [...new Set([...(section.groupIds || []), "single-button-count", "double-button-count"])] }
    : section);
  return {
    ...template,
    nodes,
    sections: sectionsWithButtons.some((section) => section.id === SUIT_WAISTCOAT_SECTION.id)
      ? sectionsWithButtons
      : [...sectionsWithButtons, JSON.parse(JSON.stringify(SUIT_WAISTCOAT_SECTION))],
    groups: groupsWithCounts,
  };
}


export function suitTemplate(productId, fabricId = "navy-twill") {
  const u = (k) => `/customizer/${k}`;

  return {
    productId,

    canvas: { width: 1000, height: 1400 },
    baseImage: "",

    fabrics: [
      {
        id: "white-poplin",
        name: "White Poplin",
        color: "#ffffff",
        priceDelta: 0,
        tile: null
      },
      {
        id: "pink-oxford",
        name: "Pink Oxford",
        color: "#f2c4cf",
        texture: "seed:tex-oxford",
        tile: 0.7,
        priceDelta: 200
      },
      {
        id: "sky-twill",
        name: "Sky Blue Twill",
        color: "#b9d3ec",
        texture: "seed:tex-twill",
        tile: 0.8,
        priceDelta: 150
      },
      {
        id: "mint-linen",
        name: "Mint Linen",
        color: "#cfe6d8",
        texture: "seed:tex-linen",
        tile: 0.9,
        priceDelta: 300
      },
      {
        id: "navy-twill",
        name: "Navy Twill",
        color: "#3b4a6b",
        texture: "seed:tex-twill",
        tile: 0.8,
        priceDelta: 250
      }
    ],

    defaultFabricId: fabricId,

    sections: [
      {
        id: "fabric",
        title: "Suit Fabric",
        kind: "fabric",
        views: ["product", "front", "back"]
      },
      {
        id: "coat-customization",
        title: "Coat Customization",
        groupIds: ["coat-style", "lapel-shawl", "lapel-notch"],
        views: ["front", "product"]
      },
      {
        id: "paint-customization",
        title: "Paint Design",
        groupIds: ["paint-style"],
        views: ["paint"]
      },
      SUIT_WAISTCOAT_SECTION
    ],

    nodes: [
      // FRONT VIEW
      {
        id: "model-base",
        name: "Male Model",
        image: u("model-base.png"),
        x: 23,
        y: 8,
        width: 965,
        height: 1431,
        rotation: 0,
        visible: true,
        zIndex: 0,
        locked: false,
        fabric: null,
        view: "front",
        useVariants: false,
        imageVariants: []
      },
      {
        id: "shirt-base",
        name: "Inner Shirt",
        image: u("shirt-base.png"),
        x: 388,
        y: 215,
        width: 229,
        height: 316,
        rotation: 0,
        visible: true,
        zIndex: 1,
        locked: true,
        fabric: null,
        view: "front",
        useVariants: false,
        imageVariants: [],
        variantTitle: ""
      },
      {
        id: "coat-front",
        name: "Suit Coat",
        image: u("coat-shawl.png"),
        x: 265,
        y: 209,
        width: 481,
        height: 576,
        rotation: 0,
        visible: true,
        zIndex: 2,
        locked: false,
        fabric: "main",
        view: "front",
        useVariants: false,
        imageVariants: []
      },

      // BACK VIEW
      {
        id: "model-back",
        name: "Male Model Back",
        image: u("model-back.png"),
        x: 23,
        y: 8,
        width: 965,
        height: 1431,
        rotation: 0,
        visible: true,
        zIndex: 0,
        locked: false,
        fabric: null,
        view: "back",
        useVariants: false,
        imageVariants: []
      },
      {
        id: "coat-back",
        name: "Suit Coat Back",
        image: u("suit-coat-back.png"),
        x: 265,
        y: 209,
        width: 481,
        height: 576,
        rotation: 0,
        visible: true,
        zIndex: 1,
        locked: false,
        fabric: "main",
        view: "back",
        useVariants: false,
        imageVariants: []
      },

      // PRODUCT VIEW
      {
        id: "coat-product",
        name: "Suit Coat Flat",
        image: u("coat-notch.png"),
        x: 200,
        y: 150,
        width: 600,
        height: 900,
        rotation: 0,
        visible: true,
        zIndex: 0,
        locked: false,
        fabric: "main",
        view: "product",
        useVariants: false,
        imageVariants: []
      },
      {
        id: "coat-product-middle",
        name: "Middle Coat Layer",
        image: u("coat-middle.png"),
        x: 200,
        y: 150,
        width: 600,
        height: 900,
        rotation: 0,
        visible: true,
        zIndex: 1,
        locked: false,
        fabric: "main",
        view: "product",
        useVariants: false,
        imageVariants: []
      },

      // PAINT VIEW - FRONT/BACK MODEL BASES AND OVERLAYS
      ...SUIT_PAINT_OVERLAY_NODES,

      // WAISTCOAT NODES
      ...SUIT_PAINT_BASE_NODES,
      ...SUIT_WAISTCOAT_NODES
    ],

    groups: [
      // COAT STYLE
      {
        id: "coat-style",
        name: "Coat Style",
        defaultOptionId: "shawl",
        options: [
          {
            id: "shawl",
            groupId: "coat-style",
            name: "Shawl Style",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("coat-shawl.png"),
                geometry: {
                  x: 262,
                  width: 478,
                  height: 599
                }
              },
              "coat-product": {
                type: "image",
                image: u("coat-shawl.png")
              }
            }
          },
          {
            id: "notch",
            groupId: "coat-style",
            name: "Notch Style",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("coat-notch.png"),
                geometry: {
                  x: 263,
                  y: 221,
                  width: 473,
                  height: 567
                }
              },
              "coat-product": {
                type: "image",
                image: u("coat-notch.png")
              }
            }
          },
          {
            id: "mandarin",
            groupId: "coat-style",
            name: "Mandarin Style",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("coat-mandarin.png"),
                geometry: {
                  x: 273,
                  y: 212,
                  width: 467,
                  height: 545
                }
              },
              "coat-product": {
                type: "image",
                image: u("coat-mandarin.png")
              }
            }
          }
        ]
      },

      // SHAWL LAPELS
      {
        id: "lapel-shawl",
        name: "Shawl Lapels",
        defaultOptionId: "shawl-1",
        dependsOn: "shawl",
        options: [
          {
            id: "shawl-1",
            groupId: "lapel-shawl",
            name: "Shawl Lapel 1",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "image",
                image: u("shawl-1.png")
              },
              "coat-product": {
                type: "image",
                image: u("shawl-1.png")
              }
            }
          },
          {
            id: "shawl-2",
            groupId: "lapel-shawl",
            name: "Shawl Lapel 2",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("shawl-2.png"),
                geometry: { x: 263, y: 207 }
              },
              "coat-product": {
                type: "image",
                image: u("shawl-2.png")
              }
            }
          },
          {
            id: "shawl-3",
            groupId: "lapel-shawl",
            name: "Shawl Lapel 3",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("shawl-3.png"),
                geometry: {
                  x: 271,
                  y: 221,
                  width: 466,
                  height: 557
                }
              },
              "coat-product": {
                type: "image",
                image: u("shawl-3.png")
              }
            }
          },
          {
            id: "shawl-4",
            groupId: "lapel-shawl",
            name: "Shawl Lapel 4",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("shawl-4.png"),
                geometry: {
                  x: 263,
                  y: 214,
                  width: 482,
                  height: 563
                }
              },
              "coat-product": {
                type: "image",
                image: u("shawl-4.png")
              },
              "model-base": {
                type: "position",
                geometry: { x: 24, y: 12 }
              }
            }
          },
          {
            id: "shawl-5",
            groupId: "lapel-shawl",
            name: "Shawl Lapel 5",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("shawl-5.png"),
                geometry: {
                  x: 263,
                  y: 207,
                  width: 478,
                  height: 583
                }
              },
              "coat-product": {
                type: "image",
                image: u("shawl-5.png")
              }
            }
          },
          {
            id: "shawl-6",
            groupId: "lapel-shawl",
            name: "Shawl Lapel 6",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("shawl-6.png"),
                geometry: { x: 262 }
              },
              "coat-product": {
                type: "image",
                image: u("shawl-6.png")
              }
            }
          },
          {
            id: "shawl-7",
            groupId: "lapel-shawl",
            name: "Shawl Lapel 7",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("shawl-7.png"),
                geometry: {
                  x: 269,
                  y: 211,
                  width: 469,
                  height: 557
                }
              },
              "coat-product": {
                type: "image",
                image: u("shawl-7.png")
              }
            }
          }
        ]
      },

      // NOTCH LAPELS
      {
        id: "lapel-notch",
        name: "Notch Lapels",
        defaultOptionId: "notch-1",
        dependsOn: "notch",
        options: [
          {
            id: "notch-1",
            groupId: "lapel-notch",
            name: "Notch Lapel 1",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("notch-1.png"),
                geometry: { x: 264, y: 210 }
              },
              "coat-product": {
                type: "image",
                image: u("notch-1.png")
              }
            }
          },
          {
            id: "notch-2",
            groupId: "lapel-notch",
            name: "Notch Lapel 2",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("notch-2.png"),
                geometry: {
                  x: 268,
                  y: 212,
                  width: 470,
                  height: 588
                }
              },
              "coat-product": {
                type: "image",
                image: u("notch-2.png")
              }
            }
          },
          {
            id: "notch-3",
            groupId: "lapel-notch",
            name: "Notch Lapel 3",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("notch-3.png"),
                geometry: {
                  x: 264,
                  width: 477,
                  height: 577
                }
              },
              "coat-product": {
                type: "image",
                image: u("notch-3.png")
              }
            }
          },
          {
            id: "notch-4",
            groupId: "lapel-notch",
            name: "Notch Lapel 4",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("notch-4.png"),
                geometry: {
                  x: 268,
                  y: 214,
                  width: 473,
                  height: 563
                }
              },
              "coat-product": {
                type: "image",
                image: u("notch-4.png")
              }
            }
          },
          {
            id: "notch-5",
            groupId: "lapel-notch",
            name: "Notch Lapel 5",
            priceDelta: 0,
            updates: {
              "coat-front": {
                type: "both",
                image: u("notch-5.png"),
                geometry: {
                  x: 268,
                  y: 206,
                  width: 472,
                  height: 568
                }
              },
              "coat-product": {
                type: "image",
                image: u("notch-5.png")
              }
            }
          }
        ]
      },

      // PAINT OPTIONS
      {
        id: "paint-style",
        name: "Paint Options",
        defaultOptionId: "loose-fit",
        options: [
          {
            id: "loose-fit",
            groupId: "paint-style",
            name: "Loose Fit",
            priceDelta: 0,
            updates: {
              "paint-model-front": {
                type: "image",
                image: u("loosefit-front.png")
              },
              "paint-model-back": {
                type: "image",
                image: u("loosefit-back.png")
              }
            }
          }
        ]
      },

      SUIT_WAISTCOAT_GROUP
    ],

    rules: []
  };
}


export const PRESETS = {
  suit: { label: "Suit / Coat layout", build: suitTemplate },
  frontViewShirt: { label: "Real Front View Shirt (Images)", build: realFrontShirtTemplate },
  shirt: { label: "Shirt layout (Model)", build: shirtTemplate },
  trousers: { label: "Trousers layout", build: trouserTemplate },
  blank: { label: "Blank (add nodes yourself)", build: blankTemplate },
  jacketImageTest: { label: "Jacket overlay test", build: jacketImageTestTemplate },
};

const DEMO = [
  { id: "custom-suit", name: "Custom Tailored Suit", category: "Suits", basePrice: 15000, preset: "suit", fabric: "navy-twill", description: "Premium tailored suit with multiple lapel styles.", hasFlatView: true },
  { id: "real-front-shirt", name: "Real Front Shirt", category: "Shirts", basePrice: 4500, preset: "frontViewShirt", fabric: "white-poplin", description: "Real front view with multiple collars and pockets.", hasFlatView: false },
  { id: "classic-formal-shirt", name: "Classic Formal Shirt", category: "Shirts", basePrice: 4200, preset: "shirt", fabric: "sky-twill", description: "A timeless formal shirt in fine two-ply cotton.", hasFlatView: false },
  { id: "jacket-overlay-test", name: "Jacket Overlay Test", category: "Jackets", basePrice: 0, preset: "jacketImageTest", description: "Fixed model with aligned transparent jacket overlay.", hasFlatView: false },
];

export function buildSeed() {
  const now = new Date().toISOString();
  const products = [], drafts = {}, versions = {};
  for (const d of DEMO) {
    const template = PRESETS[d.preset].build(d.id, d.fabric);
    const versionId = `ver_${d.id}_1`;
    products.push({ id: d.id, name: d.name, description: d.description, category: d.category, basePrice: d.basePrice, status: "published", publishedVersionId: versionId, hasFlatView: !!d.hasFlatView, createdAt: now, updatedAt: now });
    drafts[d.id] = template;
    versions[versionId] = { id: versionId, productId: d.id, number: 1, publishedAt: now, template: JSON.parse(JSON.stringify(template)) };
  }
  return { products, drafts, versions };
}
