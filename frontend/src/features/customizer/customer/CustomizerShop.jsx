import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SectionHeading from "../../../components/common/SectionHeading";
import { Reveal } from "../../../components/animation";
import { TYPE } from "../../../components/common/typography";
import { formatCurrency } from "../../../utils/formatCurrency";
import api from "../../../api/axiosInstance";

// The backend custom product categories are the source of truth for which
// made-to-measure products appear here. These IDs connect supported categories
// to their existing garment templates; standalone waistcoats stay inside suits.
const LISTING_BY_CATEGORY = {
  "customized suit": {
    productId: "custom-suit",
    filter: "tailored",
    src: "https://images.unsplash.com/photo-1778198614124-7a95f214bb96?auto=format&fit=crop&w=1000&q=85",
    alt: "Man wearing a tailored navy suit",
  },
  "customized shirts": {
    productId: "real-front-shirt",
    filter: "shirts",
    src: "https://images.unsplash.com/photo-1567443022715-0d7ad3a48a9b?auto=format&fit=crop&w=1000&q=85",
    alt: "Crisp white dress shirt",
  },
  "customized trousers": {
    productId: "custom-trousers",
    filter: "trousers",
    src: "https://images.unsplash.com/photo-1493357335960-4583bfa6f8d9?auto=format&fit=crop&w=1000&q=85",
    alt: "Tailored grey trousers",
  },
};
const normalize = (value) => String(value || "").trim().toLowerCase();
const belongsToCategory = (fabric, categoryId) =>
  (fabric.category_id || []).some((id) => Number(id) === Number(categoryId));

export default function CustomizerShop() {
  const [categories, setCategories] = useState([]);
  const [fabrics, setFabrics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [retryKey, setRetryKey] = useState(0);
  const category = useSearchParams()[0].get("category");
  const products = categories
    .map((backendCategory) => {
      const listing = LISTING_BY_CATEGORY[normalize(backendCategory.name)];
      return listing ? { ...listing, backendCategory } : null;
    })
    .filter(Boolean)
    .filter((product) => {
      if (!category) return true;
      const requested = normalize(category);
      return requested === normalize(product.filter)
        || requested === normalize(product.backendCategory.name)
        || (requested === "dress shirts" && product.filter === "shirts")
        || (requested === "suits" && product.filter === "tailored");
    });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError("");
    const categoryRequest = api.get("v1/custom-product/category")
      .then((response) => {
        if (active) setCategories(response.data?.data ?? []);
      })
      .catch((error) => {
        if (active) setLoadError(error.response?.data?.message || "Could not load customizable garments from the server.");
      });
    const fabricRequest = api.get("v1/custom-product/fabric", { params: { page: 1, limit: 100 } })
      .then((response) => { if (active) setFabrics(response.data?.data ?? []); })
      .catch((error) => console.error("Could not load custom fabric prices", error));
    Promise.all([categoryRequest, fabricRequest]).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [retryKey]);

  return (
    <main className="min-h-screen bg-page px-5 pb-20 pt-10 sm:px-10 lg:px-[5%]">
      <SectionHeading align="left" title="Design your garment" subtitle="Choose a piece, then tailor every detail  collar, cuffs, pockets and more  and watch it update live." />
      {loading ? (
        <p className={`mt-16 text-center ${TYPE.p}`}>Loading customizable garments…</p>
      ) : loadError ? (
        <div className="mt-16 text-center">
          <p role="alert" className={TYPE.p}>{loadError}</p>
          <button type="button" onClick={() => setRetryKey((value) => value + 1)} className="mt-4 underline underline-offset-4">Try again</button>
        </div>
      ) : products.length === 0 ? (
        <p className={`mt-16 text-center ${TYPE.p}`}>{category ? `No ${category} are available to customise yet.` : "No supported customizable garments are available right now. Please check back soon."}</p>
      ) : (
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {products.map((product, i) => {
            const { backendCategory } = product;
            const categoryFabrics = backendCategory
              ? fabrics.filter((fabric) => belongsToCategory(fabric, backendCategory.id))
              : [];
            const startingFabricPrice = categoryFabrics.length
              ? Math.min(...categoryFabrics.map((fabric) => (Number(fabric.price) || 0)
                + (backendCategory.name === "Customized Trousers" ? Number(fabric.trouser_price) || 0 : 0)))
              : 0;
            const price = backendCategory
              ? Number(backendCategory.price) + startingFabricPrice
              : 0;
            return (
              <Reveal as="li" key={backendCategory.id} delay={(i % 4) * 90}>
                <Link to={`/customize/${product.productId}`} className="group block">
                  <div className="overflow-hidden rounded-sm bg-tile">
                    <img src={product.src} alt={product.alt} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <h3 className={`mt-3 ${TYPE.h3}`}>{backendCategory.name}</h3>
                  <p className={TYPE.bold}>From {formatCurrency(price)}</p>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      )}
    </main>
  );
}
