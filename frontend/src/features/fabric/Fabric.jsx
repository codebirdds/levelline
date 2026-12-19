import { useState } from "react";
import FabricHero from "./components/FabricHero";
import FabricCategories from "./components/FabricCategories";
import FabricGrid from "./components/FabricGrid";

export default function Fabric() {
  const [customCategories, setCustomCategories] = useState([]);

  return (
    <main className="bg-white">
      <FabricHero />
      <FabricCategories onCategoriesLoaded={setCustomCategories} />
      <FabricGrid categories={customCategories} />
    </main>
  );
}
