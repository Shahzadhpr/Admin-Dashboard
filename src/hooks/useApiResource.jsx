import { useCallback, useEffect, useState } from "react";

// Load a list from the real API. No silent sample-data fallback:
// failures surface as a Persian error state with retry.
function useApiResource(load) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setData(await load());
    } catch (err) {
      setError(err.message || "دریافت اطلاعات از سرور ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }, [load]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const result = await load();
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) setError(err.message || "دریافت اطلاعات از سرور ناموفق بود.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [load]);

  return { data, setData, loading, error, reload };
}

export default useApiResource;
