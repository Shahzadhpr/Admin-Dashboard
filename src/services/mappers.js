// Map between API records and the shapes the UI already renders.
// The API is the source of truth for these fields; anything the API
// does not have (product image/SEO) is kept client-side by the pages.

export function toUser(record) {
  const firstname = record.firstname ?? "";
  const lastname = record.lastname ?? "";
  return {
    id: record.id,
    firstname,
    lastname,
    fullName: `${firstname} ${lastname}`.trim() || record.username || "—",
    userName: record.username ?? "",
    email: record.email ?? "",
    age: record.age ?? "",
    city: record.city ?? "",
    profile: "/images/profile-avatar-user.jpg",
  };
}

export function fromUser(user) {
  return {
    firstname: user.firstname.trim(),
    lastname: user.lastname.trim(),
    username: user.userName.trim(),
    email: user.email.trim(),
    age: Number(user.age),
    city: user.city.trim(),
  };
}

export function toProduct(record, extras = {}) {
  return {
    id: record.id,
    title: record.title ?? "",
    description: record.description ?? "",
    price: Number(record.price) || 0,
    entity: Number(record.entity) || 0,
    isPublished: Boolean(record.isPublished),
    img: extras.img,
    seo: extras.seo,
  };
}

export function fromProduct(product) {
  return {
    title: product.title.trim(),
    price: Number(product.price),
    isPublished: Boolean(product.isPublished),
    description: product.description?.trim() ?? "",
    entity: Number(product.entity),
  };
}

// List endpoints may return a bare array or wrap it ({ data: [...] }).
export function asList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.result)) return data.result;
  return [];
}

// Create/update may return the record, wrap it, or just a message.
export function asRecord(data) {
  if (data && typeof data === "object") {
    if (data.id !== undefined) return data;
    if (data.data?.id !== undefined) return data.data;
    if (data.result?.id !== undefined) return data.result;
  }
  return null;
}
