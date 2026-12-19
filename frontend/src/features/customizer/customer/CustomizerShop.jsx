import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { TYPE } from "../../../components/common/typography";
import api from "../../../api/axiosInstance";
import CustomizerProfileMenu from "./CustomizerProfileMenu.jsx";

// The backend custom product categories are the source of truth for which
// made-to-measure products appear here. These IDs connect supported categories
// to their existing garment templates; standalone waistcoats stay inside suits.
const LISTING_BY_CATEGORY = {
  "customized suit": {
    productId: "custom-suit",
    filter: "tailored",
    label: "Suits",
    src: "/customizer/custom-suit.jpeg",
    alt: "Man wearing a tailored navy suit",
  },
  "customized shirts": {
    productId: "real-front-shirt",
    filter: "shirts",
    label: "Shirts",
    src: "/customizer/real-shirt.jpeg",
    alt: "Crisp white dress shirt",
  },
  "customized trousers": {
    productId: "custom-trousers",
    filter: "trousers",
    label: "Trousers",
    src: "/customizer/custom-trouser.jpeg",
    alt: "Tailored grey trousers",
  },
};
const normalize = (value) => String(value || "").trim().toLowerCase();

export default function CustomizerShop() {
  const [categories, setCategories] = useState([]);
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
    categoryRequest.finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [retryKey]);

  return (
    <div className="min-h-screen bg-white">
      <header className="flex h-[72px] items-center justify-between border-b border-black/10 bg-white px-5 sm:px-8 lg:px-[4%]">
        <Link to="/" aria-label="Levelline home" className="font-serif text-[26px] font-semibold tracking-[-0.06em] text-black sm:text-3xl">
          Levelline<sup className="ml-0.5 align-top font-sans text-[9px] tracking-normal">®</sup>
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link to="/" aria-label="Home" title="Home" className="flex h-9 items-center gap-1 rounded-full px-2 text-[#252525] transition hover:bg-black/5">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z" />
            </svg>
            <span className="hidden font-sans text-xs sm:inline">Home</span>
          </Link>
          <CustomizerProfileMenu />
        </div>
      </header>
      <main className="px-5 pb-16 sm:px-8 lg:px-[4%]">
        <header className="mx-auto max-w-5xl pb-8 pt-10 text-center sm:pb-10 sm:pt-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-ink/75 sm:text-xs">
            Customize your garment
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            Design Your Perfect Fit
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink/65 sm:text-lg">
            Choose a garment and customize every detail to match your style.
          </p>
        </header>
      {loading ? (
        <p className={`mt-16 text-center ${TYPE.p}`}>Loading customizable garments...</p>
      ) : loadError ? (
        <div className="mt-16 text-center">
          <p role="alert" className={TYPE.p}>{loadError}</p>
          <button type="button" onClick={() => setRetryKey((value) => value + 1)} className="mt-4 underline underline-offset-4">Try again</button>
        </div>
      ) : products.length === 0 ? (
        <p className={`mt-16 text-center ${TYPE.p}`}>{category ? `No ${category} are available to customise yet.` : "No supported customizable garments are available right now. Please check back soon."}</p>
      ) : (
        <ul className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {products.map((product) => {
            const { backendCategory } = product;
            return (
              <li id={product.filter === "tailored" ? "suits" : product.filter} key={backendCategory.id}>
                <Link
                  to={`/customize/${product.productId}`}
                  aria-label={`Customize ${product.label.toLowerCase()}`}
                  className="group relative block aspect-[4/5] max-h-[600px] overflow-hidden rounded-2xl bg-[#292521] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <img
                    src={product.src}
                    alt={product.alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/5" />
                  <span className="absolute inset-0 z-10 flex items-center justify-center text-center text-white">
                    <span className="relative isolate flex flex-col items-center">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-x-14 -inset-y-6 -z-10 rounded-[50%]"
                        style={{
                          background: "radial-gradient(ellipse at center, rgba(18, 17, 16, 0.68) 0%, rgba(18, 17, 16, 0.48) 52%, rgba(18, 17, 16, 0.16) 78%, transparent 100%)",
                          filter: "blur(18px)",
                        }}
                      />
                      <span className="font-serif text-5xl leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-6xl">
                        {product.label}
                      </span>
                      <svg aria-hidden="true" viewBox="0 0 48 24" className="mt-5 h-7 w-14 transition-transform duration-300 group-hover:translate-x-1.5 sm:mt-6 sm:h-8 sm:w-16">
                        <path d="M2 12h42m-10-10 10 10-10 10" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      </main>
    </div>
  );
}
