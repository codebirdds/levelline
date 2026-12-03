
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
  { id: "waistcoat-single", name: "Single Breasted Waistcoat", image: "/customizer/waist-coat-single-bursted.png", x: 320, y: 225, width: 360, height: 620, crop: { type: "rect", x: 35.1, y: 12.6, w: 28.2, h: 34.3, feather: 0 }, rotation: 0, visible: false, zIndex: 2, locked: false, fabric: "main", view: "waistcoat", useVariants: false, imageVariants: [] },
  { id: "waistcoat-double", name: "Double Breasted Waistcoat", image: "/customizer/waist-coat-doouble-brusted.png", x: 320, y: 225, width: 360, height: 620, crop: { type: "rect", x: 35.1, y: 13.1, w: 28.9, h: 34.4, feather: 0 }, rotation: 0, visible: false, zIndex: 2, locked: false, fabric: "main", view: "waistcoat", useVariants: false, imageVariants: [] },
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
  { id: "paint-model-front", name: "Front Paint Image", image: "/customizer/pant-front1.png", x: 316, y: 620, width: 368, height: 805, rotation: 0, visible: true, zIndex: 1, locked: false, fabric: "main", view: "paint", paintSide: "front", useVariants: false, imageVariants: [] },
  { id: "paint-model-back", name: "Back Paint Image", image: "/customizer/pant-back1.png", x: 316, y: 620, width: 368, height: 805, rotation: 0, visible: true, zIndex: 1, locked: false, fabric: "main", view: "paint", paintSide: "back", useVariants: false, imageVariants: [] },
];
const SUIT_BACK_LAYER_NODE = {
  id: "coat-back-2",
  name: "Suit Coat Back 2",
  image: "/customizer/suit-coat-back2.png",
  x: 267,
  y: 200,
  width: 480,
  height: 573,
  rotation: 0,
  visible: true,
  zIndex: 2,
  locked: false,
  fabric: "main",
  view: "back",
  useVariants: false,
  imageVariants: [],
};
const SUIT_BACK_STYLE_GROUP = {
  id: "back-coat-style",
  name: "Back Coat Style",
  defaultOptionId: "back-coat-1",
  options: [
    {
      id: "back-coat-1",
      groupId: "back-coat-style",
      name: "Back Coat 1",
      priceDelta: 0,
      updates: {
        "coat-back": { type: "position", visible: true },
        "coat-back-2": { type: "position", visible: false },
      },
    },
    {
      id: "back-coat-2",
      groupId: "back-coat-style",
      name: "Back Coat 2",
      priceDelta: 0,
      updates: {
        "coat-back": { type: "position", visible: false },
        "coat-back-2": { type: "position", visible: true },
      },
    },
  ],
};
const SUIT_POCKET_VIEWS = {
  front: {
    // Garment-left is viewer-right in both the front and flat product views.
    centers: { left: [650, 570], leftExtra: [650, 516], right: [370, 570] },
    sizes: { flap: [88, 46], welted: [88, 30], patched: [64, 76] },
    zIndex: 5,
  },
  product: {
    centers: { left: [645, 715], leftExtra: [645, 645], right: [355, 715] },
    sizes: { flap: [110, 58], welted: [110, 38], patched: [80, 94] },
    zIndex: 4,
  },
};
const SUIT_POCKET_NODES = Object.entries(SUIT_POCKET_VIEWS).flatMap(([view, settings]) => [
  { key: "left-1", label: "Left Pocket 1", center: settings.centers.left },
  { key: "left-2", label: "Left Pocket 2", center: settings.centers.leftExtra },
  { key: "right-1", label: "Right Pocket", center: settings.centers.right },
].map(({ key, label, center }) => {
  const [width, height] = settings.sizes.flap;
  return {
    id: `pocket-${view}-${key}`,
    name: `${label} - ${view === "front" ? "Front" : "Product"} View`,
    image: `/customizer/with-flap-${key.startsWith("left") ? "left" : "right"}.png`,
    x: Math.round(center[0] - width / 2),
    y: Math.round(center[1] - height / 2),
    width,
    height,
    rotation: 0,
    visible: false,
    zIndex: settings.zIndex,
    locked: false,
    fabric: "main",
    view,
    pocketLayer: true,
    useVariants: false,
    imageVariants: [],
  };
}));
const SUIT_POCKET_STYLE_OPTIONS = [
  { id: "pocket-with-flap", name: "With flap", kind: "flap", triple: false, left: "/customizer/with-flap-left.png", right: "/customizer/with-flap-right.png" },
  { id: "pocket-double-welted", name: "Double-welted", kind: "welted", triple: false, left: "/customizer/double-welted-left.png", right: "/customizer/double-welted-right.png" },
  { id: "pocket-patched", name: "Patched", kind: "patched", triple: false, left: "/customizer/patched-left.png", right: "/customizer/pathed-right.png" },
  { id: "pocket-with-flap-x3", name: "With flap x3", kind: "flap", triple: true, left: "/customizer/with-flap-left.png", right: "/customizer/with-flap-right.png" },
  { id: "pocket-double-welted-x3", name: "Double-welted x3", kind: "welted", triple: true, left: "/customizer/double-welted-left.png", right: "/customizer/double-welted-right.png" },
].map((pocket) => {
  const updates = {};
  for (const [view, settings] of Object.entries(SUIT_POCKET_VIEWS)) {
    for (const slot of [
      { key: "left-1", side: "left", center: settings.centers.left, visible: true },
      { key: "left-2", side: "left", center: settings.centers.leftExtra, visible: pocket.triple },
      { key: "right-1", side: "right", center: settings.centers.right, visible: true },
    ]) {
      const [width, height] = settings.sizes[pocket.kind];
      const [centerX, centerY] = slot.center;
      const nodeId = `pocket-${view}-${slot.key}`;
      updates[nodeId] = {
        type: "both",
        image: pocket[slot.side],
        visible: slot.visible,
        geometry: { x: Math.round(centerX - width / 2), y: Math.round(centerY - height / 2), width, height },
      };
    }
  }
  return { id: pocket.id, groupId: "coat-pocket-style", name: pocket.name, priceDelta: 0, updates };
});
const SUIT_POCKET_STYLE_GROUP = {
  id: "coat-pocket-style",
  name: "Pockets",
  defaultOptionId: "pocket-with-flap",
  options: SUIT_POCKET_STYLE_OPTIONS,
};
const SUIT_POCKET_SECTION = {
  id: "pocket-customization",
  title: "Pockets",
  groupIds: ["coat-pocket-style"],
  views: ["front", "product"],
};
const SUIT_PRODUCT_BOTTOM_NODE = {
  id: "coat-product-bottom",
  name: "Bottom Coat Layer",
  image: "/customizer/coat-bottom.png",
  x: 200,
  y: 150,
  width: 600,
  height: 900,
  rotation: 0,
  visible: true,
  zIndex: 2,
  locked: false,
  fabric: "main",
  view: "product",
  useVariants: false,
  imageVariants: [],
};
const SUIT_PAINT_STYLE_GROUP = {
  id: "paint-style",
  name: "Paint Options",
  defaultOptionId: "paint-style-1",
  options: [1, 2, 3, 4].map((number) => ({
    id: `paint-style-${number}`,
    groupId: "paint-style",
    name: `Paint Style ${number}`,
    priceDelta: 0,
    updates: {
      "paint-model-front": { type: "image", image: `/customizer/pant-front${number}.png` },
      "paint-model-back": { type: "image", image: `/customizer/pant-back${number}.png` },
      "pants-front": { type: "both", image: `/customizer/pant-front${number}.png`, visible: true },
      "pants-back": { type: "both", image: `/customizer/pant-back${number}.png`, visible: true },
      "pants-waistcoat": { type: "both", image: `/customizer/pant-front${number}.png`, visible: true },
    },
  })),
};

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
    return {
      ...node,
      locked: false,
      ...(outsideCanvas && { x: canonical.x, y: canonical.y, width: canonical.width, height: canonical.height }),
    };
  });
  const existingPocketNodeIds = new Set(nodes.map((node) => node.id));
  nodes = [
    ...nodes,
    ...SUIT_POCKET_NODES.filter((node) => !existingPocketNodeIds.has(node.id)).map((node) => JSON.parse(JSON.stringify(node))),
  ];
  if (!nodes.some((node) => node.id === SUIT_BACK_LAYER_NODE.id)) {
    const backCoat = nodes.find((node) => node.id === "coat-back");
    nodes.push({
      ...SUIT_BACK_LAYER_NODE,
      ...(backCoat && { x: backCoat.x, y: backCoat.y, width: backCoat.width, height: backCoat.height }),
    });
  }
  if (!nodes.some((node) => node.id === SUIT_PRODUCT_BOTTOM_NODE.id)) {
    nodes.push(JSON.parse(JSON.stringify(SUIT_PRODUCT_BOTTOM_NODE)));
  }
  const currentPaintNodes = nodes.filter((item) => item.view === "paint");
  const paintNodeIds = new Set(currentPaintNodes.map((item) => item.id));
  const requiredPaintNodes = [...SUIT_PAINT_BASE_NODES, ...SUIT_PAINT_OVERLAY_NODES];
  const missingPaintNodes = requiredPaintNodes.filter((item) => !paintNodeIds.has(item.id));
  nodes = [
    ...nodes.map((item) => {
      if (item.view === "waistcoat" && (item.id === "waistcoat-single" || item.id === "waistcoat-double")) {
        const originalWaistcoat = SUIT_WAISTCOAT_NODES.find((node) => node.id === item.id);
        return { ...item, image: originalWaistcoat.image, imageVariants: [], fabric: "main", fabricBlend: undefined, useFabricTexture: true, visible: false, locked: false };
      }
      if (item.view !== "paint") return item;
      if (item.id.startsWith("paint-base-")) return { ...item, zIndex: 0 };
      const paintSide = item.paintSide || (item.id.includes("back") ? "back" : item.id.includes("front") ? "front" : undefined);
      const oldPaintImage = item.id === "paint-model-front"
        ? "/customizer/loosefit-front.png"
        : item.id === "paint-model-back" ? "/customizer/loosefit-back.png" : null;
      const defaultPaintNode = SUIT_PAINT_OVERLAY_NODES.find((node) => node.id === item.id);
      return {
        ...item,
        ...(oldPaintImage && item.image?.endsWith(oldPaintImage) && defaultPaintNode && {
          image: defaultPaintNode.image,
          x: defaultPaintNode.x,
          y: defaultPaintNode.y,
          width: defaultPaintNode.width,
          height: defaultPaintNode.height,
          imageVariants: [],
        }),
        ...(paintSide && { paintSide }),
        ...(item.id === "paint-model-front" && { name: "Front Paint Image" }),
        ...(item.id === "paint-model-back" && { name: "Back Paint Image" }),
        ...(["paint-model-front", "paint-model-back"].includes(item.id) && { locked: false }),
        zIndex: Math.max(1, Number(item.zIndex) || 0),
      };
    }),
    ...missingPaintNodes.map((item) => JSON.parse(JSON.stringify(item))),
  ];
  const paintFront = nodes.find((item) => item.id === "paint-model-front");
  const paintBack = nodes.find((item) => item.id === "paint-model-back");
  if (paintFront && paintBack) {
    const frontPaintBase = nodes.find((item) => item.id === "paint-base-front") || SUIT_PAINT_BASE_NODES[0];
    const backPaintBase = nodes.find((item) => item.id === "paint-base-back") || SUIT_PAINT_BASE_NODES[1];
    const frontBase = nodes.find((item) => item.id === "model-base" && item.view === "front");
    const backBase = nodes.find((item) => item.view === "back" && Number(item.zIndex) === 0) || nodes.find((item) => item.id === "paint-base-back");
    const waistcoatBase = nodes.find((item) => item.id === "waistcoat-model-base");
    const geometryFor = (paintNode, paintBase, base) => {
      if (!base || !paintBase?.width || !paintBase?.height) {
        return { x: paintNode.x, y: paintNode.y, width: paintNode.width, height: paintNode.height };
      }
      return {
        x: Math.round(base.x + ((paintNode.x - paintBase.x) / paintBase.width) * base.width),
        y: Math.round(base.y + ((paintNode.y - paintBase.y) / paintBase.height) * base.height),
        width: Math.round((paintNode.width / paintBase.width) * base.width),
        height: Math.round((paintNode.height / paintBase.height) * base.height),
      };
    };
    const pantNode = (id, name, view, paintNode, paintBase, base) => ({
      ...paintNode,
      id,
      name,
      view,
      paintSide: undefined,
      ...geometryFor(paintNode, paintBase, base),
      visible: true,
      zIndex: 1.5,
      locked: false,
      fabric: "main",
      useFabricTexture: true,
    });
    const paintViewNodes = [
      pantNode("pants-front", "Front View Pants", "front", paintFront, frontPaintBase, frontBase),
      pantNode("pants-back", "Back View Pants", "back", paintBack, backPaintBase, backBase),
      pantNode("pants-waistcoat", "Waistcoat View Pants", "waistcoat", paintFront, frontPaintBase, waistcoatBase),
    ];
    const paintViewNodeIds = new Set(nodes.map((item) => item.id));
    nodes = [
      ...nodes.map((item) => paintViewNodes.some((paintNode) => paintNode.id === item.id)
        ? { ...item, visible: true, locked: false, fabric: "main", useFabricTexture: true }
        : item),
      ...paintViewNodes.filter((item) => !paintViewNodeIds.has(item.id)),
    ];
  }
  const sections = (template.sections || [])
    .filter((section) => !["button-count", "button-color"].includes(section.id))
    .filter((section) => !["coat-middle-fabric", "coat-bottom-fabric"].includes(section.id))
    .filter((section) => !(section.kind === "fabric" && section.views?.length && section.views.every((view) => view === "paint" || view === "waistcoat")))
    .map((section) => section.kind === "fabric" && section.views
      ? { ...section, views: section.views.filter((view) => view !== "paint" && view !== "waistcoat" && view !== "back") }
      : section);
  const groups = template.groups || [];
  const normalizedGroups = groups.map((group) => group.id === "paint-style"
    ? {
        ...SUIT_PAINT_STYLE_GROUP,
        ...group,
        name: SUIT_PAINT_STYLE_GROUP.name,
        defaultOptionId: SUIT_PAINT_STYLE_GROUP.defaultOptionId,
        options: SUIT_PAINT_STYLE_GROUP.options.map((paintOption) => {
          const savedOption = group.options?.find((option) => option.id === paintOption.id);
          return savedOption
            ? { ...paintOption, ...savedOption, name: paintOption.name, updates: { ...paintOption.updates, ...savedOption.updates } }
            : JSON.parse(JSON.stringify(paintOption));
        }),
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
  const existingBackGroup = groupsWithWaistcoat.find((group) => group.id === SUIT_BACK_STYLE_GROUP.id);
  const groupsWithBackStyle = existingBackGroup
    ? groupsWithWaistcoat.map((group) => group.id === SUIT_BACK_STYLE_GROUP.id
      ? { ...SUIT_BACK_STYLE_GROUP, ...group, options: SUIT_BACK_STYLE_GROUP.options.map((option) => {
          const saved = group.options?.find((item) => item.id === option.id);
          return saved ? { ...option, ...saved, updates: { ...option.updates, ...saved.updates } } : JSON.parse(JSON.stringify(option));
        }) }
      : group)
    : [...groupsWithWaistcoat, JSON.parse(JSON.stringify(SUIT_BACK_STYLE_GROUP))];
  const groupsWithCounts = SUIT_BUTTON_COUNT_GROUPS.reduce((result, buttonGroup) => {
    const existing = result.find((group) => group.id === buttonGroup.id);
    if (!existing) return [...result, JSON.parse(JSON.stringify(buttonGroup))];
    const requiredIds = new Set(buttonGroup.options.map((option) => option.id));
    const options = buttonGroup.options.map((option) => {
      const saved = existing.options.find((item) => item.id === option.id);
      const next = saved ? { ...saved, name: option.name } : JSON.parse(JSON.stringify(option));
      const updates = { ...(next.updates || {}) };
      // Legacy coat geometry is removed; button geometry is migrated into the selected lapel/count layout below.
      delete updates["coat-front"];
      return { ...next, updates };
    });
    return result.map((group) => group.id === buttonGroup.id
      ? {
          ...group,
          name: buttonGroup.name,
          dependsOn: buttonGroup.dependsOn,
          defaultOptionId: buttonGroup.defaultOptionId,
          options: [
            ...options,
            ...existing.options.filter((option) => !requiredIds.has(option.id)).map((option) => {
              const updates = { ...(option.updates || {}) };
              delete updates["coat-front"];
              return { ...option, updates };
            }),
          ],
        }
      : group);
  }, groupsWithBackStyle);
  const buttonNodeIds = new Set(nodes.filter((node) => node.svgButton).map((node) => node.id));
  const buttonCountGroups = {
    "lapel-notch": groupsWithCounts.find((group) => group.id === "single-button-count"),
    "lapel-shawl": groupsWithCounts.find((group) => group.id === "double-button-count"),
  };
  const groupsWithLapelButtonLayouts = groupsWithCounts.map((group) => {
    if (!["lapel-notch", "lapel-shawl"].includes(group.id)) return group;
    const countGroup = buttonCountGroups[group.id];
    return {
      ...group,
      options: group.options.map((option) => {
        const buttonLayouts = { ...(option.buttonLayouts || {}) };
        for (const countOption of countGroup?.options || []) {
          const layout = { ...(buttonLayouts[countOption.id] || {}) };
          for (const nodeId of buttonNodeIds) {
            const lapelUpdate = option.updates?.[nodeId];
            const countUpdate = countOption.updates?.[nodeId];
            const existingLayout = layout[nodeId];
            if (existingLayout) continue;
            if (!lapelUpdate && !countUpdate) continue;
            layout[nodeId] = {
              ...(lapelUpdate || {}),
              ...(countUpdate || {}),
              type: "position",
              geometry: { ...(lapelUpdate?.geometry || {}), ...(countUpdate?.geometry || {}) },
            };
          }
          if (Object.keys(layout).length) buttonLayouts[countOption.id] = layout;
        }
        return { ...option, buttonLayouts };
      }),
    };
  }).map((group) => {
    if (!["single-button-count", "double-button-count"].includes(group.id)) return group;
    return {
      ...group,
      options: group.options.map((option) => {
        const updates = { ...(option.updates || {}) };
        for (const nodeId of buttonNodeIds) delete updates[nodeId];
        return { ...option, updates };
      }),
    };
  });
  const existingPocketGroup = groupsWithLapelButtonLayouts.find((group) => group.id === SUIT_POCKET_STYLE_GROUP.id);
  const pocketOptionIds = new Set(SUIT_POCKET_STYLE_OPTIONS.map((option) => option.id));
  const pocketOptions = SUIT_POCKET_STYLE_OPTIONS.map((option) => {
    const saved = existingPocketGroup?.options.find((item) => item.id === option.id);
    return saved
      ? { ...option, ...saved, name: option.name, updates: { ...option.updates, ...saved.updates } }
      : JSON.parse(JSON.stringify(option));
  });
  const groupsWithPocketStyle = existingPocketGroup
    ? groupsWithLapelButtonLayouts.map((group) => group.id === existingPocketGroup.id
      ? {
          ...SUIT_POCKET_STYLE_GROUP,
          ...group,
          name: SUIT_POCKET_STYLE_GROUP.name,
          defaultOptionId: pocketOptionIds.has(group.defaultOptionId) ? group.defaultOptionId : SUIT_POCKET_STYLE_GROUP.defaultOptionId,
          options: [...pocketOptions, ...group.options.filter((option) => !pocketOptionIds.has(option.id))],
        }
      : group)
    : [...groupsWithLapelButtonLayouts, JSON.parse(JSON.stringify(SUIT_POCKET_STYLE_GROUP))];
  const sectionsWithButtons = sections.map((section) => section.id === "coat-customization"
    ? { ...section, groupIds: [...new Set([...(section.groupIds || []), "single-button-count", "double-button-count"])] }
    : section);
  const sectionsWithLayerFabrics = [
    { id: "inside-fabric", title: "Inside Fabric", kind: "node-fabric", nodeIds: ["coat-product-middle", "coat-product-bottom"], views: ["product"] },
    { id: "back-coat-customization", title: "Back Coat Style", groupIds: ["back-coat-style"], views: ["back"] },
  ].reduce((nextSections, section) => nextSections.some((item) => item.id === section.id)
    ? nextSections.map((item) => item.id === section.id ? { ...section, ...item, ...section } : item)
    : [...nextSections, section], sectionsWithButtons);
  const sectionsWithPockets = sectionsWithLayerFabrics.some((section) => section.id === SUIT_POCKET_SECTION.id)
    ? sectionsWithLayerFabrics.map((section) => section.id === SUIT_POCKET_SECTION.id ? { ...SUIT_POCKET_SECTION, ...section, ...SUIT_POCKET_SECTION } : section)
    : [...sectionsWithLayerFabrics, JSON.parse(JSON.stringify(SUIT_POCKET_SECTION))];
  return {
    ...template,
    nodes,
    sections: sectionsWithPockets.some((section) => section.id === SUIT_WAISTCOAT_SECTION.id)
      ? sectionsWithPockets
      : [...sectionsWithPockets, JSON.parse(JSON.stringify(SUIT_WAISTCOAT_SECTION))],
    groups: groupsWithPocketStyle,
  };
}
export const PRODUCT_VIEW_DEFAULTS = {
  scale: 1.25,   // size of the coat in the product view (1 = same size as front view)
  centerX: 500,  // where the coat centre lands on the 1000 x 1400 canvas
  centerY: 600,
};

const round = (v) => Math.round(v * 10) / 10;

 const toProductId = (id) =>
  id === "coat-front" ? "coat-product" : id.includes("-front-") ? id.replace("-front-", "-product-") : null;

 function alignProductViewToFront(template, options = {}) {
  const { scale: s, centerX, centerY } = { ...PRODUCT_VIEW_DEFAULTS, ...options };
  const t = JSON.parse(JSON.stringify(template)); // never mutate the original
  const byId = new Map(t.nodes.map((n) => [n.id, n]));
  const frontCoat = byId.get("coat-front");
  const productCoat = byId.get("coat-product");
  if (!frontCoat || !productCoat) return t; // nothing to align

  const rx = frontCoat.x + frontCoat.width / 2;
  const ry = frontCoat.y + frontCoat.height / 2;
  const X = (x) => round(centerX + (x - rx) * s);
  const Y = (y) => round(centerY + (y - ry) * s);
  const oldBox = { x: productCoat.x, y: productCoat.y, w: productCoat.width, h: productCoat.height };

  // 1) base nodes: product twin copies the front node, transformed
  for (const f of t.nodes) {
    const pid = toProductId(f.id);
    const p = pid && byId.get(pid);
    if (!p) continue;
    p.x = X(f.x); p.y = Y(f.y);
    p.width = round(f.width * s); p.height = round(f.height * s);
    p.rotation = f.rotation || 0;
    p.visible = f.visible;
    p.image = f.image;
  }

  // 2) lining layers: keep their position inside the coat box (fractions), follow the new coat box
  for (const n of t.nodes) {
    if (n.view !== "product" || !n.id.startsWith("coat-product-")) continue;
    const u = (n.x - oldBox.x) / oldBox.w, v = (n.y - oldBox.y) / oldBox.h;
    n.x = round(productCoat.x + u * productCoat.width);
    n.y = round(productCoat.y + v * productCoat.height);
    n.width = round((n.width / oldBox.w) * productCoat.width);
    n.height = round((n.height / oldBox.h) * productCoat.height);
  }

  // 3) every option update / buttonLayout / pocketLayout: product twin = transformed front entry
  const tx = (u) => {
    const o = { ...u };
    if (u.geometry) {
      const G = u.geometry, g = {};
      if ("x" in G) g.x = X(G.x);
      if ("y" in G) g.y = Y(G.y);
      if ("width" in G) g.width = round(G.width * s);
      if ("height" in G) g.height = round(G.height * s);
      if ("rotation" in G) g.rotation = G.rotation;
      o.geometry = g;
    }
    return o;
  };
  const mirror = (map) => {
    for (const [id, u] of Object.entries(map || {})) {
      const pid = toProductId(id);
      if (pid && byId.has(pid)) map[pid] = tx(u);
    }
  };
  for (const g of t.groups || []) {
    for (const o of g.options || []) {
      mirror(o.updates);
      Object.values(o.buttonLayouts || {}).forEach(mirror);
      Object.values(o.pocketLayouts || {}).forEach(mirror);
    }
  }
  return t;
}


export function suitTemplate(productId) {
  return {
  productId,
  "canvas": {
    "width": 1000,
    "height": 1400
  },
  "baseImage": "",
  "defaultFabricId": "navy-twill",
  "fabrics": [
    {
      "id": "white-poplin",
      "name": "White Poplin",
      "color": "#ffffff",
      "priceDelta": 0,
      "tile": null
    },
    {
      "id": "pink-oxford",
      "name": "Pink Oxford",
      "color": "#f2c4cf",
      "texture": "seed:tex-oxford",
      "tile": 0.7,
      "priceDelta": 200
    },
    {
      "id": "sky-twill",
      "name": "Sky Blue Twill",
      "color": "#b9d3ec",
      "texture": "seed:tex-twill",
      "tile": 0.8,
      "priceDelta": 150
    },
    {
      "id": "mint-linen",
      "name": "Mint Linen",
      "color": "#cfe6d8",
      "texture": "seed:tex-linen",
      "tile": 0.9,
      "priceDelta": 300
    },
    {
      "id": "navy-twill",
      "name": "Navy Twill",
      "color": "#3b4a6b",
      "texture": "seed:tex-twill",
      "tile": 0.8,
      "priceDelta": 250
    }
  ],
  "sections": [
    {
      "id": "fabric",
      "title": "Suit Fabric",
      "kind": "fabric",
      "views": [
        "product",
        "front"
      ]
    },
    {
      "id": "inside-fabric",
      "title": "Inside Fabric",
      "kind": "node-fabric",
      "nodeIds": [
        "coat-product-middle",
        "coat-product-bottom"
      ],
      "views": [
        "product"
      ]
    },
    {
      "id": "coat-customization",
      "title": "Coat Customization",
      "groupIds": [
        "coat-style",
        "lapel-shawl",
        "lapel-notch",
        "single-button-count",
        "double-button-count"
      ],
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "back-coat-customization",
      "title": "Back Coat Style",
      "groupIds": [
        "back-coat-style"
      ],
      "views": [
        "back"
      ]
    },
    {
      "id": "paint-customization",
      "title": "Paint Design",
      "groupIds": [
        "paint-style"
      ],
      "views": [
        "paint"
      ]
    },
    {
      "id": "waistcoat-customization",
      "title": "Waistcoat Style",
      "groupIds": [
        "waistcoat-style"
      ],
      "views": [
        "waistcoat"
      ]
    },
    {
      "id": "pocket-customization",
      "title": "Pockets",
      "groupIds": [
        "coat-pocket-style"
      ],
      "views": [
        "front",
        "product"
      ]
    }
  ],
  "nodes": [
    {
      "id": "model-base",
      "name": "Male Model",
      "image": "/customizer/model-base.png",
      "x": 23,
      "y": 8,
      "width": 963,
      "height": 1384,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": true,
      "fabric": null,
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "shirt-base",
      "name": "Inner Shirt",
      "image": "/customizer/shirt-base.png",
      "x": 18,
      "y": 68,
      "width": 975,
      "height": 1323,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": true,
      "fabric": null,
      "view": "front",
      "useVariants": false,
      "imageVariants": [],
      "variantTitle": ""
    },
    {
      "id": "coat-front",
      "name": "Suit Coat",
      "image": "/customizer/coat-shawl.png",
      "x": 266,
      "y": 199,
      "width": 476,
      "height": 588,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": true,
      "fabric": "main",
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-single-1",
      "name": "Single Breasted Button 1",
      "image": "/customizer/suit-button.svg",
      "x": 492,
      "y": 496,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "single",
      "buttonSlot": 1,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-single-2",
      "name": "Single Breasted Button 2",
      "image": "/customizer/suit-button.svg",
      "x": 492,
      "y": 560,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "single",
      "buttonSlot": 2,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-1",
      "name": "Double Breasted Button 1",
      "image": "/customizer/suit-button.svg",
      "x": 460,
      "y": 558,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 1,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-2",
      "name": "Double Breasted Button 2",
      "image": "/customizer/suit-button.svg",
      "x": 530,
      "y": 559,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 2,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-3",
      "name": "Double Breasted Button 3",
      "image": "/customizer/suit-button.svg",
      "x": 449,
      "y": 583,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 3,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-4",
      "name": "Double Breasted Button 4",
      "image": "/customizer/suit-button.svg",
      "x": 526,
      "y": 583,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 4,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-5",
      "name": "Double Breasted Button 5",
      "image": "/customizer/suit-button.svg",
      "x": 449,
      "y": 491,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 4,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 5,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-6",
      "name": "Double Breasted Button 6",
      "image": "/customizer/suit-button.svg",
      "x": 526,
      "y": 491,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 4,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 6,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "model-back",
      "name": "Male Model Back",
      "image": "/customizer/model-back.png",
      "x": 23,
      "y": 8,
      "width": 955,
      "height": 1386,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": true,
      "fabric": null,
      "view": "back",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "coat-back",
      "name": "Suit Coat Back",
      "image": "/customizer/suit-coat-back.png",
      "x": 267,
      "y": 200,
      "width": 480,
      "height": 573,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": true,
      "fabric": "main",
      "view": "back",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "coat-back-2",
      "name": "Suit Coat Back 2",
      "image": "/customizer/suit-coat-back2.png",
      "x": 260,
      "y": 188,
      "width": 487,
      "height": 569,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": true,
      "fabric": "main",
      "view": "back",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "coat-product",
      "name": "Suit Coat Flat",
      "image": "/customizer/coat-shawl.png",
      "x": 202.5,
      "y": 232.5,
      "width": 595,
      "height": 735,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": true,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "coat-product-middle",
      "name": "Middle Coat Layer",
      "image": "/customizer/coat-middle.png",
      "x": 356.2,
      "y": 309.3,
      "width": 278.7,
      "height": 387.9,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "coat-product-bottom",
      "name": "Bottom Coat Layer",
      "image": "/customizer/coat-bottom.png",
      "x": 386,
      "y": 685.3,
      "width": 219.2,
      "height": 256.4,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-single-1",
      "name": "Single Breasted Button 1 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 485,
      "y": 603.8,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "single",
      "buttonSlot": 1,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-single-2",
      "name": "Single Breasted Button 2 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 485,
      "y": 683.8,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "single",
      "buttonSlot": 2,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-1",
      "name": "Double Breasted Button 1 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 445,
      "y": 681.3,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 1,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-2",
      "name": "Double Breasted Button 2 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 532.5,
      "y": 682.5,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 2,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-3",
      "name": "Double Breasted Button 3 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 431.3,
      "y": 712.5,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 3,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-4",
      "name": "Double Breasted Button 4 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 527.5,
      "y": 712.5,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 4,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-5",
      "name": "Double Breasted Button 5 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 431.3,
      "y": 597.5,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 5,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-6",
      "name": "Double Breasted Button 6 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 527.5,
      "y": 597.5,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 6,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "paint-model-front",
      "name": "Front Paint Image",
      "image": "/customizer/pant-front1.png",
      "x": 308,
      "y": 591,
      "width": 384,
      "height": 697,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": false,
      "fabric": "main",
      "view": "paint",
      "paintSide": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "paint-model-back",
      "name": "Back Paint Image",
      "image": "/customizer/pant-back1.png",
      "x": 277,
      "y": 593,
      "width": 470,
      "height": 757,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": true,
      "fabric": "main",
      "view": "paint",
      "paintSide": "back",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "paint-base-front",
      "name": "Paint Front Model Base",
      "image": "/customizer/model-base.png",
      "x": 23,
      "y": 8,
      "width": 955,
      "height": 1374,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": null,
      "view": "paint",
      "paintSide": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "paint-base-back",
      "name": "Paint Back Model Base",
      "image": "/customizer/model-back.png",
      "x": 23,
      "y": 8,
      "width": 961,
      "height": 1392,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": true,
      "fabric": null,
      "view": "paint",
      "paintSide": "back",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "waistcoat-model-base",
      "name": "Waistcoat Model",
      "image": "/customizer/model-base.png",
      "x": 23,
      "y": 8,
      "width": 934,
      "height": 1384,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": null,
      "view": "waistcoat",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "waistcoat-shirt-base",
      "name": "Waistcoat Shirt Base",
      "image": "/customizer/shirt-base.png",
      "x": 9,
      "y": 60,
      "width": 964,
      "height": 1349,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": true,
      "fabric": null,
      "view": "waistcoat",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "waistcoat-single",
      "name": "Single Breasted Waistcoat",
      "image": "/customizer/waist-coat-single-bursted.png",
      "x": 335,
      "y": 225,
      "width": 298,
      "height": 542,
      "crop": {
        "type": "rect",
        "x": 35.1,
        "y": 12.6,
        "w": 28.2,
        "h": 34.3,
        "feather": 0
      },
      "rotation": 0,
      "visible": false,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "waistcoat",
      "useVariants": false,
      "imageVariants": [],
      "useFabricTexture": false
    },
    {
      "id": "waistcoat-double",
      "name": "Double Breasted Waistcoat",
      "image": "/customizer/waist-coat-doouble-brusted.png",
      "x": 332,
      "y": 233,
      "width": 305,
      "height": 529,
      "crop": {
        "type": "rect",
        "x": 35.1,
        "y": 13.1,
        "w": 28.9,
        "h": 34.4,
        "feather": 0
      },
      "rotation": 0,
      "visible": false,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "waistcoat",
      "useVariants": false,
      "imageVariants": [],
      "useFabricTexture": false
    },
    {
      "id": "pocket-front-left-1",
      "name": "Left Pocket 1 - Front View",
      "image": "/customizer/with-flap-left.png",
      "x": 606,
      "y": 547,
      "width": 88,
      "height": 46,
      "rotation": 0,
      "visible": false,
      "zIndex": 5,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-front-left-2",
      "name": "Left Pocket 2 - Front View",
      "image": "/customizer/with-flap-left.png",
      "x": 606,
      "y": 493,
      "width": 88,
      "height": 46,
      "rotation": 0,
      "visible": false,
      "zIndex": 5,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-front-right-1",
      "name": "Right Pocket - Front View",
      "image": "/customizer/with-flap-right.png",
      "x": 326,
      "y": 547,
      "width": 88,
      "height": 46,
      "rotation": 0,
      "visible": false,
      "zIndex": 5,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-product-left-1",
      "name": "Left Pocket 1 - Product View",
      "image": "/customizer/with-flap-left.png",
      "x": 627.5,
      "y": 667.5,
      "width": 110,
      "height": 57.5,
      "rotation": 0,
      "visible": false,
      "zIndex": 4,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-product-left-2",
      "name": "Left Pocket 2 - Product View",
      "image": "/customizer/with-flap-left.png",
      "x": 627.5,
      "y": 600,
      "width": 110,
      "height": 57.5,
      "rotation": 0,
      "visible": false,
      "zIndex": 4,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-product-right-1",
      "name": "Right Pocket - Product View",
      "image": "/customizer/with-flap-right.png",
      "x": 277.5,
      "y": 667.5,
      "width": 110,
      "height": 57.5,
      "rotation": 0,
      "visible": false,
      "zIndex": 4,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    }
  ],
  "groups": [
    {
      "id": "coat-style",
      "name": "Coat Style",
      "defaultOptionId": "shawl",
      "options": [
        {
          "id": "shawl",
          "groupId": "coat-style",
          "name": "Shawl Style",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/coat-shawl.png",
              "geometry": {
                "x": 262,
                "width": 478,
                "height": 599
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/coat-shawl.png",
              "geometry": {
                "x": 197.5,
                "width": 597.5,
                "height": 748.8
              }
            }
          }
        },
        {
          "id": "notch",
          "groupId": "coat-style",
          "name": "Notch Style",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/coat-notch.png",
              "geometry": {
                "x": 263,
                "y": 221,
                "width": 473,
                "height": 567
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/coat-notch.png",
              "geometry": {
                "x": 198.8,
                "y": 260,
                "width": 591.3,
                "height": 708.8
              }
            },
            "button-front-single-1": {
              "type": "position",
              "geometry": {
                "x": 495,
                "y": 512,
                "width": 18,
                "height": 23
              }
            },
            "button-product-single-1": {
              "type": "position",
              "geometry": {
                "x": 488.8,
                "y": 623.8,
                "width": 22.5,
                "height": 28.8
              }
            }
          }
        },
        {
          "id": "mandarin",
          "groupId": "coat-style",
          "name": "Mandarin Style",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/coat-mandarin.png",
              "geometry": {
                "x": 273,
                "y": 212,
                "width": 467,
                "height": 545
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/coat-mandarin.png",
              "geometry": {
                "x": 211.3,
                "y": 248.8,
                "width": 583.8,
                "height": 681.3
              }
            }
          }
        }
      ]
    },
    {
      "id": "lapel-shawl",
      "name": "Shawl Lapels",
      "defaultOptionId": "shawl-1",
      "dependsOn": "shawl",
      "options": [
        {
          "id": "shawl-1",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 1",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-1.png",
              "geometry": {
                "x": 196.3,
                "y": 237.5
              }
            },
            "button-front-double-2": {
              "type": "position",
              "geometry": {
                "width": 18,
                "height": 23
              }
            },
            "button-front-double-1": {
              "type": "position",
              "geometry": {
                "x": 439,
                "y": 547,
                "width": 18,
                "height": 23
              }
            },
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "x": 337,
                "y": 599
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-1.png",
              "geometry": {
                "x": 261,
                "y": 203
              }
            },
            "button-product-double-2": {
              "type": "position",
              "geometry": {
                "width": 22.5,
                "height": 28.8
              }
            },
            "button-product-double-1": {
              "type": "position",
              "geometry": {
                "x": 418.8,
                "y": 667.5,
                "width": 22.5,
                "height": 28.8
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "x": 291.3,
                "y": 732.5
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 456,
                  "y": 563
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 561
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 440,
                  "y": 687.5
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 685
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 456,
                  "y": 561
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 560
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 456,
                  "y": 622,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 621,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 440,
                  "y": 685
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 683.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 440,
                  "y": 761.3,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 760,
                  "height": 28.8
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 455,
                  "y": 563,
                  "width": 18,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 529,
                  "y": 558,
                  "width": 18,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 457,
                  "y": 620,
                  "width": 18,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 530,
                  "y": 620,
                  "width": 18,
                  "height": 23
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 433,
                  "y": 462,
                  "height": 23
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 542,
                  "y": 461,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 438.8,
                  "y": 687.5,
                  "width": 22.5,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531.3,
                  "y": 681.3,
                  "width": 22.5,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 441.3,
                  "y": 758.8,
                  "width": 22.5,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 532.5,
                  "y": 758.8,
                  "width": 22.5,
                  "height": 28.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 411.3,
                  "y": 561.3,
                  "height": 28.8
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 547.5,
                  "y": 560,
                  "height": 28.8
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "shawl-2",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 2",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-2.png",
              "geometry": {
                "x": 263,
                "y": 207
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-2.png",
              "geometry": {
                "x": 198.8,
                "y": 242.5
              }
            },
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "y": 599
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "y": 732.5
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 565,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 536,
                  "y": 567,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 690,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 540,
                  "y": 692.5,
                  "height": 28.8
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 460,
                  "y": 567,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 566,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 460,
                  "y": 622,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 537,
                  "y": 621,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 445,
                  "y": 692.5,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 538.8,
                  "y": 691.3,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 445,
                  "y": 761.3,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 541.3,
                  "y": 760,
                  "height": 28.8
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 460,
                  "y": 566,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 536,
                  "y": 566,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 460,
                  "y": 631,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 539,
                  "y": 629,
                  "height": 23
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 436,
                  "y": 455,
                  "height": 23
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 553,
                  "y": 453,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 445,
                  "y": 691.3,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 540,
                  "y": 691.3,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 445,
                  "y": 772.5,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 543.8,
                  "y": 770,
                  "height": 28.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 415,
                  "y": 552.5,
                  "height": 28.8
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 561.3,
                  "y": 550,
                  "height": 28.8
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "shawl-3",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 3",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-3.png",
              "geometry": {
                "x": 198.8,
                "y": 246.3,
                "width": 600,
                "height": 716.3
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-3.png",
              "geometry": {
                "x": 263,
                "y": 210,
                "width": 480,
                "height": 573
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 571
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 579
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 451.3,
                  "y": 697.5
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 707.5
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 466,
                  "y": 570
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 579
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 622
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 625
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 452.5,
                  "y": 696.3
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 707.5
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 451.3,
                  "y": 761.3
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 765
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 466,
                  "y": 570
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 580
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 629
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 627,
                  "height": 24
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 423,
                  "y": 474
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 555,
                  "y": 470
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 452.5,
                  "y": 696.3
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 708.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 451.3,
                  "y": 770
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 767.5,
                  "height": 30
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 398.8,
                  "y": 576.3
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 563.8,
                  "y": 571.3
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "shawl-4",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 4",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-4.png",
              "geometry": {
                "x": 263,
                "y": 214,
                "width": 482,
                "height": 563
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-4.png",
              "geometry": {
                "x": 198.8,
                "y": 251.3,
                "width": 602.5,
                "height": 703.8
              }
            },
            "model-base": {
              "type": "position",
              "geometry": {
                "x": 24,
                "y": 12
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 467,
                  "y": 573
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 573
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 453.8,
                  "y": 700
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 700
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 466,
                  "y": 573
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 572
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 466,
                  "y": 622
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 621
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 452.5,
                  "y": 700
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 698.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 452.5,
                  "y": 761.3
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 760
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 466,
                  "y": 573
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 530,
                  "y": 572
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 467,
                  "y": 629
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 626
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 435,
                  "y": 482
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 550,
                  "y": 473
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 452.5,
                  "y": 700
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532.5,
                  "y": 698.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 453.8,
                  "y": 770
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 766.3
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 413.8,
                  "y": 586.3
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 557.5,
                  "y": 575
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "shawl-5",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 5",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-5.png",
              "geometry": {
                "x": 263,
                "y": 207,
                "width": 478,
                "height": 583
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-5.png",
              "geometry": {
                "x": 198.8,
                "y": 242.5,
                "width": 597.5,
                "height": 728.8
              }
            },
            "pocket-front-left-1": {
              "type": "position",
              "geometry": {
                "x": 369
              }
            },
            "pocket-product-left-1": {
              "type": "position",
              "geometry": {
                "x": 331.3
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 464,
                  "y": 569
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 529,
                  "y": 566
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 450,
                  "y": 695
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531.3,
                  "y": 691.3
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 568
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 528,
                  "y": 565
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 464,
                  "y": 628
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 626
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 451.3,
                  "y": 693.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 530,
                  "y": 690
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 450,
                  "y": 768.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 766.3
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 464,
                  "y": 569
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 529,
                  "y": 565
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 624
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 530,
                  "y": 620
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 440,
                  "y": 462
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 544,
                  "y": 461
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 450,
                  "y": 695
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531.3,
                  "y": 690
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 451.3,
                  "y": 763.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 532.5,
                  "y": 758.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 420,
                  "y": 561.3
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 550,
                  "y": 560
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "shawl-6",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 6",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-6.png",
              "geometry": {
                "y": 232.5,
                "width": 598.8,
                "height": 720
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-6.png",
              "geometry": {
                "y": 199,
                "width": 479,
                "height": 576
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 559
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 559
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 682.5
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 682.5
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 559
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 559
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 621
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 619
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 682.5
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 682.5
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 760
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 538.8,
                  "y": 757.5
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 560
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 559
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 461,
                  "y": 618
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 534,
                  "y": 616
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 438,
                  "y": 479,
                  "height": 23
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 544,
                  "y": 475,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 683.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 682.5
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 446.3,
                  "y": 756.3
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 537.5,
                  "y": 753.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 417.5,
                  "y": 582.5,
                  "height": 28.8
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 550,
                  "y": 577.5,
                  "height": 28.8
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "shawl-7",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 7",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-7.png",
              "geometry": {
                "x": 205,
                "y": 236.3,
                "width": 586.3,
                "height": 707.5
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-7.png",
              "geometry": {
                "x": 268,
                "y": 202,
                "width": 469,
                "height": 566
              }
            },
            "coat-product-bottom": {
              "type": "position",
              "geometry": {
                "y": 678.3
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "y": 556,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 524,
                  "y": 555,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "y": 678.8,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 525,
                  "y": 677.5,
                  "height": 28.8
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 556
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 524,
                  "y": 554
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 461,
                  "y": 610
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 527,
                  "y": 609
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 678.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 525,
                  "y": 676.3
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 446.3,
                  "y": 746.3
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 528.8,
                  "y": 745
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 458,
                  "y": 557
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 524,
                  "y": 555
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 614
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 526,
                  "y": 611
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 436,
                  "y": 457
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 539,
                  "y": 455
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 442.5,
                  "y": 680
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 525,
                  "y": 677.5
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 751.3
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 527.5,
                  "y": 747.5
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 415,
                  "y": 555
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 543.8,
                  "y": 552.5
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        }
      ]
    },
    {
      "id": "lapel-notch",
      "name": "Notch Lapels",
      "defaultOptionId": "notch-1",
      "dependsOn": "notch",
      "options": [
        {
          "id": "notch-1",
          "groupId": "lapel-notch",
          "name": "Notch Lapel 1",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/notch-1.png",
              "geometry": {
                "x": 264,
                "y": 210
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/notch-1.png",
              "geometry": {
                "x": 200,
                "y": 246.3
              }
            }
          },
          "buttonLayouts": {}
        },
        {
          "id": "notch-2",
          "groupId": "lapel-notch",
          "name": "Notch Lapel 2",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/notch-2.png",
              "geometry": {
                "x": 268,
                "y": 212,
                "width": 470,
                "height": 588
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/notch-2.png",
              "geometry": {
                "x": 205,
                "y": 248.8,
                "width": 587.5,
                "height": 735
              }
            }
          },
          "buttonLayouts": {}
        },
        {
          "id": "notch-3",
          "groupId": "lapel-notch",
          "name": "Notch Lapel 3",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/notch-3.png",
              "geometry": {
                "x": 264,
                "width": 477,
                "height": 577
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/notch-3.png",
              "geometry": {
                "x": 200,
                "width": 596.3,
                "height": 721.3
              }
            }
          },
          "buttonLayouts": {}
        },
        {
          "id": "notch-4",
          "groupId": "lapel-notch",
          "name": "Notch Lapel 4",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/notch-4.png",
              "geometry": {
                "x": 268,
                "y": 214,
                "width": 473,
                "height": 563
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/notch-4.png",
              "geometry": {
                "x": 205,
                "y": 251.3,
                "width": 591.3,
                "height": 703.8
              }
            }
          },
          "buttonLayouts": {}
        },
        {
          "id": "notch-5",
          "groupId": "lapel-notch",
          "name": "Notch Lapel 5",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/notch-5.png",
              "geometry": {
                "x": 268,
                "y": 206,
                "width": 472,
                "height": 568
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/notch-5.png",
              "geometry": {
                "x": 205,
                "y": 241.3,
                "width": 590,
                "height": 710
              }
            }
          },
          "buttonLayouts": {}
        }
      ]
    },
    {
      "id": "paint-style",
      "name": "Paint Options",
      "defaultOptionId": "paint-style-1",
      "options": [
        {
          "id": "paint-style-1",
          "groupId": "paint-style",
          "name": "Paint Style 1",
          "priceDelta": 0,
          "updates": {
            "paint-model-front": {
              "type": "image",
              "image": "/customizer/pant-front1.png"
            },
            "paint-model-back": {
              "type": "image",
              "image": "/customizer/pant-back1.png"
            }
          }
        },
        {
          "id": "paint-style-2",
          "groupId": "paint-style",
          "name": "Paint Style 2",
          "priceDelta": 0,
          "updates": {
            "paint-model-front": {
              "type": "both",
              "image": "/customizer/pant-front2.png",
              "geometry": {
                "x": 315,
                "y": 584
              }
            },
            "paint-model-back": {
              "type": "both",
              "image": "/customizer/pant-back2.png",
              "geometry": {
                "x": 32,
                "y": 67,
                "width": 959,
                "height": 1337
              }
            }
          }
        },
        {
          "id": "paint-style-3",
          "groupId": "paint-style",
          "name": "Paint Style 3",
          "priceDelta": 0,
          "updates": {
            "paint-model-front": {
              "type": "both",
              "image": "/customizer/pant-front3.png",
              "geometry": {
                "x": 317,
                "width": 371
              }
            },
            "paint-model-back": {
              "type": "both",
              "image": "/customizer/pant-back3.png",
              "geometry": {
                "x": 304,
                "y": 589,
                "width": 398,
                "height": 769
              }
            }
          }
        },
        {
          "id": "paint-style-4",
          "groupId": "paint-style",
          "name": "Paint Style 4",
          "priceDelta": 0,
          "updates": {
            "paint-model-front": {
              "type": "both",
              "image": "/customizer/pant-front4.png",
              "geometry": {
                "x": 334,
                "width": 339
              }
            },
            "paint-model-back": {
              "type": "both",
              "image": "/customizer/pant-back4.png",
              "geometry": {
                "x": 312,
                "y": 589,
                "width": 376,
                "height": 761
              }
            }
          }
        }
      ]
    },
    {
      "id": "waistcoat-style",
      "name": "Waistcoat Style",
      "defaultOptionId": "no-waistcoat",
      "options": [
        {
          "id": "no-waistcoat",
          "groupId": "waistcoat-style",
          "name": "No Waistcoat",
          "priceDelta": 0,
          "updates": {
            "waistcoat-single": {
              "type": "position",
              "visible": false
            },
            "waistcoat-double": {
              "type": "position",
              "visible": false
            }
          }
        },
        {
          "id": "single-breasted",
          "groupId": "waistcoat-style",
          "name": "Single Breasted",
          "priceDelta": 0,
          "updates": {
            "waistcoat-single": {
              "type": "position",
              "visible": true
            },
            "waistcoat-double": {
              "type": "position",
              "visible": false
            }
          }
        },
        {
          "id": "double-breasted",
          "groupId": "waistcoat-style",
          "name": "Double Breasted",
          "priceDelta": 0,
          "updates": {
            "waistcoat-single": {
              "type": "position",
              "visible": false
            },
            "waistcoat-double": {
              "type": "position",
              "visible": true
            }
          }
        }
      ]
    },
    {
      "id": "single-button-count",
      "name": "Single Breasted Buttons",
      "defaultOptionId": "single-1-button",
      "dependsOn": "notch",
      "options": [
        {
          "id": "single-1-button",
          "groupId": "single-button-count",
          "name": "Single Breasted - 1 Button",
          "priceDelta": 0,
          "updates": {}
        },
        {
          "id": "single-2-buttons",
          "groupId": "single-button-count",
          "name": "Single Breasted - 2 Buttons",
          "priceDelta": 0,
          "updates": {}
        }
      ]
    },
    {
      "id": "double-button-count",
      "name": "Double Breasted Buttons",
      "defaultOptionId": "double-2-buttons",
      "dependsOn": "shawl",
      "options": [
        {
          "id": "double-2-buttons",
          "groupId": "double-button-count",
          "name": "Double Breasted - 2 Buttons",
          "priceDelta": 0,
          "updates": {},
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "double-4-buttons",
          "groupId": "double-button-count",
          "name": "Double Breasted - 4 Buttons",
          "priceDelta": 0,
          "updates": {
            "shirt-base": {
              "type": "position",
              "geometry": {
                "y": 74
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "double-6-buttons",
          "groupId": "double-button-count",
          "name": "Double Breasted - 6 Buttons",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "position",
              "geometry": {
                "x": 369,
                "y": 597
              }
            },
            "pocket-front-left-2": {
              "type": "position",
              "geometry": {
                "x": 382
              }
            },
            "pocket-product-left-1": {
              "type": "position",
              "geometry": {
                "x": 331.3,
                "y": 730
              }
            },
            "pocket-product-left-2": {
              "type": "position",
              "geometry": {
                "x": 347.5
              }
            }
          },
          "lockedNodeIds": [
            "coat-front",
            "shirt-base",
            "model-base"
          ]
        }
      ]
    },
    {
      "id": "back-coat-style",
      "name": "Back Coat Style",
      "defaultOptionId": "back-coat-1",
      "options": [
        {
          "id": "back-coat-1",
          "groupId": "back-coat-style",
          "name": "Back Coat 1",
          "priceDelta": 0,
          "updates": {
            "coat-back": {
              "type": "position",
              "visible": true
            },
            "coat-back-2": {
              "type": "position",
              "visible": false
            }
          }
        },
        {
          "id": "back-coat-2",
          "groupId": "back-coat-style",
          "name": "Back Coat 2",
          "priceDelta": 0,
          "updates": {
            "coat-back": {
              "type": "position",
              "visible": false
            },
            "coat-back-2": {
              "type": "position",
              "visible": true
            }
          }
        }
      ]
    },
    {
      "id": "coat-pocket-style",
      "name": "Pockets",
      "defaultOptionId": "pocket-with-flap",
      "options": [
        {
          "id": "pocket-with-flap",
          "groupId": "coat-pocket-style",
          "name": "With flap",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 547,
                "width": 88,
                "height": 46
              }
            },
            "pocket-front-left-2": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": false,
              "geometry": {
                "x": 606,
                "y": 493,
                "width": 88,
                "height": 46
              }
            },
            "pocket-front-right-1": {
              "type": "both",
              "image": "/customizer/with-flap-right.png",
              "visible": true,
              "geometry": {
                "x": 326,
                "y": 547,
                "width": 88,
                "height": 46
              }
            },
            "pocket-product-left-1": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 667.5,
                "width": 110,
                "height": 57.5
              }
            },
            "pocket-product-left-2": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": false,
              "geometry": {
                "x": 627.5,
                "y": 600,
                "width": 110,
                "height": 57.5
              }
            },
            "pocket-product-right-1": {
              "type": "both",
              "image": "/customizer/with-flap-right.png",
              "visible": true,
              "geometry": {
                "x": 277.5,
                "y": 667.5,
                "width": 110,
                "height": 57.5
              }
            }
          },
          "pocketLayouts": {
            "lapel-shawl:shawl-1": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:shawl-2": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:shawl-3": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 590,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:shawl-4": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:shawl-5": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 366,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 327.5,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:shawl-6": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:shawl-7": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 574,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 587.5,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "pocket-double-welted",
          "groupId": "coat-pocket-style",
          "name": "Double-welted",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 555,
                "width": 88,
                "height": 30
              }
            },
            "pocket-front-left-2": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": false,
              "geometry": {
                "x": 606,
                "y": 501,
                "width": 88,
                "height": 30
              }
            },
            "pocket-front-right-1": {
              "type": "both",
              "image": "/customizer/double-welted-right.png",
              "visible": true,
              "geometry": {
                "x": 326,
                "y": 555,
                "width": 88,
                "height": 30
              }
            },
            "pocket-product-left-1": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 677.5,
                "width": 110,
                "height": 37.5
              }
            },
            "pocket-product-left-2": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": false,
              "geometry": {
                "x": 627.5,
                "y": 610,
                "width": 110,
                "height": 37.5
              }
            },
            "pocket-product-right-1": {
              "type": "both",
              "image": "/customizer/double-welted-right.png",
              "visible": true,
              "geometry": {
                "x": 277.5,
                "y": 677.5,
                "width": 110,
                "height": 37.5
              }
            }
          },
          "pocketLayouts": {
            "lapel-shawl:shawl-1": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 585,
                  "y": 600,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 377,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 601.3,
                  "y": 733.8,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 341.3,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-2": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581,
                  "y": 600,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 596.3,
                  "y": 733.8,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-3": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 582,
                  "y": 600,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 597.5,
                  "y": 733.8,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-4": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 585,
                  "y": 600,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 376,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 601.3,
                  "y": 733.8,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 340,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-5": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 585,
                  "y": 600,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 601.3,
                  "y": 733.8,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-6": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 585,
                  "y": 600,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 375,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 601.3,
                  "y": 733.8,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 338.8,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-7": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 601,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 375,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 735,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 338.8,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            }
          },
          "lockedNodeIds": []
        },
        {
          "id": "pocket-patched",
          "groupId": "coat-pocket-style",
          "name": "Patched",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "both",
              "image": "/customizer/patched-left.png",
              "visible": true,
              "geometry": {
                "x": 618,
                "y": 532,
                "width": 64,
                "height": 76
              }
            },
            "pocket-front-left-2": {
              "type": "both",
              "image": "/customizer/patched-left.png",
              "visible": false,
              "geometry": {
                "x": 618,
                "y": 478,
                "width": 64,
                "height": 76
              }
            },
            "pocket-front-right-1": {
              "type": "both",
              "image": "/customizer/pathed-right.png",
              "visible": true,
              "geometry": {
                "x": 338,
                "y": 532,
                "width": 64,
                "height": 76
              }
            },
            "pocket-product-left-1": {
              "type": "both",
              "image": "/customizer/patched-left.png",
              "visible": true,
              "geometry": {
                "x": 642.5,
                "y": 648.8,
                "width": 80,
                "height": 95
              }
            },
            "pocket-product-left-2": {
              "type": "both",
              "image": "/customizer/patched-left.png",
              "visible": false,
              "geometry": {
                "x": 642.5,
                "y": 581.3,
                "width": 80,
                "height": 95
              }
            },
            "pocket-product-right-1": {
              "type": "both",
              "image": "/customizer/pathed-right.png",
              "visible": true,
              "geometry": {
                "x": 292.5,
                "y": 648.8,
                "width": 80,
                "height": 95
              }
            },
            "shirt-base": {
              "type": "position",
              "geometry": {
                "x": 19,
                "y": 67
              }
            }
          },
          "pocketLayouts": {
            "lapel-shawl:shawl-1": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 601,
                  "width": 59,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 608,
                  "width": 60,
                  "height": 78
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 735,
                  "width": 73.8,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 743.8,
                  "width": 75,
                  "height": 97.5
                }
              }
            },
            "lapel-shawl:shawl-2": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 601,
                  "width": 59,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 608,
                  "width": 60,
                  "height": 78
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 735,
                  "width": 73.8,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 743.8,
                  "width": 75,
                  "height": 97.5
                }
              }
            },
            "lapel-shawl:shawl-3": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 601,
                  "width": 59,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 608,
                  "width": 60,
                  "height": 78
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 735,
                  "width": 73.8,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 743.8,
                  "width": 75,
                  "height": 97.5
                }
              }
            },
            "lapel-shawl:shawl-4": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581,
                  "y": 601,
                  "width": 59,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 368,
                  "y": 608,
                  "width": 60,
                  "height": 78
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 596.3,
                  "y": 735,
                  "width": 73.8,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 330,
                  "y": 743.8,
                  "width": 75,
                  "height": 97.5
                }
              }
            },
            "lapel-shawl:shawl-5": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 582,
                  "y": 601,
                  "width": 59,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 363,
                  "y": 608,
                  "width": 60,
                  "height": 78
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 597.5,
                  "y": 735,
                  "width": 73.8,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 323.8,
                  "y": 743.8,
                  "width": 75,
                  "height": 97.5
                }
              }
            },
            "lapel-shawl:shawl-6": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 584,
                  "y": 601,
                  "width": 59,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 608,
                  "width": 60,
                  "height": 78
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 600,
                  "y": 735,
                  "width": 73.8,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 743.8,
                  "width": 75,
                  "height": 97.5
                }
              }
            },
            "lapel-shawl:shawl-7": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 577,
                  "y": 601,
                  "width": 59,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 368,
                  "y": 608,
                  "width": 60,
                  "height": 78
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 591.3,
                  "y": 735,
                  "width": 73.8,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 330,
                  "y": 743.8,
                  "width": 75,
                  "height": 97.5
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "pocket-with-flap-x3",
          "groupId": "coat-pocket-style",
          "name": "With flap x3",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 547,
                "width": 88,
                "height": 46
              }
            },
            "pocket-front-left-2": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 493,
                "width": 88,
                "height": 46
              }
            },
            "pocket-front-right-1": {
              "type": "both",
              "image": "/customizer/with-flap-right.png",
              "visible": true,
              "geometry": {
                "x": 326,
                "y": 547,
                "width": 88,
                "height": 46
              }
            },
            "pocket-product-left-1": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 667.5,
                "width": 110,
                "height": 57.5
              }
            },
            "pocket-product-left-2": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 600,
                "width": 110,
                "height": 57.5
              }
            },
            "pocket-product-right-1": {
              "type": "both",
              "image": "/customizer/with-flap-right.png",
              "visible": true,
              "geometry": {
                "x": 277.5,
                "y": 667.5,
                "width": 110,
                "height": 57.5
              }
            },
            "shirt-base": {
              "type": "position",
              "geometry": {
                "y": 66
              }
            }
          },
          "pocketLayouts": {
            "lapel-shawl:shawl-1": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 589,
                  "y": 599,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 379,
                  "y": 557,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 606.3,
                  "y": 732.5,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 343.8,
                  "y": 680,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-2": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 589,
                  "y": 599,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 379,
                  "y": 557,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 606.3,
                  "y": 732.5,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 343.8,
                  "y": 680,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-3": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 587,
                  "y": 599,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 368,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 379,
                  "y": 557,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 603.8,
                  "y": 732.5,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 330,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 343.8,
                  "y": 680,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-4": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 589,
                  "y": 599,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 381,
                  "y": 557,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 606.3,
                  "y": 732.5,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 346.3,
                  "y": 680,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-5": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 589,
                  "y": 599,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 366,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 379,
                  "y": 557,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 606.3,
                  "y": 732.5,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 327.5,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 343.8,
                  "y": 680,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-6": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 590,
                  "y": 599,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 380,
                  "y": 556,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 607.5,
                  "y": 732.5,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 345,
                  "y": 678.8,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-7": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 589,
                  "y": 599,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 379,
                  "y": 557,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 606.3,
                  "y": 732.5,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 343.8,
                  "y": 680,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "pocket-double-welted-x3",
          "groupId": "coat-pocket-style",
          "name": "Double-welted x3",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 555,
                "width": 88,
                "height": 30
              }
            },
            "pocket-front-left-2": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 501,
                "width": 88,
                "height": 30
              }
            },
            "pocket-front-right-1": {
              "type": "both",
              "image": "/customizer/double-welted-right.png",
              "visible": true,
              "geometry": {
                "x": 326,
                "y": 555,
                "width": 88,
                "height": 30
              }
            },
            "pocket-product-left-1": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 677.5,
                "width": 110,
                "height": 37.5
              }
            },
            "pocket-product-left-2": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 610,
                "width": 110,
                "height": 37.5
              }
            },
            "pocket-product-right-1": {
              "type": "both",
              "image": "/customizer/double-welted-right.png",
              "visible": true,
              "geometry": {
                "x": 277.5,
                "y": 677.5,
                "width": 110,
                "height": 37.5
              }
            }
          },
          "pocketLayouts": {
            "lapel-shawl:shawl-1": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 598,
                  "width": 56,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 375,
                  "y": 606,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 563,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 731.3,
                  "width": 70,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 338.8,
                  "y": 741.3,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 687.5,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-shawl:shawl-2": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 577,
                  "y": 598,
                  "width": 56,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 375,
                  "y": 606,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 563,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 591.3,
                  "y": 731.3,
                  "width": 70,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 338.8,
                  "y": 741.3,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 687.5,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-shawl:shawl-3": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 577,
                  "y": 597,
                  "width": 56,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 606,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 562,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 591.3,
                  "y": 730,
                  "width": 70,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 741.3,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 686.3,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-shawl:shawl-4": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 598,
                  "width": 56,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 375,
                  "y": 606,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 563,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 731.3,
                  "width": 70,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 338.8,
                  "y": 741.3,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 687.5,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-shawl:shawl-5": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 598,
                  "width": 56,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 606,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 382,
                  "y": 562,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 731.3,
                  "width": 70,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 741.3,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 347.5,
                  "y": 686.3,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-shawl:shawl-6": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 598,
                  "width": 56,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 606,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 382,
                  "y": 563,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 731.3,
                  "width": 70,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 741.3,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 347.5,
                  "y": 687.5,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-shawl:shawl-7": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 575,
                  "y": 598,
                  "width": 56,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 607,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 563,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 588.8,
                  "y": 731.3,
                  "width": 70,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 742.5,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 687.5,
                  "width": 66.3,
                  "height": 35
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        }
      ]
    }
  ],
  "rules": []
}
}

export const PRESETS = {
suit: { label: "Suit", build: (id) => alignProductViewToFront(suitTemplate(id)) },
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
