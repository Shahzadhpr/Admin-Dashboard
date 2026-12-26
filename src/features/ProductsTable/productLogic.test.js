// Unit tests for the pure product logic (validation, filter/search,
// SEO slug, image helpers). Run with `npm test` (Node built-in runner,
// no extra dependency).
import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { filterProducts, isValidProduct } from "./productLogic.js";
import {
  deriveUniqueSlug,
  normalizeProductSeo,
  slugify,
  validateProductSeo,
} from "./productSeo.js";
import {
  DEFAULT_PRODUCT_IMG,
  isCustomProductImage,
  resolveProductImg,
  validateProductImageFile,
} from "./productImage.js";

describe("isValidProduct", () => {
  const valid = { title: "کفش ورزشی", price: "250000", entity: "10" };

  test("accepts a complete product", () => {
    assert.equal(isValidProduct(valid), true);
  });

  test("rejects a short or blank title", () => {
    assert.equal(isValidProduct({ ...valid, title: "ab" }), false);
    assert.equal(isValidProduct({ ...valid, title: "   " }), false);
  });

  test("rejects zero, negative and non-numeric prices", () => {
    assert.equal(isValidProduct({ ...valid, price: "0" }), false);
    assert.equal(isValidProduct({ ...valid, price: "-5" }), false);
    assert.equal(isValidProduct({ ...valid, price: "" }), false);
  });

  test("rejects negative and fractional stock, allows zero stock", () => {
    assert.equal(isValidProduct({ ...valid, entity: "-1" }), false);
    assert.equal(isValidProduct({ ...valid, entity: "1.5" }), false);
    assert.equal(isValidProduct({ ...valid, entity: "0" }), true);
  });
});

describe("filterProducts", () => {
  const products = [
    { id: 1, title: "Red Shoes", isPublished: true },
    { id: 2, title: "blue hat", isPublished: false },
    { id: 3, title: "Red Bag", isPublished: false },
  ];

  test("ALL with no search returns everything", () => {
    assert.equal(filterProducts(products, "", "ALL").length, 3);
  });

  test("search is case-insensitive and trims whitespace", () => {
    assert.deepEqual(
      filterProducts(products, "  red ", "ALL").map((p) => p.id),
      [1, 3]
    );
  });

  test("status filter splits published and unpublished", () => {
    assert.deepEqual(
      filterProducts(products, "", "PUBLISHED").map((p) => p.id),
      [1]
    );
    assert.deepEqual(
      filterProducts(products, "", "UNPUBLISHED").map((p) => p.id),
      [2, 3]
    );
  });

  test("search and status combine", () => {
    assert.deepEqual(
      filterProducts(products, "red", "UNPUBLISHED").map((p) => p.id),
      [3]
    );
  });
});

describe("slugify / SEO", () => {
  test("slugifies Latin titles", () => {
    assert.equal(slugify("Red Shoes 2024!"), "red-shoes-2024");
  });

  test("Persian-only titles yield an empty slug, digits are kept", () => {
    assert.equal(slugify("کفش ورزشی"), "");
    assert.equal(slugify("مدل ۱۲۳"), "product-123");
  });

  test("deriveUniqueSlug suffixes on collision and falls back", () => {
    const existing = [{ id: 1, seo: { slug: "red-shoes" } }];
    assert.equal(deriveUniqueSlug("Red Shoes", existing, 2), "red-shoes-2");
    assert.equal(deriveUniqueSlug("کفش", [], 2), "product");
  });

  test("validateProductSeo rejects bad pattern and duplicates", () => {
    assert.equal(validateProductSeo({ id: 1, seo: { slug: "" } }, []), null);
    assert.equal(
      validateProductSeo({ id: 1, seo: { slug: "Bad Slug!" } }, [])?.field,
      "slug"
    );
    const others = [{ id: 2, seo: { slug: "taken" } }];
    assert.equal(
      validateProductSeo({ id: 1, seo: { slug: "taken" } }, others)?.field,
      "slug"
    );
    // Editing the same product keeps its own slug valid.
    assert.equal(
      validateProductSeo({ id: 2, seo: { slug: "taken" } }, others),
      null
    );
  });

  test("normalizeProductSeo fills smart defaults", () => {
    const product = normalizeProductSeo(
      { id: 1, title: "Red Shoes", description: "Nice shoes", seo: {} },
      []
    );
    assert.equal(product.seo.slug, "red-shoes");
    assert.equal(product.seo.seoTitle, "Red Shoes");
    assert.equal(product.seo.imageAlt, "Red Shoes");
  });
});

describe("product image helpers", () => {
  test("resolveProductImg falls back to the embedded default", () => {
    assert.match(resolveProductImg(""), /^data:image\//);
    assert.match(resolveProductImg(DEFAULT_PRODUCT_IMG), /^data:image\//);
    assert.equal(resolveProductImg("data:image/png;base64,x"), "data:image/png;base64,x");
  });

  test("isCustomProductImage distinguishes uploads from the default", () => {
    assert.equal(isCustomProductImage(DEFAULT_PRODUCT_IMG), false);
    assert.equal(isCustomProductImage(""), false);
    assert.equal(isCustomProductImage("data:image/png;base64,x"), true);
  });

  test("validateProductImageFile checks type, emptiness and size", () => {
    assert.equal(validateProductImageFile(null), null);
    assert.equal(
      validateProductImageFile({ name: "a.png", type: "image/png", size: 1024 }),
      null
    );
    assert.match(
      validateProductImageFile({ name: "a.txt", type: "text/plain", size: 1024 }),
      /فقط فایل عکس/
    );
    assert.match(
      validateProductImageFile({ name: "a.png", type: "image/png", size: 0 }),
      /خالی/
    );
    assert.match(
      validateProductImageFile({
        name: "a.png",
        type: "image/png",
        size: 6 * 1024 * 1024,
      }),
      /مگابایت/
    );
  });
});
