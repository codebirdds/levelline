import { useCallback, useEffect, useState } from "react";
import api from "../../../api/axiosInstance";
import { formatCurrency } from "../../../utils/formatCurrency";

export default function CustomProductCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("v1/custom-product/category");
      const rows = response.data?.data ?? [];
      setCategories(rows);
      setPrices(Object.fromEntries(rows.map((row) => [row.id, String(row.price)])));
    } catch (err) {
      setError(err.response?.data?.message || "Could not load custom product categories.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const save = async (category) => {
    const price = Number(prices[category.id]);
    if (!Number.isFinite(price) || price < 0 || prices[category.id] === "") {
      setError("Enter a valid price of zero or more.");
      return;
    }
    setSavingId(category.id);
    setError("");
    setNotice("");
    try {
      const response = await api.put(`v1/custom-product/category/${category.id}`, { price });
      const updated = response.data?.data;
      setCategories((items) => items.map((item) => item.id === category.id ? (updated || { ...item, price }) : item));
      setPrices((items) => ({ ...items, [category.id]: String(updated?.price ?? price) }));
      setNotice(`${category.name} price updated.`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update category price.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <section className="space-y-5">
      <header>
        <h1 className="text-xl font-semibold text-ink">Custom product categories</h1>
        <p className="mt-1 text-sm text-muted">Manage category details and base prices used by the customizer.</p>
      </header>
      {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {notice && <p role="status" className="rounded-md bg-green-50 p-3 text-sm text-green-700">{notice}</p>}
      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        {loading ? <p className="p-8 text-center text-sm text-muted">Loading categories…</p> : (
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="border-b border-border bg-bg text-xs uppercase text-muted">
              <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Description</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Action</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {categories.map((category) => (
                <tr key={category.id}>
                  <td className="px-4 py-4 font-medium text-ink">{category.name}</td>
                  <td className="max-w-md px-4 py-4 text-muted">{category.description}</td>
                  <td className="px-4 py-4">
                    <label className="sr-only" htmlFor={`category-price-${category.id}`}>Price for {category.name}</label>
                    <input id={`category-price-${category.id}`} type="number" min="0" step="0.01" value={prices[category.id] ?? ""} onChange={(event) => setPrices((items) => ({ ...items, [category.id]: event.target.value }))} className="w-36 rounded-md border border-border bg-white px-3 py-2 text-ink" />
                    <span className="ml-2 text-xs text-muted">{formatCurrency(category.price)}</span>
                  </td>
                  <td className="px-4 py-4"><button type="button" onClick={() => save(category)} disabled={savingId === category.id} className="rounded-md bg-brand px-3 py-2 font-medium text-white hover:bg-brand-dark disabled:opacity-60">{savingId === category.id ? "Saving…" : "Save price"}</button></td>
                </tr>
              ))}
              {!categories.length && <tr><td colSpan="4" className="px-4 py-8 text-center text-muted">No custom product categories found.</td></tr>}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
