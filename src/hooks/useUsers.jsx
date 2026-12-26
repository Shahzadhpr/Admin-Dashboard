import { useCallback, useState } from "react";
import useApiResource from "./useApiResource";
import { usersApi } from "../services/api";
import { asList, toUser } from "../services/mappers";
import {
  loadSampleRecords,
  mergeSampleRecords,
  saveSampleRecords,
} from "../services/mergeSamples";
import { sampleUsers } from "../data/users";

const SAMPLES_KEY = "dashboard-sample-users-v1";

// Sample users merged with real API users; same rules as useProducts.
function useUsers() {
  const [apiError, setApiError] = useState("");

  const load = useCallback(async () => {
    const samples = loadSampleRecords(SAMPLES_KEY, sampleUsers);
    try {
      const apiUsers = asList(await usersApi.list()).map(toUser);
      setApiError("");
      return mergeSampleRecords(apiUsers, samples, (u) => u.email || u.userName);
    } catch (err) {
      setApiError(err.message || "دریافت کاربران از سرور ناموفق بود.");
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

  return { ...resource, setData, error: apiError };
}

export default useUsers;
