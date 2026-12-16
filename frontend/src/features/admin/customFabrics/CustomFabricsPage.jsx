import { useCallback, useEffect, useState } from "react";
import api from "../../../api/axiosInstance";
import Modal from "../../../components/common/Modal";
import { formatCurrency } from "../../../utils/formatCurrency";

const EMPTY_FORM = { name: "", price: "", waistcoatPrice: "", trouserPrice: "", categoryIds: [], isCollar: false, image: null };

export default function CustomFabricsPage() {
  const [fabrics, setFabrics] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imagePreview, setImagePreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [fabricResponse, categoryResponse] = await Promise.all([
        api.get("v1/custom-product/fabric", { params: { page: 1, limit: 100 } }),
        api.get("v1/custom-product/category"),
      ]);
      setFabrics(fabricResponse.data?.data ?? []);
      setCategories(categoryResponse.data?.data ?? []);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load custom fabrics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setImagePreview("");
    setError("");
    setModalOpen(true);
  };

  const openEdit = (fabric) => {
    setEditing(fabric);
    setForm({
      name: fabric.name || "",
      price: String(fabric.price ?? ""),
      waistcoatPrice: fabric.waistcoat_price == null ? "" : String(fabric.waistcoat_price),
      trouserPrice: fabric.trouser_price == null ? "" : String(fabric.trouser_price),
      categoryIds: (fabric.category_id || []).map(String),
      isCollar: !!fabric.is_available_for_coller,
      image: null,
    });
    setImagePreview(fabric.image || "");
    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditing(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!form.categoryIds.length) {
      setError("Select at least one category.");
      return;
    }
    if (!editing && !form.image) {
      setError("Fabric image is required.");
      return;
    }

    const payload = new FormData();
    payload.append("name", form.name.trim());
    payload.append("price", form.price);
    payload.append("waistcoat_price", waistcoatCategorySelected ? form.waistcoatPrice : "");
    payload.append("trouser_price", trouserCategorySelected ? form.trouserPrice : "");
    payload.append("category_id", JSON.stringify(form.categoryIds.map(Number)));
    payload.append("is_available_for_coller", String(form.isCollar));
    if (form.image) payload.append("image", form.image);

    setSaving(true);
    setError("");
    try {
      if (editing) {
        await api.put(`v1/custom-product/fabric/${editing.id}`, payload, { headers: { "Content-Type": "multipart/form-data" } });
        setNotice("Fabric updated successfully.");
      } else {
        await api.post("v1/custom-product/fabric", payload, { headers: { "Content-Type": "multipart/form-data" } });
        setNotice("Fabric created successfully.");
      }
      setModalOpen(false);
      setEditing(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save fabric.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (fabric) => {
    if (!window.confirm(`Delete fabric “${fabric.name}”?`)) return;
    setError("");
    setNotice("");
    try {
      await api.delete(`v1/custom-product/fabric/${fabric.id}`);
      setFabrics((items) => items.filter((item) => item.id !== fabric.id));
      setNotice("Fabric deleted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete fabric.");
    }
  };

  const toggleCategory = (id) => {
    setForm((current) => ({
      ...current,
      categoryIds: current.categoryIds.includes(String(id))
        ? current.categoryIds.filter((value) => value !== String(id))
        : [...current.categoryIds, String(id)],
    }));
  };

  const waistcoatCategoryIds = categories
    .filter((item) => ["Customized Suit", "Customized Waist Coat"].includes(item.name))
    .map((item) => String(item.id));
  const waistcoatCategorySelected = form.categoryIds.some((id) => waistcoatCategoryIds.includes(id));
  const trouserCategoryIds = categories
    .filter((item) => item.name === "Customized Trousers")
    .map((item) => String(item.id));
  const trouserCategorySelected = form.categoryIds.some((id) => trouserCategoryIds.includes(id));

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-center gap-3">
        <div className="mr-auto">
          <h1 className="text-xl font-semibold text-ink">Custom Fabrics</h1>
          <p className="mt-1 text-sm text-muted">Manage fabric images, prices and category links.</p>
        </div>
        <button type="button" onClick={openCreate} className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark">+ Add Fabric</button>
      </header>

      {error && !modalOpen && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {notice && <p role="status" className="rounded-md bg-green-50 p-3 text-sm text-green-700">{notice}</p>}
      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        {loading ? <p className="p-8 text-center text-sm text-muted">Loading fabrics…</p> : (
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-border bg-bg text-xs uppercase text-muted">
              <tr><th className="px-4 py-3">Image</th><th className="px-4 py-3">Fabric</th><th className="px-4 py-3">Categories</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Waistcoat add-on</th><th className="px-4 py-3">Trouser add-on</th><th className="px-4 py-3">Collar</th><th className="px-4 py-3">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {fabrics.map((fabric) => (
                <tr key={fabric.id}>
                  <td className="px-4 py-3">{fabric.image ? <img src={fabric.image} alt={fabric.name} className="h-14 w-14 rounded border border-border object-cover" /> : <span className="text-xs text-muted">No image</span>}</td>
                  <td className="px-4 py-3 font-medium text-ink">{fabric.name}</td>
                  <td className="px-4 py-3 text-muted">{(fabric.categories || []).map((item) => item.name).join(", ") || "—"}</td>
                  <td className="px-4 py-3 text-ink">{formatCurrency(fabric.price)}</td>
                  <td className="px-4 py-3 text-ink">{fabric.waistcoat_price == null ? "—" : formatCurrency(fabric.waistcoat_price)}</td>
                  <td className="px-4 py-3 text-ink">{fabric.trouser_price == null ? "—" : formatCurrency(fabric.trouser_price)}</td>
                  <td className="px-4 py-3 text-muted">{fabric.is_available_for_coller ? "Yes" : "No"}</td>
                  <td className="px-4 py-3"><div className="flex gap-2"><button type="button" onClick={() => openEdit(fabric)} className="rounded border border-border px-3 py-1.5 hover:bg-hover">Edit</button><button type="button" onClick={() => remove(fabric)} className="rounded border border-red-200 px-3 py-1.5 text-red-700 hover:bg-red-50">Delete</button></div></td>
                </tr>
              ))}
              {!fabrics.length && <tr><td colSpan="8" className="px-4 py-8 text-center text-muted">No custom fabrics yet.</td></tr>}
            </tbody>
          </table>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={editing ? "Edit Custom Fabric" : "Add Custom Fabric"}
        footer={<><button type="button" onClick={closeModal} disabled={saving} className="rounded-md border border-border px-4 py-2 text-sm disabled:opacity-60">Cancel</button><button form="custom-fabric-form" type="submit" disabled={saving} className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Saving…" : editing ? "Update Fabric" : "Create Fabric"}</button></>}
      >
        <form id="custom-fabric-form" onSubmit={submit} className="space-y-4">
          {error && modalOpen && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <label className="block"><span className="mb-1 block text-xs font-medium text-muted">Fabric name</span><input required maxLength={150} value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} className="w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-brand" /></label>
          <label className="block"><span className="mb-1 block text-xs font-medium text-muted">Price</span><input required type="number" min="0" step="0.01" value={form.price} onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))} className="w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-brand" /></label>
          {waistcoatCategorySelected && <label className="block"><span className="mb-1 block text-xs font-medium text-muted">Waistcoat add-on price</span><input type="number" min="0" step="0.01" value={form.waistcoatPrice} onChange={(event) => setForm((current) => ({ ...current, waistcoatPrice: event.target.value }))} className="w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-brand" /></label>}
          {trouserCategorySelected && <label className="block"><span className="mb-1 block text-xs font-medium text-muted">Trouser add-on price</span><input type="number" min="0" step="0.01" value={form.trouserPrice} onChange={(event) => setForm((current) => ({ ...current, trouserPrice: event.target.value }))} className="w-full rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-brand" /></label>}
          <fieldset className="space-y-2"><legend className="mb-1 text-xs font-medium text-muted">Categories (select one or more)</legend>{categories.map((item) => <label key={item.id} className="flex items-center gap-2 text-sm text-ink"><input type="checkbox" checked={form.categoryIds.includes(String(item.id))} onChange={() => toggleCategory(item.id)} />{item.name}</label>)}{!categories.length && <p className="text-xs text-red-700">Create a custom category before adding fabrics.</p>}</fieldset>
          <label className="flex items-center gap-2 text-sm text-ink"><input type="checkbox" checked={form.isCollar} onChange={(event) => setForm((current) => ({ ...current, isCollar: event.target.checked }))} />Available for collar</label>
          <label className="block"><span className="mb-1 block text-xs font-medium text-muted">Fabric image {editing ? "(choose a new image to replace the current one)" : "(required)"}</span><input type="file" accept="image/png,image/jpeg,image/webp" required={!editing} onChange={(event) => { const file = event.target.files?.[0] || null; setForm((current) => ({ ...current, image: file })); if (file) setImagePreview(URL.createObjectURL(file)); }} className="w-full text-sm file:mr-3 file:rounded file:border-0 file:bg-brand file:px-3 file:py-1 file:text-xs file:font-semibold file:text-white" />{imagePreview && <img src={imagePreview} alt="Fabric preview" className="mt-3 h-32 w-32 rounded border border-border object-cover" />}</label>
        </form>
      </Modal>
    </section>
  );
}
