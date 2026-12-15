import { clone, StorageError } from "./storageCore.js";
import {
  buildSeed,
  ensureRealFrontShirtPocketBodyEditable,
  ensureShirtPantsOverlay,
  ensureSuitWaistcoatView,
  ensureTrouserPaintView,
} from "./seedData.js";
import { validateTemplate } from "../engine/configurationValidator.js";
import { assetExists, assetMeta } from "./assetStorage.js";

// Templates are source-controlled. Build once so every browser reads the same
// product list and published versions from seedData.js.
let seed;
let productsById;
let draftsById;
let versionsById;

function getSeedState() {
  if (!seed) {
    seed = buildSeed();
    productsById = new Map(seed.products.map((product) => [product.id, product]));
    draftsById = new Map(Object.entries(seed.drafts));
    versionsById = new Map(Object.values(seed.versions).map((version) => [version.id, version]));
  }
  return seed;
}

function prepareTemplate(productId, template) {
  if (!template) return null;
  let prepared = clone(template);
  if (productId === "custom-suit") prepared = ensureSuitWaistcoatView(prepared);
  else prepared = ensureRealFrontShirtPocketBodyEditable(ensureShirtPantsOverlay(ensureTrouserPaintView(prepared)));
  return prepared;
}

export const listProducts = () => clone(getSeedState().products);
export const listPublishedProducts = () => listProducts();
export const getProduct = (id) => {
  getSeedState();
  const product = productsById.get(id);
  return product ? clone(product) : null;
};
export const getDraft = (id) => {
  getSeedState();
  return prepareTemplate(id, draftsById.get(id));
};
export const getVersion = (versionId) => {
  getSeedState();
  const version = versionsById.get(versionId);
  return version ? { ...version, template: prepareTemplate(version.productId, version.template) } : null;
};
export const getPublished = (productId) => {
  getSeedState();
  const product = productsById.get(productId);
  return product?.publishedVersionId ? getVersion(product.publishedVersionId) : null;
};
export const listVersions = (productId) => {
  getSeedState();
  return clone(
    [...versionsById.values()]
      .filter((version) => version.productId === productId)
      .sort((a, b) => b.number - a.number),
  );
};
export const isDraftDirty = () => false;

export const validateDraft = (productId) => validateTemplate(getDraft(productId), { assetExists, assetMeta });

const readOnly = () => {
  throw new StorageError("Customizer templates come from seedData.js. Edit that file and rebuild the frontend to change them.");
};

// Keep these exports for old editor modules, but never persist template changes
// to browser storage.
export const createProduct = readOnly;
export const updateProduct = readOnly;
export const deleteProduct = readOnly;
export const duplicateProduct = readOnly;
export const saveDraft = readOnly;
export const publish = readOnly;
export const unpublish = readOnly;
export const resetDemoData = readOnly;
