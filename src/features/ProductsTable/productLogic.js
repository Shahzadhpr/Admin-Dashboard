// Pure product logic: form validation and list filter/search.
// Kept free of React/DOM so it can be unit-tested with node:test
// (see productLogic.test.js).

export const isValidProduct = (product) =>
  product.title.trim().length >= 3 &&
  Number(product.price) > 0 &&
  Number.isInteger(Number(product.entity)) &&
  Number(product.entity) >= 0;

export const filterProducts = (products, search, statusFilter) => {
  const query = search.trim().toLowerCase();
  return products.filter((product) => {
    const matchesStatus =
      statusFilter === "ALL" ||
      (statusFilter === "PUBLISHED" ? product.isPublished : !product.isPublished);
    const matchesSearch = !query || product.title.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });
};
