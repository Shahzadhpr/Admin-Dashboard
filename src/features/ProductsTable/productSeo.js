// Pure product SEO logic: slug derivation, smart defaults and validation.
// Kept free of React/DOM so it can be unit-tested later. The panel only
// stores and edits this data; rendering meta tags/sitemap/schema is the
// storefront's job.

export const SEO_TITLE_MAX_LENGTH = 60;
export const META_DESCRIPTION_MAX_LENGTH = 160;

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const SLUG_PATTERN_MESSAGE =
  "اسلاگ فقط می‌تواند شامل حروف کوچک انگلیسی، عدد و خط تیره باشد و نباید با خط تیره شروع یا تمام شود.";

export const SLUG_DUPLICATE_MESSAGE =
  "این اسلاگ قبلاً برای محصول دیگری استفاده شده است؛ یک اسلاگ یکتا وارد کنید.";

export const emptySeo = () => ({
  slug: "",
  seoTitle: "",
  metaDescription: "",
  imageAlt: "",
  keyword: "",
});

const toLatinDigits = (value) =>
  value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });

/**
 * Derives a slug containing only [a-z0-9-]. Persian-only titles yield ""
 * (or "product-<digits>" when the title only contributes numbers), so
 * callers can fall back safely.
 */
export const slugify = (value) => {
  const slug = toLatinDigits(String(value ?? ""))
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "") // strip Latin diacritics
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");

  if (!slug) return "";
  return /[a-z]/.test(slug) ? slug : `product-${slug}`;
};

const truncateAtWord = (value, maxLength) => {
  const text = String(value ?? "").trim().replace(/\s+/g, " ");
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trim();
};

/** Smart defaults derived from the product title/description. */
export const seoDefaults = (product) => ({
  slug: slugify(product?.title),
  seoTitle: String(product?.title ?? "").trim(),
  metaDescription: truncateAtWord(
    product?.description,
    META_DESCRIPTION_MAX_LENGTH
  ),
  imageAlt: String(product?.title ?? "").trim(),
  keyword: "",
});

const takenSlugs = (products, selfId) =>
  new Set(
    (products ?? [])
      .filter((product) => product.id !== selfId)
      .map((product) => (product.seo?.slug ?? "").trim().toLowerCase())
      .filter(Boolean)
  );

/** Unique slug derived from the title, with a numeric suffix on collision. */
export const deriveUniqueSlug = (title, products, selfId) => {
  const base = slugify(title) || "product";
  const taken = takenSlugs(products, selfId);
  if (!taken.has(base)) return base;
  let suffix = 2;
  while (taken.has(`${base}-${suffix}`)) suffix += 1;
  return `${base}-${suffix}`;
};

/**
 * Validates the user-typed slug (pattern + uniqueness, excluding self).
 * An empty slug is fine: it is derived on save. Returns
 * { field: "slug", message } or null.
 */
export const validateProductSeo = (product, products) => {
  const slug = (product?.seo?.slug ?? "").trim();
  if (!slug) return null;
  if (!SLUG_PATTERN.test(slug)) {
    return { field: "slug", message: SLUG_PATTERN_MESSAGE };
  }
  if (takenSlugs(products, product.id).has(slug.toLowerCase())) {
    return { field: "slug", message: SLUG_DUPLICATE_MESSAGE };
  }
  return null;
};

/**
 * Returns the product with a complete `seo` object: empty fields are
 * filled from the smart defaults, everything is trimmed. Backward
 * compatible with stored products that have no `seo` yet.
 */
export const normalizeProductSeo = (product, products) => {
  const defaults = seoDefaults(product);
  const current = { ...emptySeo(), ...product.seo };
  const seo = Object.fromEntries(
    Object.entries(current).map(([key, value]) => [
      key,
      String(value ?? "").trim(),
    ])
  );

  if (!seo.slug) {
    seo.slug = deriveUniqueSlug(product.title, products, product.id);
  }
  if (!seo.seoTitle) seo.seoTitle = defaults.seoTitle;
  if (!seo.metaDescription) seo.metaDescription = defaults.metaDescription;
  if (!seo.imageAlt) seo.imageAlt = defaults.imageAlt;

  return { ...product, seo };
};
