import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axiosInstance";
import { Reveal } from "../../../components/animation";
import { ROUTES } from "../../../routes/routePaths";
import FabricCard from "./FabricCard";
import FabricDetails from "./FabricDetails";
import { getCustomGarmentCategoryForFabric, getCustomGarmentConfig } from "../customGarmentRoutes";

export default function FabricGrid({ categories = [] }) {
  const navigate = useNavigate();
  const [fabrics, setFabrics] = useState([]);
  const [selectedFabricId, setSelectedFabricId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);
  const selectedFabric = fabrics.find((fabric) => String(fabric.id) === String(selectedFabricId)) || fabrics[0] || null;
  const selectedCategory = getCustomGarmentCategoryForFabric(selectedFabric, categories);
  const selectedGarment = getCustomGarmentConfig(selectedCategory);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    api.get("v1/custom-product/fabric", { params: { page: 1, limit: 100 } })
      .then((response) => {
        if (!active) return;
        const rows = Array.isArray(response.data?.data) ? response.data.data : [];
        setFabrics(rows);
        setSelectedFabricId((currentId) => rows.some((fabric) => String(fabric.id) === String(currentId)) ? currentId : rows[0]?.id ?? null);
      })
      .catch((requestError) => {
        if (!active) return;
        setFabrics([]);
        setError(requestError.response?.data?.message || "Could not load custom fabrics.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [retryKey]);

  const customizeSelectedFabric = () => {
    if (!selectedFabric || !selectedCategory || !selectedGarment) return;
    navigate(`${ROUTES.CUSTOMIZER}/${selectedGarment.productId}`, {
      state: {
        selectedCustomFabricId: selectedFabric.id,
        customProductCategoryId: selectedCategory.id,
      },
    });
  };

  return (
    <section className="container-x pb-16 lg:pb-20">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#e7e3de] pb-4">
          <div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#808080]">Made-to-measure collection</p>
            <h2 className="mt-2 font-sans text-xl font-medium text-[#414141] sm:text-2xl">Choose Your Fabric</h2>
          </div>
          {!loading && !error && <span className="font-sans text-xs text-[#808080]">{fabrics.length} {fabrics.length === 1 ? "fabric" : "fabrics"}</span>}
        </div>
      </Reveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div>
          {loading ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-4">
              <div className="size-8 animate-spin rounded-full border-2 border-[#663f29] border-t-transparent" aria-hidden="true" />
              <p role="status" className="text-sm text-[#808080]">Loading custom fabrics...</p>
            </div>
          ) : error ? (
            <div className="py-16 text-center">
              <p role="alert" className="text-sm text-red-700">{error}</p>
              <button type="button" onClick={() => setRetryKey((value) => value + 1)} className="mt-3 text-sm font-medium text-[#663f29] underline underline-offset-4">Try again</button>
            </div>
          ) : fabrics.length === 0 ? (
            <p className="py-16 text-center font-sans text-sm text-[#808080]">No custom fabrics are available right now.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
              {fabrics.map((fabric, index) => (
                <Reveal key={fabric.id} delay={index * 35}>
                  <FabricCard
                    fabric={fabric}
                    active={String(selectedFabric?.id) === String(fabric.id)}
                    onSelect={() => setSelectedFabricId(fabric.id)}
                  />
                </Reveal>
              ))}
            </div>
          )}
        </div>

        {!loading && !error && selectedFabric && (
          <div className="lg:sticky lg:top-[80px] lg:self-start">
            <Reveal delay={150}>
              <FabricDetails
                fabric={selectedFabric}
                category={selectedCategory}
                canCustomize={!!selectedGarment}
                onCustomize={customizeSelectedFabric}
              />
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
