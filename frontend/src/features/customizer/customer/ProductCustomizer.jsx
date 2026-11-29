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
const namedFabricColor = (name = "") => {
  const value = name.toLowerCase();
  const colors = [
    ["navy", "#2f3b57"], ["black", "#242424"], ["charcoal", "#4a4e57"],
    ["grey", "#68696b"], ["gray", "#68696b"], ["brown", "#684b38"],
    ["beige", "#b6a783"], ["cream", "#ded6c3"], ["ivory", "#e8e1d2"],
    ["white", "#e9e7e0"], ["red", "#853e43"], ["green", "#435744"],
    ["pink", "#c98798"], ["blue", "#526c8c"],
  ];
  return colors.find(([word]) => value.includes(word))?.[1] || "#3b4a6b";
};

const prepareFabricAppearance = (fabric) => new Promise((resolve) => {
  if (!fabric.image) return resolve({ color: fabric.color || namedFabricColor(fabric.name), texture: null });
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.onload = () => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 96;
      canvas.height = 96;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(image, 0, 0, 96, 96);
      const pixels = context.getImageData(0, 0, 96, 96).data;
      let red = 0, green = 0, blue = 0, count = 0;
      for (let i = 0; i < pixels.length; i += 4) {
        const [r, g, b, alpha] = pixels.slice(i, i + 4);
        if (alpha < 128 || (r > 238 && g > 238 && b > 238)) continue;
        red += r; green += g; blue += b; count++;
      }
      const color = count
        ? `#${[red, green, blue].map((channel) => Math.round(channel / count).toString(16).padStart(2, "0")).join("")}`
        : namedFabricColor(fabric.name);
      let patch = { x: 0, y: 0, score: -1 };
      const patchSize = 16;
      for (let y = 0; y <= 96 - patchSize; y += 4) {
        for (let x = 0; x <= 96 - patchSize; x += 4) {
          let score = 0;
          for (let py = y; py < y + patchSize; py += 2) {
            for (let px = x; px < x + patchSize; px += 2) {
              const i = (py * 96 + px) * 4;
              if (pixels[i + 3] > 128 && !(pixels[i] > 238 && pixels[i + 1] > 238 && pixels[i + 2] > 238)) score++;
            }
          }
          if (score > patch.score) patch = { x, y, score };
        }
      }
      const tile = document.createElement("canvas");
      tile.width = 64;
      tile.height = 64;
      const tileContext = tile.getContext("2d");
      if (patch.score > 0) tileContext.drawImage(canvas, patch.x, patch.y, patchSize, patchSize, 0, 0, 64, 64);
      else tileContext.drawImage(canvas, 0, 0, 64, 64);
      resolve({ color, texture: tile.toDataURL("image/png") });
    } catch {
      resolve({ color: fabric.color || namedFabricColor(fabric.name), texture: null });
    }
  };
  image.onerror = () => resolve({ color: fabric.color || namedFabricColor(fabric.name), texture: null });
  image.src = fabric.image;
});
const backendFabricOption = (fabric) => ({
  id: fabricIdFor(fabric),
  name: fabric.name,
  image: fabric.image,
  texture: fabric.texture,
  tile: 0.7,
  color: fabric.color || namedFabricColor(fabric.name),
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

  const category = categories.find((item) => item.name === CATEGORY_BY_PRODUCT_ID[productId]);
  const categoryFabrics = category ? fabrics.filter((fabric) => belongsToCategory(fabric, category.id)) : [];
  const customTemplate = useMemo(() => {
    if (!version || !categoryFabrics.length) return version?.template;
    const backendFabrics = categoryFabrics.map(backendFabricOption);
    const localDefaultName = version.template.fabrics?.find((fabric) => fabric.id === version.template.defaultFabricId)?.name?.toLowerCase() || "";
    const preferredFabric = categoryFabrics.find((fabric) => fabric.name.toLowerCase() === localDefaultName)
      || categoryFabrics.find((fabric) => localDefaultName.split(/\s+/).some((word) => word.length > 3 && fabric.name.toLowerCase().includes(word)))
      || categoryFabrics[0];
    return {
      ...version.template,
      fabrics: backendFabrics,
      defaultFabricId: fabricIdFor(preferredFabric),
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
        onAddToCart={({ selections, fabricId, collarFabricId, view, paintSide, buttonColor }) => {
          try {
            addToCart(buildCartItem(productWithCategoryPrice, effectiveVersion, selections, fabricId, null, collarFabricId, view, paintSide, buttonColor));
            toast.success("Added to cart  your exact design is saved.");
          } catch (e) { toast.error(e.message); }
        }}
      />
      <ToastHost />
    </main>
  );
}
