// The products API has no image/SEO fields, so those stay client-side
// in localStorage keyed by the server product id. Everything else
// (title, price, stock, published, description) is real API data.
const KEY = "dashboard-product-extras-v1";

export function loadProductExtras() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
}

export function saveProductExtras(extras) {
  try {
    localStorage.setItem(KEY, JSON.stringify(extras));
    return true;
  } catch {
    return false;
  }
}
