import { useEffect, useId, useRef, useState } from "react";
import { BiChevronDown, BiImageAdd, BiTrashAlt } from "react-icons/bi";
import {
  DEFAULT_PRODUCT_IMG,
  PRODUCT_IMAGE_ACCEPT,
  compressProductImage,
  isCustomProductImage,
  resolveProductImg,
  validateProductImageFile,
} from "../productImage";
import {
  META_DESCRIPTION_MAX_LENGTH,
  SEO_TITLE_MAX_LENGTH,
  SLUG_PATTERN,
  SLUG_PATTERN_MESSAGE,
  emptySeo,
  seoDefaults,
} from "../productSeo";
import { PRODUCT_IMG } from "../../../assets/defaultProductImage";
import SafeImage from "../../../components/common/SafeImage";

const AddPruductFildes = ({ newProduct, onChange, errors = {}, onClearError }) => {
  const [imageError, setImageError] = useState("");
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [isSeoOpen, setIsSeoOpen] = useState(false);

  // A slug error from the submit handler must be visible, not hidden
  // inside the collapsed SEO section.
  useEffect(() => {
    if (errors.slug) setIsSeoOpen(true);
  }, [errors.slug]);
  const fileInputRef = useRef(null);
  const fileInputId = useId();

  // Latest product, so an async image compression does not overwrite
  // fields the user typed while the image was being processed.
  const productRef = useRef(newProduct);
  productRef.current = newProduct;

  const fields = [
    { label: "عنوان محصول", key: "title", type: "text", placeholder: "عنوان محصول را وارد کنید..." },
    { label: "وضعیت انتشار", key: "isPublished", type: "select" },
    { label: "تعداد موجودی", key: "entity", type: "number", placeholder: "تعداد موجودی را وارد کنید..." },
    { label: "قیمت محصول", key: "price", type: "number", placeholder: "قیمت محصول را وارد کنید..." },
    { label: "توضیحات محصول", key: "description", type: "textarea", placeholder: "توضیحات محصول را وارد کنید..." },
  ];

  const onChangeHandler = (key, value) => {
    onChange({
      ...newProduct,
      [key]: key === "price" || key === "entity" ? Number(value) : value,
    });
  };

  const clearImageErrors = () => {
    setImageError("");
    onClearError?.("img");
  };

  const onImageFileChange = async (event) => {
    const file = event.target.files?.[0];
    // Allow selecting the same file again after a remove/replace.
    event.target.value = "";
    if (!file) return;

    const validationError = validateProductImageFile(file);
    if (validationError) {
      setImageError(validationError);
      return;
    }

    setIsProcessingImage(true);
    try {
      const dataUrl = await compressProductImage(file);
      clearImageErrors();
      onChange({ ...productRef.current, img: dataUrl });
    } catch (error) {
      setImageError(error.message);
    } finally {
      setIsProcessingImage(false);
    }
  };

  const removeImage = () => {
    clearImageErrors();
    onChange({ ...newProduct, img: DEFAULT_PRODUCT_IMG });
  };

  const inputClass =
    "mt-2 block w-full h-11 rounded-lg border primary-border-color bg-zinc-50 px-3 text-sm text-zinc-800 shadow-sm outline-none transition-all duration-200 placeholder:text-zinc-400 hover:border-zinc-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10";

  const hasCustomImage = isCustomProductImage(newProduct.img);
  const visibleImageError = imageError || errors.img;
  const maxImageMb = (5).toLocaleString("fa-IR");

  const seo = { ...emptySeo(), ...newProduct.seo };
  const defaults = seoDefaults(newProduct);

  const onSeoChange = (key, value) => {
    if (key === "slug") onClearError?.("slug");
    onChange({ ...newProduct, seo: { ...seo, [key]: value } });
  };

  const slugPatternError =
    seo.slug.trim() && !SLUG_PATTERN.test(seo.slug.trim())
      ? SLUG_PATTERN_MESSAGE
      : "";
  const visibleSlugError = errors.slug || slugPatternError;

  const charCounter = (value, maxLength) => {
    const length = value.length;
    const colorClass =
      length > maxLength
        ? "text-red-500"
        : length >= maxLength * 0.9
          ? "text-amber-600"
          : "text-zinc-400";
    return (
      <span className={`text-xs ${colorClass}`}>
        {length.toLocaleString("fa-IR")} / {maxLength.toLocaleString("fa-IR")}{" "}
        نویسه
      </span>
    );
  };

  const seoLabelClass = "text-sm font-medium text-zinc-700 select-none";
  const seoHintClass = "mt-2 text-xs leading-5 text-zinc-500";

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div className="md:col-span-2">
        <label
          htmlFor={fileInputId}
          className="text-sm font-medium text-zinc-700 select-none"
        >
          عکس محصول
        </label>

        <div className="mt-2 flex flex-wrap items-center gap-4">
          <SafeImage
            src={resolveProductImg(newProduct.img)}
            fallbackSrc={PRODUCT_IMG}
            alt={
              newProduct.title
                ? `عکس ${newProduct.title}`
                : "پیش‌نمایش عکس محصول"
            }
            width={112}
            height={112}
            loading="eager"
            frameClassName="size-28 rounded-lg border primary-border-color"
          />

          <div className="flex min-w-44 flex-1 flex-col items-start gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isProcessingImage}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-10 items-center gap-2 rounded-lg border primary-border-color bg-zinc-50 px-3 text-sm font-medium text-zinc-700 transition-all duration-200 hover:border-teal-500 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                <BiImageAdd className="text-lg" aria-hidden="true" />
                {isProcessingImage
                  ? "در حال پردازش عکس..."
                  : hasCustomImage
                    ? "تعویض عکس"
                    : "افزودن عکس"}
              </button>

              {hasCustomImage && (
                <button
                  type="button"
                  disabled={isProcessingImage}
                  onClick={removeImage}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 text-sm font-medium text-red-600 transition-all duration-200 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  <BiTrashAlt className="text-lg" aria-hidden="true" />
                  حذف عکس
                </button>
              )}
            </div>

            <p className="text-xs leading-5 text-zinc-500">
              یک عکس اصلی؛ قالب JPG، PNG، WebP یا GIF و حداکثر {maxImageMb}{" "}
              مگابایت. عکس خودکار فشرده می‌شود.
              {!hasCustomImage && " در صورت افزوده‌نشدن، عکس پیش‌فرض نمایش داده می‌شود."}
            </p>
          </div>
        </div>

        <input
          ref={fileInputRef}
          id={fileInputId}
          type="file"
          accept={PRODUCT_IMAGE_ACCEPT}
          className="hidden"
          onChange={onImageFileChange}
        />

        {visibleImageError && (
          <p role="alert" className="mt-2 text-sm text-red-500">
            {visibleImageError}
          </p>
        )}
      </div>

      {fields.map((field) => (
        <div
          key={field.key}
          className={field.type === "textarea" ? "md:col-span-2" : ""}
        >
          <label className="text-sm font-medium text-zinc-700 select-none">
            {field.label}
          </label>

          {field.type === "textarea" ? (
            <textarea
              placeholder={field.placeholder}
              className={`${inputClass} min-h-[150px] resize-none py-3`}
              value={newProduct[field.key]}
              onChange={(event) => {onChangeHandler(field.key, event.target.value)}}
            />
          ) : field.type === "select" ? (
            <select
              className={`${inputClass} cursor-pointer`}
              value={String(Boolean(newProduct.isPublished))}
              onChange={(event) => onChangeHandler("isPublished", event.target.value === "true")}
            >
              <option value="true">فعال</option>
              <option value="false">غیرفعال</option>
            </select>
          ) : (
            <input
              type={field.type}
              placeholder={field.placeholder}
              className={inputClass}
              value={newProduct[field.key]}
              onChange={(event) => {onChangeHandler(field.key, event.target.value)}}
            />
          )}
        </div>
      ))}

      <section className="rounded-lg border primary-border-color md:col-span-2">
        <button
          type="button"
          aria-expanded={isSeoOpen}
          onClick={() => setIsSeoOpen((open) => !open)}
          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-start cursor-pointer"
        >
          <span className="text-sm font-bold text-zinc-800">
            سئو <span className="font-normal text-zinc-500">(اختیاری)</span>
          </span>
          <BiChevronDown
            aria-hidden="true"
            className={`text-xl text-zinc-500 transition-transform duration-200 ${isSeoOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isSeoOpen && (
          <div className="grid grid-cols-1 gap-5 border-t primary-border-color px-4 py-5 md:grid-cols-2">
            <div>
              <label className={seoLabelClass}>اسلاگ (نشانی محصول)</label>
              <input
                type="text"
                dir="ltr"
                placeholder={defaults.slug || "product-name"}
                className={`${inputClass} text-start`}
                value={seo.slug}
                onChange={(event) => onSeoChange("slug", event.target.value)}
              />
              {visibleSlugError ? (
                <p role="alert" className="mt-2 text-sm text-red-500">
                  {visibleSlugError}
                </p>
              ) : (
                <p className={seoHintClass}>
                  خالی بماند، خودکار از عنوان محصول ساخته می‌شود. فقط حروف
                  کوچک انگلیسی، عدد و خط تیره.
                </p>
              )}
            </div>

            <div>
              <label className={seoLabelClass}>کلمه کلیدی اصلی</label>
              <input
                type="text"
                placeholder="کلمه کلیدی اصلی را وارد کنید..."
                className={inputClass}
                value={seo.keyword}
                onChange={(event) => onSeoChange("keyword", event.target.value)}
              />
            </div>

            <div className="md:col-span-2">
              <div className="flex items-center justify-between gap-2">
                <label className={seoLabelClass}>عنوان سئو</label>
                {charCounter(
                  seo.seoTitle || defaults.seoTitle,
                  SEO_TITLE_MAX_LENGTH
                )}
              </div>
              <input
                type="text"
                placeholder={defaults.seoTitle || "عنوان سئو را وارد کنید..."}
                className={inputClass}
                value={seo.seoTitle}
                onChange={(event) => onSeoChange("seoTitle", event.target.value)}
              />
              {!seo.seoTitle && (
                <p className={seoHintClass}>
                  خالی بماند، از عنوان محصول استفاده می‌شود.
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <div className="flex items-center justify-between gap-2">
                <label className={seoLabelClass}>توضیح متا</label>
                {charCounter(
                  seo.metaDescription || defaults.metaDescription,
                  META_DESCRIPTION_MAX_LENGTH
                )}
              </div>
              <textarea
                placeholder={
                  defaults.metaDescription || "توضیح متا را وارد کنید..."
                }
                className={`${inputClass} min-h-[90px] resize-none py-3`}
                value={seo.metaDescription}
                onChange={(event) =>
                  onSeoChange("metaDescription", event.target.value)
                }
              />
              {!seo.metaDescription && (
                <p className={seoHintClass}>
                  خالی بماند، از توضیحات محصول ساخته می‌شود.
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className={seoLabelClass}>متن جایگزین عکس (alt)</label>
              <input
                type="text"
                placeholder={
                  defaults.imageAlt || "متن جایگزین عکس را وارد کنید..."
                }
                className={inputClass}
                value={seo.imageAlt}
                onChange={(event) => onSeoChange("imageAlt", event.target.value)}
              />
              {!seo.imageAlt.trim() && (
                <p className="mt-2 text-xs leading-5 text-amber-600">
                  متن جایگزین خالی است؛ برای سئو و دسترسی‌پذیری بهتر است پر
                  شود. خالی بماند، از عنوان محصول استفاده می‌شود.
                </p>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default AddPruductFildes;
