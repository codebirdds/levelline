import { processFabricPixels } from "./fabricRender.js";

self.addEventListener("message", async (event) => {
  const { id, payload } = event.data || {};
  try {
    const result = await processFabricPixels(payload);
    self.postMessage({ id, ...result });
  } catch (error) {
    self.postMessage({ id, error: error?.message || "Fabric rendering failed in worker." });
  }
});
