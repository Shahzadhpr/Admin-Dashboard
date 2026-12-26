// Product main-image helpers: validation + in-browser compression.
// Until a backend exists the compressed image is stored as a data URL in
// the product's existing `img` field (localStorage), so no model change
// is needed when real uploads arrive later.

import { PRODUCT_IMG } from "../../assets/defaultProductImage.js";

// Sentinel stored in product data / localStorage for "no custom image";
// renderers resolve it to the optimized embedded WebP via resolveProductImg,
// so stored data stays small and existing records keep working.
export const DEFAULT_PRODUCT_IMG = "/images/product-img.png";

export const resolveProductImg = (img) =>
  !img || img === DEFAULT_PRODUCT_IMG ? PRODUCT_IMG : img;

export const MAX_PRODUCT_IMAGE_FILE_SIZE = 5 * 1024 * 1024; // 5 MB, before compression

// Rough cap for the stored data URL so a few custom images cannot fill
// the ~5 MB localStorage quota on their own.
const MAX_STORED_DATA_URL_LENGTH = 350_000;

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const ACCEPTED_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

export const PRODUCT_IMAGE_ACCEPT = ACCEPTED_IMAGE_TYPES.join(",");

export const STORAGE_FULL_MESSAGE =
  "فضای ذخیره‌سازی مرورگر پر است و تغییرات ذخیره نشد؛ یک عکس کوچک‌تر انتخاب کنید یا چند محصول را حذف کنید.";

export const isCustomProductImage = (img) =>
  Boolean(img) && img !== DEFAULT_PRODUCT_IMG;

/** Returns a Persian field error, or null when the file is acceptable. */
export const validateProductImageFile = (file) => {
  if (!file) return null;

  const name = (file.name ?? "").toLowerCase();
  const hasAcceptedType = ACCEPTED_IMAGE_TYPES.includes(file.type);
  const hasAcceptedExtension = ACCEPTED_IMAGE_EXTENSIONS.some((ext) =>
    name.endsWith(ext)
  );
  if (!hasAcceptedType && !hasAcceptedExtension) {
    return "فقط فایل عکس با قالب JPG، PNG، WebP یا GIF قابل قبول است.";
  }

  if (!file.size) {
    return "فایل انتخاب‌شده خالی است؛ یک عکس معتبر انتخاب کنید.";
  }

  if (file.size > MAX_PRODUCT_IMAGE_FILE_SIZE) {
    const maxMb = (MAX_PRODUCT_IMAGE_FILE_SIZE / (1024 * 1024)).toLocaleString("fa-IR");
    return `حجم عکس نباید بیشتر از ${maxMb} مگابایت باشد.`;
  }

  return null;
};

const loadImageElement = (file) =>
  new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("خواندن عکس ممکن نشد؛ یک فایل عکس معتبر انتخاب کنید."));
    };
    image.src = objectUrl;
  });

const renderToDataUrl = (image, maxDimension, quality) => {
  const scale = Math.min(
    1,
    maxDimension / Math.max(image.naturalWidth, image.naturalHeight)
  );
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));

  const context = canvas.getContext("2d");
  // White background so transparent PNG/GIF pixels do not turn black in JPEG.
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  const webp = canvas.toDataURL("image/webp", quality);
  return webp.startsWith("data:image/webp")
    ? webp
    : canvas.toDataURL("image/jpeg", quality);
};

/**
 * Compresses the file in the browser (canvas) and resolves with a data URL.
 * Steps down in size/quality until the result fits the storage cap.
 */
export const compressProductImage = async (file) => {
  const image = await loadImageElement(file);
  const steps = [
    [800, 0.82],
    [640, 0.75],
    [480, 0.68],
  ];

  let dataUrl = "";
  for (const [maxDimension, quality] of steps) {
    dataUrl = renderToDataUrl(image, maxDimension, quality);
    if (dataUrl.length <= MAX_STORED_DATA_URL_LENGTH) break;
  }
  return dataUrl;
};
