import { Link } from "react-router-dom";
import GarmentCanvas from "../components/GarmentCanvas.jsx";
import { btnCls, btnGold } from "../ui/controls";
import { formatCurrency } from "../../../utils/formatCurrency";
import { resolveGarment } from "../engine/configurationResolver.js";
import { getDraft, listProducts } from "../storage/productStorage.js";

export default function CustomizerProducts() {
  const products = listProducts();

  return (
    <div className="rounded-lg bg-ink p-4 font-sans text-cream sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="mr-auto">
          <h1 className="text-lg font-medium">Customizer seed templates</h1>
          <p className="mt-1 max-w-2xl text-sm text-subtle">
            Templates load directly from <code>frontend/src/features/customizer/storage/seedData.js</code>.
            To change one, edit that file, rebuild the frontend, and upload the new <code>dist</code> contents.
          </p>
        </div>
        <Link to="/customize" target="_blank" rel="noreferrer" className={btnCls}>Open storefront</Link>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => {
          const template = getDraft(product.id);
          const nodes = template
            ? resolveGarment(template, {}).nodes.filter((node) => (node.view || "front") === "front")
            : [];

          return (
            <li key={product.id} className="flex gap-4 rounded-sm border border-ink-4 bg-ink-2 p-3">
              <div className="w-24 shrink-0 rounded-sm bg-cream/90 p-1">
                {template && nodes.length > 0
                  ? <GarmentCanvas canvas={template.canvas} nodes={nodes} className="w-full" />
                  : <div className="aspect-[5/7]" />}
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="truncate text-sm font-semibold">{product.name}</p>
                <p className="text-xs text-subtle">{product.category} / {formatCurrency(product.basePrice)}</p>
                <p className="mt-1 text-xs text-subtle">Loaded from seed data</p>
                <Link to={`/customize/${product.id}`} target="_blank" rel="noreferrer" className={`${btnGold} mt-auto self-start`}>
                  Preview
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
