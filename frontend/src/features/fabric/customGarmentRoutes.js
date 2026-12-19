const CATEGORY_CONFIG = {
  "customized suit": {
    productId: "custom-suit",
    label: "Suits",
    image: "/customizer/custom-suit.jpeg",
  },
  "customized trousers": {
    productId: "custom-trousers",
    label: "Trousers",
    image: "/customizer/custom-trouser.jpeg",
  },
  "customized shirts": {
    productId: "real-front-shirt",
    label: "Shirts",
    image: "/customizer/real-shirt.jpeg",
  },
};

const normalize = (value) => String(value || "").trim().toLowerCase();

export const getCustomGarmentConfig = (category) =>
  CATEGORY_CONFIG[normalize(category?.name)] || null;

export const getSupportedCustomCategories = (categories) =>
  (Array.isArray(categories) ? categories : []).filter(getCustomGarmentConfig);

export const getCustomGarmentCategoryForFabric = (fabric, categories = []) => {
  const linkedCategories = Array.isArray(fabric?.categories) && fabric.categories.length
    ? fabric.categories
    : categories.filter((category) =>
        (fabric?.category_id || []).some((id) => Number(id) === Number(category.id))
      );

  return linkedCategories.find(getCustomGarmentConfig) || null;
};
