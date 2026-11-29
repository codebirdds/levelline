import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import ConfiguratorView from "../components/ConfiguratorView.jsx";
import SectionHeading from "../../../components/common/SectionHeading";
import PillButton from "../../../components/common/PillButton";
import { ToastHost, toast } from "../ui/toast.jsx";
import { getProduct, getPublished } from "../storage/productStorage.js";
import { addToCart, buildCartItem } from "../storage/cartStorage.js";
import api from "../../../api/axiosInstance";

const CATEGORY_BY_PRODUCT_ID = {
  "custom-suit": "Customized Suit",
  "real-front-shirt": "Customized Shirts",
};

const fabricIdFor = (fabric) => `custom-fabric-${fabric.id}`;
const belongsToCategory = (fabric, categoryId) =>
  (fabric.category_id || []).some((id) => Number(id) === Number(categoryId));
const backendFabricOption = (fabric) => ({
  id: fabricIdFor(fabric),
  name: fabric.name,
  image: fabric.image,
  texture: fabric.image,
  color: "#b9b3a7",
  priceDelta: Number(fabric.price) || 0,
});

export default function ProductCustomizer() {
  const { productId } = useParams();
  const product = getProduct(productId);
  const version = product ? getPublished(productId) : null;
  const [categories, setCategories] = useState([]);
  const [fabrics, setFabrics] = useState([]);
  const [customDataLoaded, setCustomDataLoaded] = useState(false);
  const [customDataError, setCustomDataError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      api.get("v1/custom-product/category"),
      api.get("v1/custom-product/fabric", { params: { page: 1, limit: 100 } }),
    ])
      .then(([categoryResponse, fabricResponse]) => {
        if (!active) return;
        setCategories(categoryResponse.data?.data ?? []);
        setFabrics(fabricResponse.data?.data ?? []);
      })
      .catch((error) => {
        if (active) setCustomDataError(error.response?.data?.message || "Could not load custom fabrics and prices.");
      })
      .finally(() => { if (active) setCustomDataLoaded(true); });
    return () => { active = false; };
  }, []);

  const category = categories.find((item) => item.name === CATEGORY_BY_PRODUCT_ID[productId]);
  const categoryFabrics = category ? fabrics.filter((fabric) => belongsToCategory(fabric, category.id)) : [];
  const customTemplate = useMemo(() => {
    if (!version || !categoryFabrics.length) return version?.template;
    const backendFabrics = categoryFabrics.map(backendFabricOption);
    return {
      ...version.template,
      fabrics: backendFabrics,
      defaultFabricId: backendFabrics[0].id,
    };
  }, [version, categoryFabrics]);
  const effectiveVersion = useMemo(() => version && customTemplate ? { ...version, template: customTemplate } : version, [version, customTemplate]);
  const productWithCategoryPrice = useMemo(() => category && product ? {
    ...product,
    basePrice: Number(category.price),
  } : product, [category, product]);

  if (!product || !version) {
    return (
      <main className="min-h-[70vh] bg-page px-5 py-24 text-center">
        <SectionHeading title="Not available yet" subtitle="This garment hasn't been published for customisation. Please check back soon." />
        <PillButton href="/customize" className="mt-8">Browse garments</PillButton>
      </main>
    );
  }
  if (!customDataLoaded) {
    return <main className="min-h-[70vh] bg-page px-5 py-24 text-center"><SectionHeading title="Loading custom fabrics" subtitle="Getting the latest fabric options and prices." /></main>;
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
        onAddToCart={({ selections, fabricId, collarFabricId, view }) => {
          try {
            addToCart(buildCartItem(productWithCategoryPrice, effectiveVersion, selections, fabricId, null, collarFabricId, view));
            toast.success("Added to cart  your exact design is saved.");
          } catch (e) { toast.error(e.message); }
        }}
      />
      <ToastHost />
    </main>
  );
}
