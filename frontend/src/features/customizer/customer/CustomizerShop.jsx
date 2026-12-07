import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SectionHeading from "../../../components/common/SectionHeading";
import { Reveal } from "../../../components/animation";
import { TYPE } from "../../../components/common/typography";
import { formatCurrency } from "../../../utils/formatCurrency";
import { listPublishedProducts } from "../storage/productStorage.js";
import { useStored } from "../hooks/useStorage.js";
import api from "../../../api/axiosInstance";

const CATEGORY_BY_PRODUCT_ID = {
  "custom-suit": "Customized Suit",
  "real-front-shirt": "Customized Shirts",
  "custom-trousers": "Customized Trousers",
};
const LISTING_IMAGE_BY_PRODUCT_ID = {
  "custom-suit": {
    src: "https://images.unsplash.com/photo-1778198614124-7a95f214bb96?auto=format&fit=crop&w=1000&q=85",
    alt: "Man wearing a tailored navy suit",
  },
  "real-front-shirt": {
    src: "https://images.unsplash.com/photo-1567443022715-0d7ad3a48a9b?auto=format&fit=crop&w=1000&q=85",
    alt: "Crisp white dress shirt",
  },
  "custom-trousers": {
    src: "https://images.unsplash.com/photo-1493357335960-4583bfa6f8d9?auto=format&fit=crop&w=1000&q=85",
    alt: "Tailored grey trousers",
  },
};
const belongsToCategory = (fabric, categoryId) =>
  (fabric.category_id || []).some((id) => Number(id) === Number(categoryId));

export default function CustomizerShop() {
  const all = useStored(listPublishedProducts);
  const [categories, setCategories] = useState([]);
  const [fabrics, setFabrics] = useState([]);
  const category = useSearchParams()[0].get("category");
  const listingProducts = all.filter((product) => LISTING_IMAGE_BY_PRODUCT_ID[product.id]);
  const products = category
    ? listingProducts.filter((p) => p.category.toLowerCase() === category.toLowerCase())
    : listingProducts;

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
      .catch((error) => console.error("Could not load custom product categories", error));
    return () => { active = false; };
  }, []);

  return (
    <main className="min-h-screen bg-page px-5 pb-20 pt-10 sm:px-10 lg:px-[5%]">
      <SectionHeading align="left" title="Design your garment" subtitle="Choose a piece, then tailor every detail  collar, cuffs, pockets and more  and watch it update live." />
      {products.length === 0 ? (
        <p className={`mt-16 text-center ${TYPE.p}`}>{category ? `No ${category} are available to customise yet.` : "No customizable garments are published yet. Please check back soon."}</p>
      ) : (
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {products.map((p, i) => {
            const listingImage = LISTING_IMAGE_BY_PRODUCT_ID[p.id];
            const backendCategory = categories.find((item) => item.name === CATEGORY_BY_PRODUCT_ID[p.id]);
            const categoryFabrics = backendCategory
              ? fabrics.filter((fabric) => belongsToCategory(fabric, backendCategory.id))
              : [];
            const startingFabricPrice = categoryFabrics.length
              ? Math.min(...categoryFabrics.map((fabric) => Number(fabric.price) || 0))
              : 0;
            const price = backendCategory
              ? Number(backendCategory.price) + startingFabricPrice
              : p.basePrice;
            return (
              <Reveal as="li" key={p.id} delay={(i % 4) * 90}>
                <Link to={`/customize/${p.id}`} className="group block">
                  <div className="overflow-hidden rounded-sm bg-tile">
                    <img src={listingImage.src} alt={listingImage.alt} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <h3 className={`mt-3 ${TYPE.h3}`}>{p.name}</h3>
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
