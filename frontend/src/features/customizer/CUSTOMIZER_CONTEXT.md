# Levelline customizer: agent context

Last checked against the repository: **2026-12-15**. Treat source code as authoritative if this document and the code differ. Re-check the named files before changing behavior.

This file is a handoff guide for agents working on the customizer. It summarizes the frontend editor, customer flow, garment views, backend catalog and order integration, and important product decisions from the conversation.

## Working rules for this repository

- Do not run build, lint, or test commands. The user explicitly asked not to run them and has said they are out of quota. This includes the customizer engine test file.
- Make a focused change. The suit customizer has many interacting views, node layers, option patches, and saved order snapshots; a small change can affect admin previews, customer previews, and order tracking.
- Before editing seeded geometry or asset paths, inspect the actual template and its selected view/option. Do not “normalize” or replace geometry just to make it look consistent.
- Customizer templates now come directly from `storage/seedData.js`; do not add browser persistence for templates or editor changes.

## Architecture at a glance

There are two separate data systems:

1. **Customizer templates are source-controlled.** `storage/productStorage.js` builds products and published snapshots from `storage/seedData.js`. Customer pages ignore old browser-saved templates. Edit the seed file and rebuild to update templates for all visitors. The browser-based template editor and save/publish route are disabled.
2. **Custom garment categories, fabric catalog, and placed custom-fabric orders use the backend.** Customer order creation posts a full design snapshot to `/api/v1/order/fabric-order`; the server validates category/fabric membership and recalculates the price.

```mermaid
flowchart LR
  Seed[storage/seedData.js] --> Published[Built-in published templates]
  Published --> Customer[Customer customizer]
  Catalog[Backend custom categories and fabrics] --> Customer
  Customer -->|POST fabric-order + design snapshot| Order[Backend Order.items JSON]
  Order --> Track[Customer Track Order preview]
  Order --> AdminOrders[Admin order items modal]
```

The local customizer cart is a separate demo path. `CartPage.jsx` explicitly says checkout is not connected. The custom-fabric order flow does **not** add an item to that cart.

## Routes and important files

| Area | Route / files | Responsibility |
|---|---|---|
| Customer catalog | `/customize` — `customer/CustomizerShop.jsx` | Uses backend custom categories for the catalog and routes supported category cards to templates from `storage/seedData.js`. |
| Customer editor | `/customize/:productId` — `customer/ProductCustomizer.jsx`, `components/ConfiguratorView.jsx` | Loads published template, backend fabrics/prices, renders options, captures final preview, address and payment, posts the order. |
| Local demo cart | `/cart` — `customer/CartPage.jsx`, `storage/cartStorage.js` | Browser-local preview/cart only; not wired to checkout. |
| Admin template list | `/admin/customizer` — `admin/CustomizerProducts.jsx` | Read-only list of seeded templates with storefront previews and instructions to edit `storage/seedData.js` and rebuild. |
| Backend custom categories | `/admin/custom-product-categories` — `features/admin/customProducts/CustomProductCategoriesPage.jsx` | Reads categories and changes category base price. |
| Backend fabric catalog | `/admin/custom-fabrics` — `features/admin/customFabrics/CustomFabricsPage.jsx` | Creates, edits, deletes fabrics and associates them with one or more backend categories. |
| Customer orders | `/orders/track` — `features/trackOrder/TrackOrder.jsx`, `components/OrderCard.jsx` | Lists/tracks orders, shows saved custom design preview/details, supports cancel and pending Razorpay payment. |
| Admin orders | `features/admin/orders/OrdersPage.jsx` | Admin order list and items modal; custom items use the same saved-preview renderer. |

The `/admin/customizer` page is nested under `PrivateRoute allowedRoles={["admin"]}` and `AdminLayout`. Old `/admin/customizer/:productId` editor URLs redirect to the list.

## Seed templates

Key files:

- `storage/productStorage.js`: read-only product/draft/version access built from `buildSeed()`; mutation calls direct developers to the seed file.
- `storage/seedData.js`: local presets and the suit template/migrations.
- `storage/seedAssets.js`: built-in data-URL seed imagery.

`buildSeed()` creates the built-in product metadata, drafts, and published versions. Existing `levelline:products`, `drafts`, `versions`, or asset entries in a browser are ignored. The separate demo cart remains browser-local and is not part of template loading. Seed helpers prepare the built-in templates when read.

## Template and node model

Template shape is defined by use across `seedData.js`, `types.js`, the editor and engine:

- `productId`, `canvas: { width, height }`, `nodes[]`, `groups[]`, `sections[]`, `fabrics[]`, `defaultFabricId`, `rules[]` and optional embroidery config.
- A node has a stable `id`, image, `x/y/width/height`, `rotation`, `visible`, `zIndex`, `locked`, `view`, optional `paintSide`, `fabric`, crop/mask/tint fields and optional variants/button metadata.
- A group has stable `id`, `name`, `defaultOptionId`, optional `dependsOn`, and `options[]`.
- An option has `id`, `groupId`, `name`, `priceDelta`, `updates` keyed by node ID, and for suit accessories may have `buttonLayouts` or `pocketLayouts`.
- A section controls which accordions are shown in which views and which groups/node-fabric controls they contain.

Do not identify options only by display name. Use stable IDs and current `groupId`/`optionId` relationships. Keep layout data under the option and configuration it belongs to.

### Update types

`engine/patchMerger.js` supports these option update types:

- `none`: no change.
- `image`: replace the image only; preserve geometry, visibility and layer.
- `position`: change geometry and/or visibility/z-index/crop/flip without replacing image.
- `both`: apply image and positional/visibility changes.

The editor computes patches relative to a base node. `configurationResolver.js` applies groups in template order; when multiple options touch the same node property, later updates can override earlier ones and conflicts are reported. Preserve intended order/ownership rather than adding duplicate patches to arbitrary groups.

## Current customer views

`ConfiguratorView.jsx` builds views from the template:

- `product`, `front`, `back` are the normal views.
- `paint` appears when the local product has `hasFlatView` (the seeded suit does).
- `waistcoat` appears when the template has waistcoat nodes.
- The seeded custom suit has a final-review view after waistcoat. It lays out the front suit and, if selected, the waistcoat beside it. This final view is used for the order preview.

Nodes render only when their `view` matches. In Paint, nodes are additionally filtered by `paintSide`, so Front and Back display their own model base and corresponding paint overlay. Do not combine both sides into one paint scene.

### Suit view details in the seed

`storage/seedData.js` currently contains these important suit pieces/sections (inspect exact IDs and geometry before edits):

- **Front / Product coat:** coat, shirt base, main fabric, buttons, pockets and suit option groups. The product view has its own aligned coat/inside lining layers. `alignProductViewToFront()` maps front geometry into product geometry; preserve this relationship where a task depends on consistency.
- **Inner shirt:** `shirt-base` is a shared layer. The user explicitly wants it editable and adjustable within lapel options, not fixed globally or removed from an option editor. `ensureSuitWaistcoatView()` removes stale shirt patches from unrelated groups and removes the shirt lock for the lapel groups; verify this migration and the actual option UI before changing it.
- **Back:** coat-back style choices are a separate back-view group. Prior requirement: the two back coat images are mutually exclusive alternatives and back view should not offer its own fabric picker.
- **Paint:** `paint-base-front` and `paint-base-back` use `model-base.png` and `model-back.png`; `paint-model-front/back` are the option thumbnails; `pants-front`, `pants-back` and `pants-waistcoat` are actual overlays. The four paint styles each pair front/back image variants. Paint choice and front/back side must stay paired. Do not let front and back overlays appear simultaneously.
- **Waistcoat:** `waistcoat-style` has No Waistcoat, Single Breasted and Double Breasted. `waistcoat-single` and `waistcoat-double` are distinct overlay nodes on the base model and shirt base. They use the selected suit main fabric; the user does not want a separate waistcoat fabric choice. The final-review view shows the suit front and the selected waistcoat together when one is enabled.
- **Inside lining:** the product view has one `Inside Fabric` section associated with `coat-product-middle` and `coat-product-bottom`; both layers should use one shared inside-fabric choice. Do not split them into independent fabric pickers.
- **Buttons:** button assets are individually addressable SVG button nodes, not one group bitmap to drag as a block. The count groups currently include Single Breasted 1/2 and Double Breasted 2/4/6. Layouts are stored per lapel option and count option (`option.buttonLayouts[countOptionId]`) so each button can be positioned independently for that combination. The customer chooses button color with a palette or color input. The selected color is saved with the custom order snapshot.
- **Pockets:** pocket choices/layouts are controlled by `coat-pocket-style`; `pocketLayouts` are keyed by lapel group + lapel option, so notch and shawl variants need independent geometry. The requested five choices were With flap, Double-welted, Patched, With flap x3, and Double-welted x3. The left/right visual placement is from the wearer-facing garment: user-described left and right artwork should be checked against the front view, not guessed from screen coordinates. Each pocket image should remain independently adjustable, including each of the three placements in x3 variants.
- **Lapel-specific editing:** per-option patches should keep each lapel option independent. Admin should be able to adjust x/y/width/height, layer/visibility, and lock state for each option’s nodes; edits for one notch or shawl option must not silently overwrite another option’s geometry.

### Fabric rendering requirement

The uploaded backend fabric image is the actual texture source. Keep the swatch/image itself unchanged. The customer swatch uses `FabricSwatch` in `ConfiguratorView.jsx`; garment texture composition happens separately through `engine/fabricRender.js` and `components/NodeImage.jsx`.

For texture issues, inspect the original image URL, alpha/mask image, `textureSpace`, `tile`, mirror/blend settings, and composite output. Do not crop, recolor, blur, downsample, or rewrite the uploaded fabric source to “fix” its appearance. The garment overlay should preserve texture detail and fabric repeat while conforming to the garment mask. Suit, waistcoat, paint overlays, and any shared-fabric layers should receive the intended same selected suit fabric unless the user specifically asks for a different material.

`fabricRender.js` composites garment alpha/shading with the uploaded texture, caches image/shading/result work, and limits output dimensions. `OptionThumb.jsx` disables fabric rendering in option thumbnails to reduce work. Performance regressions may come from recomputing those composites or too much synchronous canvas processing; investigate before adding broad UI changes.

## Template changes

Edit the appropriate template or preset in `storage/seedData.js`, then build and deploy the frontend. `/admin/customizer` is intentionally read-only. The lower-level editor source files remain in the repository but are not routed in the app.

## Backend custom categories and fabric catalog

The backend entrypoint mounts `custom_product_route.js` at `/api/v1/custom-product`. Frontend `axiosInstance.js` uses `VITE_API_URL` or `http://localhost:3000/api`, attaches the auth bearer token, and retries safe GET-like requests only. Its timeout is 15 seconds.

| Method | URL | Access | Purpose |
|---|---|---|---|
| GET | `/api/v1/custom-product/category` | Public | All custom product categories. |
| PUT | `/api/v1/custom-product/category/:id` | Admin | Update category price only; body `{ "price": number }`. |
| GET | `/api/v1/custom-product/fabric?page=1&limit=100` | Public | Fabric list and pagination; records include category links. |
| GET | `/api/v1/custom-product/fabric/:id` | Public | One fabric. |
| POST | `/api/v1/custom-product/fabric` | Admin | Multipart fabric create; fields include `name`, `price`, JSON-array `category_id`, `is_available_for_coller`, and required `image`. |
| PUT | `/api/v1/custom-product/fabric/:id` | Admin | Multipart fabric update; image optional if retaining current image. |
| DELETE | `/api/v1/custom-product/fabric/:id` | Admin | Delete fabric. |

Relevant files: `backend/src/routes/custom_product_route.js`, controllers/services `custom_product_*` and `custom_fabric_*`, models `custom_product_category.js` and `custom_fabric.js`, seed `backend/seeders/20261126152243-custom-product-categories.js`.

Seeded backend categories (starting values; the admin can change price):

| Category name | Seed price |
|---|---:|
| Customized Waist Coat | ₹10,000 |
| Customized Suit | ₹20,000 |
| Customized Shirts | ₹5,000 |
| Customized Trousers | ₹8,000 |

The frontend maps only local IDs `custom-suit` → `Customized Suit` and `real-front-shirt` → `Customized Shirts` in `CATEGORY_BY_PRODUCT_ID`. The seeded backend Waist Coat and Trousers categories currently do not map to separate customer template IDs. Waistcoat is a style inside the custom suit flow.

`CustomFabric.category_id` is a JSON array of category IDs. The admin fabric page supports one or more categories and an image upload. The database field is spelled `is_available_for_coller`; preserve this exact API/model spelling unless deliberately migrating all layers.

## Customer order and pricing flow

1. `/customize/:productId` gets the local product and its published local version.
2. It loads categories and up to 100 backend fabrics via `api.get("v1/custom-product/...")`.
3. It resolves the backend category by the local product-to-name map and filters fabrics by `category_id`.
4. Backend fabric options replace local demo fabric choices for mapped products. The exact backend `fabric.image` is assigned as the texture; current code comments explicitly say not to sample, crop, recolor, or re-encode it.
5. For a custom suit, the user can proceed through Product → Front → Back → Paint (Front/Back) → Waistcoat → Final Review. The final review shows the front suit and selected waistcoat side by side.
6. If unauthenticated, CTA redirects to login. Placing an order requires an address, a selected backend fabric, a payment method (COD or Razorpay), and explicit design/address confirmation.
7. Customizer submits directly to `POST /api/v1/order/fabric-order`; it does not add to `CartPage`.

Frontend sends exactly one `items[0]` item with `custom_fabric: true`, product/category/fabric details, quantity, and a `customizer` snapshot. Snapshot fields include:

```json
{
  "product_id": "custom-suit",
  "version_id": "ver_custom-suit_1",
  "version_number": 1,
  "selections": { "group-id": "option-id" },
  "fabric_id": 123,
  "selected_fabrics": { "main": 123, "collar": null, "layers": {} },
  "selected_fabric_names": { "main": "Fabric name", "collar": null, "layers": {} },
  "selection_summary": [{ "group": "Lapel", "option": "Notch" }],
  "button_color": "#292929",
  "canvas": { "width": 1000, "height": 1400 },
  "view": "final",
  "paint_side": "front",
  "preview_nodes": [],
  "preview_textures": {}
}
```

The real snapshot has the full visible resolved nodes. Image/texture refs are resolved and converted for rendering; preview texture refs are tokenized into `preview_textures` so they can be restored by the order preview renderer.

Frontend display may include local option/fabric `priceDelta` and embroidery in `ConfiguratorView`. **The custom-fabric order submit currently calculates only backend category price + selected backend fabric price** (quantity 1). Backend recalculates this as `category.price + fabric.price`, checks that the fabric belongs to the chosen category, and ignores client-provided unit/total amounts. Do not assume local option deltas are charged in custom-fabric orders unless this logic is deliberately extended on both client and server.

COD success navigates to Track Order. Razorpay creates payment for the already-created internal order, verifies the result, and then navigates to Track Order. Failure after the order was created also navigates to Track Order so the user can see the pending order/payment.

### Backend order implementation

- Route: `backend/src/routes/order_route.js`, mounted under `/api/v1/order`.
- `POST /fabric-order` is authenticated.
- Service: `backend/src/services/order_service.js::createFabricOrder`.
- User address must belong to the authenticated user.
- Every item must have `custom_fabric === true`, valid category/fabric IDs, positive integer quantity, and a fabric linked to that category.
- The server builds canonical category/fabric names, image, prices, item subtotal and order total, stores the item including the `customizer` JSON snapshot on `Order.items`, and creates the payment record in the same transaction.
- Payment endpoints/mediators live in `features/checkout/mediators.js`; do not create a second order on Razorpay retry.

## Tracking and admin order previews

`components/CustomFabricOrderPreview.jsx` rehydrates `preview_textures` into node tint references and renders the stored `preview_nodes` against the stored canvas with `GarmentCanvas`. `CustomFabricOrderDetails` shows selected main/collar/layer fabrics, button color and option summary.

- Customer: `trackOrder/components/OrderCard.jsx` renders this preview for `item.custom_fabric` and shows custom design details. `TrackOrder.jsx` refreshes order state and supports completing pending Razorpay payment.
- Admin: the items modal in `features/admin/orders/OrdersPage.jsx` also renders the same preview and selected design details.

The order is therefore a **snapshot**, not a link that re-resolves the latest selected options. Keep `preview_nodes`, canvas, selected fabrics and summary compatible with this renderer when changing the order payload. Node image fields generally remain image URLs/refs; deleting or moving source assets can make old previews unavailable.

## Important implementation cautions and known gaps

- Customizer templates are read only from `storage/seedData.js`. The admin page does not edit or publish them; change the source file and rebuild.
- Customer catalog and customer customizer both load backend category/fabric data. Keep category-name mapping and category ID association in sync.
- The standalone customizer `CartPage` is a demo and its checkout is not connected; custom product ordering takes a separate direct path.
- Local seed prices and backend category/fabric prices are different systems. For mapped customer products, backend category/fabric prices replace local product/fabric price inputs in the actual custom-order total.
- `ensureSuitWaistcoatView()` prepares the built-in suit template. Understand its merge/filter behavior before editing its node/group normalization.
- `buttonLayouts` belongs to an individual lapel option and button-count option. `pocketLayouts` belongs to an individual pocket option and lapel option. Keep those relationships independent.
- The fabric field spelling `coller` is present across API/model/UI; do not silently “correct” one layer.
- Order images are generated from a selected view. For the suit final step, preserve the final review node set so the customer/admin sees the same final design.
- Current seed/template correctness should be judged in each view and relevant option combination. Do not alter existing geometry as collateral cleanup.

## Suggested files to inspect first for a future task

1. Customer/view issue: `components/ConfiguratorView.jsx`, `components/GarmentCanvas.jsx`, `components/NodeImage.jsx`, then `storage/seedData.js`.
2. Legacy admin editor source (if the editor feature is restored): `admin/editor/CustomizerEditor.jsx`, `admin/editor/PatchPanel.jsx`, `admin/editor/editorUtils.js`, `engine/configurationResolver.js`, `engine/patchMerger.js`, `components/GarmentCanvas.jsx`.
3. Texture issue: `engine/fabricRender.js`, `components/NodeImage.jsx`, `components/ConfiguratorView.jsx`, plus the exact node mask/texture space in `seedData.js`.
4. Category/fabric admin issue: `features/admin/customProducts/CustomProductCategoriesPage.jsx`, `features/admin/customFabrics/CustomFabricsPage.jsx`, backend custom routes/controllers/services/models.
5. Order/preview issue: `customer/ProductCustomizer.jsx`, `backend/src/routes/order_route.js`, `backend/src/services/order_service.js`, `components/CustomFabricOrderPreview.jsx`, `trackOrder/components/OrderCard.jsx`, admin `OrdersPage.jsx`.

When a change touches an order snapshot, trace the value from the customer UI to `items[0].customizer`, through backend `Order.items`, then to both customer and admin renderers before editing.
