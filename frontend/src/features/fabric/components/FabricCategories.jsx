import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../api/axiosInstance";
import { Reveal } from "../../../components/animation";
import { ROUTES } from "../../../routes/routePaths";
import { formatCurrency } from "../../../utils/formatCurrency";
import { getCustomGarmentConfig, getSupportedCustomCategories } from "../customGarmentRoutes";

const CATEGORY_COPY = {
  "customized suit": "Design a made-to-measure suit around your fit, fabric and personal style.",
  "customized trousers": "Choose your trouser fit and fabric, then tailor the details to you.",
  "customized shirts": "Create a shirt with your preferred fabric, collar and finishing details.",
};

export default function FabricCategories({ onCategoriesLoaded }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    api.get("v1/custom-product/category")
      .then((response) => {
        if (!active) return;
        const rows = getSupportedCustomCategories(response.data?.data);
        setCategories(rows);
        onCategoriesLoaded?.(rows);
      })
      .catch((requestError) => {
        if (!active) return;
        setCategories([]);
        onCategoriesLoaded?.([]);
        setError(requestError.response?.data?.message || "Could not load custom garment categories.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [onCategoriesLoaded, retryKey]);

  return (
    <section className="container-x py-12 lg:py-16">
      <Reveal>
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-[#808080]">
          Made for you
        </p>
      </Reveal>

      <Reveal delay={100}>
        <h2 className="mt-2 font-sans text-2xl font-medium text-[#414141] lg:text-3xl">
          Choose Your Garment
        </h2>
      </Reveal>

      {loading ? (
        <div className="flex min-h-40 items-center justify-center gap-3 text-sm text-[#808080]">
          <span className="size-5 animate-spin rounded-full border-2 border-[#663f29] border-t-transparent" aria-hidden="true" />
          <span>Loading custom garments...</span>
        </div>
      ) : error ? (
        <div className="py-12 text-center">
          <p role="alert" className="text-sm text-red-700">{error}</p>
          <button type="button" onClick={() => setRetryKey((value) => value + 1)} className="mt-3 text-sm font-medium text-[#663f29] underline underline-offset-4">
            Try again
          </button>
        </div>
      ) : categories.length ? (
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-9 lg:grid-cols-3 lg:gap-6">
          {categories.map((category, index) => {
            const garment = getCustomGarmentConfig(category);
            const title = garment.label;
            const description = category.description?.trim() || CATEGORY_COPY[category.name.trim().toLowerCase()];

            return (
              <Reveal key={category.id} delay={index * 70}>
                <Link
                  to={`${ROUTES.CUSTOMIZER}/${garment.productId}`}
                  state={{ customProductCategoryId: category.id }}
                  aria-label={`Customize ${title.toLowerCase()}`}
                  className="group block overflow-hidden border border-[#e7e3de] bg-white transition hover:border-[#663f29]/60 hover:shadow-[0_10px_32px_rgba(38,30,22,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#663f29]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f5f1e9]">
                    <img src={garment.image} alt={title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 font-serif text-3xl text-white drop-shadow sm:text-4xl">{title}</span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="min-h-[3rem] font-sans text-sm leading-relaxed text-[#77736e]">{description}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#e7e3de] pt-4">
                      <span className="font-sans text-xs text-[#77736e]">From {formatCurrency(category.price)}</span>
                      <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wide text-[#663f29]">
                        Customize
                        <svg viewBox="0 0 24 24" className="size-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14m-6-6 6 6-6 6" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      ) : (
        <p className="py-12 text-center font-sans text-sm text-[#808080]">
          No custom suits, shirts or trousers are available right now.
        </p>
      )}
    </section>
  );
}
