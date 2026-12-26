// Real backend (ReactJs-Cms on Liara). Override with VITE_API_BASE_URL
// in a local .env file; see .env.example. The API has no auth and only
// exposes /users and /products — tickets/comments stay local for now.
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? "https://react-js-cms.iran.liara.run/api"
).replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options,
    });
  } catch {
    throw new ApiError("ارتباط با سرور برقرار نشد؛ اینترنت را بررسی و دوباره تلاش کنید.");
  }

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const detail =
      (data && typeof data === "object" && (data.message || data.error)) || "";
    throw new ApiError(
      detail
        ? `سرور خطا برگرداند: ${detail}`
        : `سرور خطا برگرداند (کد ${response.status.toLocaleString("fa-IR")}).`,
      response.status
    );
  }
  return data;
}

// Short-lived GET cache so Home, search and the section pages mounting
// together share one request instead of firing duplicates.
const cache = new Map();
const CACHE_MS = 15_000;

function cachedGet(path) {
  const hit = cache.get(path);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.promise;
  const promise = request(path).catch((error) => {
    cache.delete(path);
    throw error;
  });
  cache.set(path, { at: Date.now(), promise });
  return promise;
}

function resource(name) {
  const path = `/${name}`;
  return {
    list: () => cachedGet(path),
    async create(body) {
      cache.delete(path);
      return request(path, { method: "POST", body: JSON.stringify(body) });
    },
    async update(id, body) {
      cache.delete(path);
      return request(`${path}/${id}`, { method: "PUT", body: JSON.stringify(body) });
    },
    async remove(id) {
      cache.delete(path);
      return request(`${path}/${id}`, { method: "DELETE" });
    },
  };
}

export const usersApi = resource("users");
export const productsApi = resource("products");
export { API_BASE_URL };
