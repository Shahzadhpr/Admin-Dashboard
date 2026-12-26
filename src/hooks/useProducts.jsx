import { useCallback, useState } from "react";
import useApiResource from "./useApiResource";
import { productsApi } from "../services/api";
import { asList, toProduct } from "../services/mappers";
import {
  loadProductExtras,
  saveProductExtras,
} from "../features/ProductsTable/productExtras";

// Products from the real API, merged with client-side image/SEO extras.
function useProducts() {
  const [extras, setExtras] = useState(loadProductExtras);

  const load = useCallback(async () => {
    const currentExtras = loadProductExtras();
    return asList(await productsApi.list()).map((record) =>
      toProduct(record, currentExtras[record.id])
    );
  }, []);

  const resource = useApiResource(load);

  // Persist image/SEO for one product; returns false if storage is full.
  const saveExtras = useCallback((id, product) => {
    const next = {
      ...loadProductExtras(),
      [id]: { img: product.img, seo: product.seo },
    };
    if (!saveProductExtras(next)) return false;
    setExtras(next);
    return true;
  }, []);

  const removeExtras = useCallback((id) => {
    const next = { ...loadProductExtras() };
    delete next[id];
    saveProductExtras(next);
    setExtras(next);
  }, []);

  return { ...resource, extras, saveExtras, removeExtras };
}

export default useProducts;
