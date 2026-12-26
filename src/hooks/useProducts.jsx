import { useCallback, useState } from "react";
import useApiResource from "./useApiResource";
import { productsApi } from "../services/api";
import { asList, toProduct } from "../services/mappers";
import {
  loadSampleRecords,
  mergeSampleRecords,
  saveSampleRecords,
} from "../services/mergeSamples";
import { sampleProducts } from "../data/products";
import {
  loadProductExtras,
  saveProductExtras,
} from "../features/ProductsTable/productExtras";

const SAMPLES_KEY = "dashboard-sample-products-v1";

// Sample catalog merged with real API products: the section never looks
// empty, real records still come from (and go to) the API, and sample
// records stay local. If the API fails, samples show with a warning.
function useProducts() {
  const [extras, setExtras] = useState(loadProductExtras);
  const [apiError, setApiError] = useState("");

  const load = useCallback(async () => {
    const samples = loadSampleRecords(SAMPLES_KEY, sampleProducts);
    try {
      const currentExtras = loadProductExtras();
      const apiProducts = asList(await productsApi.list()).map((record) =>
        toProduct(record, currentExtras[record.id])
      );
      setApiError("");
      return mergeSampleRecords(apiProducts, samples, (p) => p.title);
    } catch (err) {
      setApiError(err.message || "دریافت محصولات از سرور ناموفق بود.");
      return samples;
    }
  }, []);

  const resource = useApiResource(load);

  const setData = useCallback(
    (updater) => {
      resource.setData((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        saveSampleRecords(SAMPLES_KEY, next);
        return next;
      });
    },
    [resource]
  );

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

  return { ...resource, setData, error: apiError, extras, saveExtras, removeExtras };
}

export default useProducts;
