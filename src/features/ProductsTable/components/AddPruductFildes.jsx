import { useId, useRef, useState } from "react";
import { BiImageAdd, BiTrashAlt } from "react-icons/bi";
import {
  DEFAULT_PRODUCT_IMG,
  PRODUCT_IMAGE_ACCEPT,
  compressProductImage,
  isCustomProductImage,
  validateProductImageFile,
} from "../productImage";

const AddPruductFildes = ({ newProduct, onChange, errors = {}, onClearError }) => {
  const [imageError, setImageError] = useState("");
  const [isProcessingImage, setIsProcessingImage] = useState(false);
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
          <img
            src={newProduct.img || DEFAULT_PRODUCT_IMG}
            alt={
              newProduct.title
                ? `عکس ${newProduct.title}`
                : "پیش‌نمایش عکس محصول"
            }
            className="size-28 shrink-0 rounded-lg border primary-border-color bg-zinc-50 object-cover"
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
    </div>
  );
};

export default AddPruductFildes;
