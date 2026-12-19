import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useRazorpay } from "react-razorpay";
import ConfiguratorView from "../components/ConfiguratorView.jsx";
import CustomizerCanvasLoader from "./CustomizerCanvasLoader.jsx";
import SectionHeading from "../../../components/common/SectionHeading";
import PillButton from "../../../components/common/PillButton";
import Modal from "../../../components/common/Modal";
import DeliverTo from "../../checkout/components/DeliverTo";
import { fetchAddressesThunk } from "../../address/addressThunks";
import { selectSelectedAddress } from "../../address/addressSlice";
import { createRazorpayOrder, verifyRazorpayPayment } from "../../checkout/mediators";
import { ROUTES } from "../../../routes/routePaths";
import { selectIsAuthed } from "../../auth/authSlice";
import { getProduct, getPublished } from "../storage/productStorage.js";
import { subscribe } from "../storage/storageCore.js";
import { resolveImageSrc } from "../storage/assetStorage.js";
import api from "../../../api/axiosInstance";
import { formatCurrency } from "../../../utils/formatCurrency";

const CATEGORY_BY_PRODUCT_ID = {
  "custom-suit": "Customized Suit",
  "real-front-shirt": "Customized Shirts",
  "custom-trousers": "Customized Trousers",
  "custom-waistcoat": "Customized Waist Coat",
};
const customizationResumeKey = (productId) => `customizer:resume:${productId}`;
const readCustomizationResume = (productId) => {
  if (typeof window === "undefined") return null;
  try {
    const key = customizationResumeKey(productId);
    const saved = JSON.parse(sessionStorage.getItem(key) || "null");
    if (saved?.productId !== productId || !saved.customization) return null;
    sessionStorage.removeItem(key);
    return saved.customization;
  } catch {
    return null;
  }
};

const fabricIdFor = (fabric) => `custom-fabric-${fabric.id}`;
const belongsToCategory = (fabric, categoryId) =>
  (fabric.category_id || []).some((id) => Number(id) === Number(categoryId));
const prepareFabricAppearance = (fabric) => Promise.resolve({
  // Keep the uploaded fabric image intact. Do not sample, crop, recolor, or re-encode it.
  color: null,
  texture: fabric.image || null,
});
const backendFabricOption = (fabric) => ({
  id: fabricIdFor(fabric),
  name: fabric.name,
  image: fabric.image,
  texture: fabric.texture,
  tile: Number(fabric.tile) || 0.14, // ek swatch = canvas width ka 14%
  waistcoatPrice: fabric.waistcoat_price == null ? 0 : Number(fabric.waistcoat_price) || 0,
  trouserPrice: fabric.trouser_price == null ? 0 : Number(fabric.trouser_price) || 0,
  mirror: true,                      // seamless repeat
  blend: "multiply",
  color: null,                       // IMPORTANT: color null hi rakho
  priceDelta: Number(fabric.price) || 0,
});

export default function ProductCustomizer() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { Razorpay } = useRazorpay();
  const address = useSelector(selectSelectedAddress);
  const isAuthed = useSelector(selectIsAuthed);
  const [resumeCustomization] = useState(() => readCustomizationResume(productId));
  const [localTemplateState, setLocalTemplateState] = useState(() => ({
    product: getProduct(productId),
    version: getPublished(productId),
  }));
  const [categories, setCategories] = useState([]);
  const [fabrics, setFabrics] = useState([]);
  const [customDataLoaded, setCustomDataLoaded] = useState(false);
  const [customDataError, setCustomDataError] = useState("");
  const [orderOpen, setOrderOpen] = useState(false);
  const [pendingCustomization, setPendingCustomization] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");

  useEffect(() => {
    const refreshLocalTemplate = () => setLocalTemplateState({
      product: getProduct(productId),
      version: getPublished(productId),
    });
    refreshLocalTemplate();
    return subscribe(refreshLocalTemplate);
  }, [productId]);

  const product = localTemplateState.product?.id === productId
    ? localTemplateState.product
    : getProduct(productId);
  const version = localTemplateState.product?.id === productId
    ? localTemplateState.version
    : (product ? getPublished(productId) : null);

  useEffect(() => { if (isAuthed) dispatch(fetchAddressesThunk()); }, [dispatch, isAuthed]);

  useEffect(() => {
    let active = true;
    Promise.all([
      api.get("v1/custom-product/category"),
      api.get("v1/custom-product/fabric", { params: { page: 1, limit: 100 } }),
    ])
      .then(async ([categoryResponse, fabricResponse]) => {
        if (!active) return;
        setCategories(categoryResponse.data?.data ?? []);
        const backendFabrics = fabricResponse.data?.data ?? [];
        const preparedFabrics = await Promise.all(backendFabrics.map(async (fabric) => ({
          ...fabric,
          ...await prepareFabricAppearance(fabric),
        })));
        if (active) setFabrics(preparedFabrics);
      })
      .catch((error) => {
        if (active) setCustomDataError(error.response?.data?.message || "Could not load custom fabrics and prices.");
      })
      .finally(() => { if (active) setCustomDataLoaded(true); });
    return () => { active = false; };
  }, []);

  const expectedCategoryName = CATEGORY_BY_PRODUCT_ID[productId];
  const requestedCategoryId = Number(location.state?.customProductCategoryId);
  const requestedCustomFabricId = Number(location.state?.selectedCustomFabricId);
  const category = categories.find((item) =>
    Number(item.id) === requestedCategoryId && item.name === expectedCategoryName
  ) || categories.find((item) => item.name === expectedCategoryName);
  const categoryFabrics = category ? fabrics.filter((fabric) => belongsToCategory(fabric, category.id)) : [];
  const customTemplate = useMemo(() => {
    if (!version || !categoryFabrics.length) return version?.template;
    const backendFabrics = categoryFabrics.map(backendFabricOption);
    const localDefaultName = version.template.fabrics?.find((fabric) => fabric.id === version.template.defaultFabricId)?.name?.toLowerCase() || "";
    const preferredFabric = categoryFabrics.find((fabric) => Number(fabric.id) === requestedCustomFabricId)
      || categoryFabrics.find((fabric) => fabric.name.toLowerCase() === localDefaultName)
      || categoryFabrics.find((fabric) => localDefaultName.split(/\s+/).some((word) => word.length > 3 && fabric.name.toLowerCase().includes(word)))
      || categoryFabrics[0];
    return {
      ...version.template,
      fabrics: backendFabrics,
      defaultFabricId: fabricIdFor(preferredFabric),
    };
  }, [version, categoryFabrics, requestedCustomFabricId]);
  const effectiveVersion = useMemo(() => version && customTemplate ? { ...version, template: customTemplate } : version, [version, customTemplate]);
  const productWithCategoryPrice = useMemo(() => category && product ? {
    ...product,
    basePrice: Number(category.price),
    categoryName: category.name,
  } : product, [category, product]);

  const selectedBackendFabric = (selectedId) => {
    const match = /^custom-fabric-(\d+)$/.exec(String(selectedId || ""));
    return match ? fabrics.find((fabric) => Number(fabric.id) === Number(match[1])) : null;
  };
  const requireCustomizerLogin = (customization) => {
    sessionStorage.setItem(customizationResumeKey(productId), JSON.stringify({
      productId,
      customization: {
        selections: customization.selections,
        fabricId: customization.fabricId,
        collarFabricId: customization.collarFabricId,
        nodeFabricIds: customization.nodeFabricIds,
        buttonColor: customization.buttonColor,
        embroidery: customization.embroidery,
        paintSide: customization.paintSide,
        view: "final",
      },
    }));
    navigate(ROUTES.LOGIN, { state: { from: location, intent: "customizer" } });
  };

  const pendingFabric = selectedBackendFabric(pendingCustomization?.fabricId);
  const pendingStandaloneWaistcoat = category?.name === "Customized Waist Coat";
  const pendingHasWaistcoat = pendingStandaloneWaistcoat || (productId === "custom-suit"
    && ["single-breasted", "double-breasted"].includes(pendingCustomization?.selections?.["waistcoat-style"]));
  const pendingWaistcoatPrice = pendingHasWaistcoat ? Number(pendingFabric?.waistcoat_price) || 0 : 0;
  const pendingTrouserPrice = category?.name === "Customized Trousers" ? Number(pendingFabric?.trouser_price) || 0 : 0;
  const pendingOrderTotal = (Number(category?.price) || 0) + (Number(pendingFabric?.price) || 0) + pendingWaistcoatPrice + pendingTrouserPrice;

  const placeCustomOrder = async () => {
    if (!pendingCustomization || !address?.id || !confirmed || submitting || !category) return;
    const fabric = selectedBackendFabric(pendingCustomization.fabricId);
    if (!fabric) {
      setOrderError("Please select an available fabric before placing your order.");
      return;
    }

    const categoryPrice = Number(category.price) || 0;
    const fabricPrice = Number(fabric.price) || 0;
    const customization = pendingCustomization;
    const isStandaloneWaistcoat = category.name === "Customized Waist Coat";
    const hasSuitWaistcoat = productId === "custom-suit"
      && ["single-breasted", "double-breasted"].includes(customization.selections?.["waistcoat-style"]);
    const waistcoatPrice = isStandaloneWaistcoat || hasSuitWaistcoat ? Number(fabric.waistcoat_price) || 0 : 0;
    const trouserPrice = category.name === "Customized Trousers" ? Number(fabric.trouser_price) || 0 : 0;
    const totalAmount = Number((categoryPrice + fabricPrice + waistcoatPrice + trouserPrice).toFixed(2));
    const toBackendFabricId = (id) => selectedBackendFabric(id)?.id ?? null;
    const selectedFabrics = {
      main: fabric.id,
      collar: toBackendFabricId(customization.collarFabricId),
      layers: Object.fromEntries(Object.entries(customization.nodeFabricIds || {})
        .map(([nodeId, selectedId]) => [nodeId, toBackendFabricId(selectedId)])
        .filter(([, selectedId]) => selectedId)),
    };
    const selectedFabricNames = {
      main: fabric.name,
      collar: selectedBackendFabric(customization.collarFabricId)?.name || null,
      layers: Object.fromEntries(Object.entries(customization.nodeFabricIds || {})
        .map(([nodeId, selectedId]) => [
          effectiveVersion.template.nodes.find((node) => node.id === nodeId)?.name || nodeId,
          selectedBackendFabric(selectedId)?.name,
        ])
        .filter(([, name]) => name)),
    };
    const selectionSummary = effectiveVersion.template.groups.flatMap((group) => {
      if (group.dependsOn && !Object.values(customization.selections || {}).includes(group.dependsOn)) return [];
      const optionId = customization.selections?.[group.id];
      const option = group.options.find((candidate) => candidate.id === optionId);
      return option ? [{ group: group.name, option: option.name }] : [];
    });
    const previewTextures = {};
    const textureRefs = new Map();
    const previewNodes = (customization.previewNodes || [])
      .filter((node) => node.visible)
      .map((node) => {
        const next = {
          ...node,
          image: resolveImageSrc(node.image),
          ...(node.maskImage && { maskImage: resolveImageSrc(node.maskImage) }),
        };
        const texture = node.tint?.texture;
        if (texture) {
          if (!textureRefs.has(texture)) {
            const ref = `custom-fabric-texture-${textureRefs.size + 1}`;
            textureRefs.set(texture, ref);
            previewTextures[ref] = texture;
          }
          next.tint = { ...node.tint, texture: textureRefs.get(texture) };
        }
        return next;
      });

    const item = {
      custom_fabric: true,
      product_id: productId,
      product_name: product.name,
      category_id: Number(category.id),
      category_name: category.name,
      category_price: categoryPrice,
      fabric_id: Number(fabric.id),
      fabric_name: fabric.name,
      fabric_image: fabric.image,
      fabric_price: fabricPrice,
      waistcoat_price: waistcoatPrice,
      waistcoat_addon_total: waistcoatPrice,
      trouser_price: trouserPrice,
      trouser_addon_total: trouserPrice,
      unit_price: totalAmount,
      subtotal: totalAmount,
      quantity: 1,
      customizer: {
        product_id: productId,
        version_id: effectiveVersion.id,
        version_number: effectiveVersion.number,
        selections: customization.selections,
        fabric_id: Number(fabric.id),
        selected_fabrics: selectedFabrics,
        selected_fabric_names: selectedFabricNames,
        selection_summary: selectionSummary,
        button_color: customization.buttonColor,
        canvas: customization.previewCanvas || effectiveVersion.template.canvas,
        view: customization.view || "product",
        paint_side: customization.paintSide,
        preview_nodes: previewNodes,
        preview_textures: previewTextures,
      },
    };

    setSubmitting(true);
    setOrderError("");
    let createdOrder = null;
    try {
      const response = await api.post("v1/order/fabric-order", {
        address_id: address.id,
        payment_method: paymentMethod,
        total_amount: totalAmount,
        items: [item],
      });
      const order = response.data?.data;
      createdOrder = order;

      if (paymentMethod === "cod") {
        navigate(ROUTES.TRACK_ORDER);
        return;
      }

      const razorpayResponse = await createRazorpayOrder(order.id);
      const razorpayData = razorpayResponse.data;
      const razorpay = new Razorpay({
        key: razorpayData.key,
        amount: razorpayData.amount,
        currency: razorpayData.currency,
        name: "Levelline",
        description: `Order #${razorpayData.order_number}`,
        order_id: razorpayData.razorpay_order_id,
        prefill: { name: address.full_name, contact: address.phone || "" },
        theme: { color: "#663f29" },
        handler: async (payment) => {
          try {
            const verification = await verifyRazorpayPayment({
              razorpay_payment_id: payment.razorpay_payment_id,
              razorpay_order_id: payment.razorpay_order_id,
              razorpay_signature: payment.razorpay_signature,
              internal_order_id: razorpayData.internal_order_id,
            });
            if (verification.success || verification.data?.verified) {
              setOrderOpen(false);
              navigate(ROUTES.TRACK_ORDER);
            } else {
              navigate(ROUTES.TRACK_ORDER);
            }
          } catch {
            navigate(ROUTES.TRACK_ORDER);
          } finally {
            setSubmitting(false);
          }
        },
      });
      razorpay.on("payment.failed", (payment) => {
        console.warn(payment.error?.description || "Razorpay payment failed");
        navigate(ROUTES.TRACK_ORDER);
        setSubmitting(false);
      });
      razorpay.open();
    } catch (error) {
      if (createdOrder) {
        navigate(ROUTES.TRACK_ORDER);
      } else {
        setOrderError(error.response?.data?.message || "Could not place your custom order. Please try again.");
      }
      setSubmitting(false);
    }
  };

  if (!product || !version) {
    return (
      <main className="min-h-[70vh] bg-page px-5 py-24 text-center">
        <SectionHeading title="Not available yet" subtitle="This garment hasn't been published for customisation. Please check back soon." />
        <PillButton href="/customize" className="mt-8">Browse garments</PillButton>
      </main>
    );
  }
  if (!customDataLoaded) {
    const canvas = version.template.canvas;
    return (
      <main className="flex min-h-[calc(100dvh-80px)] items-center justify-center bg-[#f7f6f3] px-4 py-8">
        <div className="relative h-[min(76vh,760px)] max-w-[86vw] overflow-hidden rounded-sm bg-white shadow-sm" style={{ width: "auto", aspectRatio: `${canvas.width} / ${canvas.height}` }}>
          <CustomizerCanvasLoader label="Loading your fabrics" />
        </div>
      </main>
    );
  }
  if (customDataError && CATEGORY_BY_PRODUCT_ID[productId]) {
    return <main className="min-h-[70vh] bg-page px-5 py-24 text-center"><SectionHeading title="Customizer unavailable" subtitle={customDataError} /><PillButton href="/customize" className="mt-8">Browse garments</PillButton></main>;
  }
  return (
    <main className="bg-white">
      <ConfiguratorView
        key={version.id}
        product={productWithCategoryPrice}
        template={effectiveVersion.template}
        initialCustomization={resumeCustomization}
        onRequireLogin={requireCustomizerLogin}
        actionLabel="Order Now"
        onAddToCart={(customization) => {
          if (!isAuthed) {
            requireCustomizerLogin(customization);
            return;
          }
          setPendingCustomization(customization);
          setConfirmed(false);
          setOrderError("");
          setOrderOpen(true);
        }}
      />
      <Modal
        open={orderOpen}
        onClose={() => !submitting && setOrderOpen(false)}
        title="Complete your custom order"
        footer={(
          <>
            <button type="button" onClick={() => setOrderOpen(false)} disabled={submitting} className="h-10 border border-[#414141] px-4 font-sans text-xs font-medium uppercase tracking-wide text-[#414141] disabled:opacity-50">Cancel</button>
            <button type="button" onClick={placeCustomOrder} disabled={!address?.id || !confirmed || submitting} className="h-10 bg-ink px-5 font-sans text-xs font-medium uppercase tracking-wide text-cream disabled:cursor-not-allowed disabled:opacity-50">
              {submitting ? "Processing…" : `${paymentMethod === "cod" ? "Place COD order" : "Pay"} · ${formatCurrency(pendingOrderTotal)}`}
            </button>
          </>
        )}
      >
        <div className="space-y-5">
          <div>
            <h3 className="mb-2 font-sans text-xs font-medium uppercase tracking-wide text-[#414141]">Delivery address</h3>
            <DeliverTo />
          </div>
          <div>
            <h3 className="mb-2 font-sans text-xs font-medium uppercase tracking-wide text-[#414141]">Payment method</h3>
            <div className="space-y-2">
              {[["cod", "Cash on Delivery"], ["razorpay", "Online Payment (Razorpay)"]].map(([value, label]) => (
                <label key={value} className={`flex cursor-pointer items-center gap-2 border p-3 text-sm ${paymentMethod === value ? "border-[#663f29] bg-[#F5F1E9]" : "border-gray-200"}`}>
                  <input type="radio" name="custom-order-payment" value={value} checked={paymentMethod === value} onChange={() => setPaymentMethod(value)} />
                  {label}
                </label>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-3 font-sans text-sm">
            <span>{pendingWaistcoatPrice ? "Category + fabric + waistcoat" : pendingTrouserPrice ? "Category + fabric + trouser" : "Category + selected fabric"}</span>
            <strong>{formatCurrency(pendingOrderTotal)}</strong>
          </div>
          <label className="flex cursor-pointer items-start gap-2 text-xs text-[#414141]">
            <input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} className="mt-0.5" />
            <span>I confirm this custom design and delivery address.</span>
          </label>
          {orderError && <p role="alert" className="text-sm text-red-700">{orderError}</p>}
        </div>
      </Modal>
    </main>
  );
}
