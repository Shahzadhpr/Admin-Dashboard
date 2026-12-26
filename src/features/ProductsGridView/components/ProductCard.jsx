import clsx from "clsx";
import { BiShoppingBag } from "react-icons/bi";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import RemoveIcon from "../../ProductsTable/components/RemoveIcon";
import ChangeVisibilityIcon from "../../ProductsTable/components/ChangeVisibilityIcon";
import EditIcon from "../../ProductsTable/components/EditIcon";
import { resolveProductImg } from "../../ProductsTable/productImage";
import { PRODUCT_IMG } from "../../../assets/defaultProductImage";
import SafeImage from "../../../components/common/SafeImage";

const ProductCard = ({ product, onRemove, onToggleVisibility, onEdit }) => {
  return (
    <article className="group w-full overflow-hidden rounded-xl border primary-border-color bg-white p-4 space-y-3 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-500/10">
      
      <header className="h-[200px] w-full overflow-hidden rounded-lg">
        <SafeImage
          src={resolveProductImg(product.img)}
          fallbackSrc={PRODUCT_IMG}
          alt={product.seo?.imageAlt || `عکس محصول ${product.title}`}
          width={640}
          height={360}
          frameClassName="size-full"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-110"
        />
      </header>

      <main className="space-y-2">
        <h2 className="font-bold! line-clamp-2 transition-colors duration-300 group-hover:text-teal-700">
          {product.title}
        </h2>

        <p className="h-[39px] text-[13px] text-neutral-500 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between gap-1">
          <div
            className={clsx(
              "badge transition-transform duration-300 group-hover:scale-105",
              product.isPublished
                ? "success-badge"
                : "danger-badge"
            )}
          >
            {product.isPublished ? (
              <>
                <BsEye />
                 فعال
              </>
            ) : (
              <>
                <BsEyeSlash />
               غیرفعال
              </>
            )}
          </div>

          <div className="inline-flex items-center gap-1 text-xs text-zinc-600">
            <BiShoppingBag className="size-4" />

            <span>تعداد موجودی:</span>

            <span className="font-semibold">
              {Number(product.entity).toLocaleString('fa-IR')}
            </span>
          </div>
        </div>
      </main>

      <footer className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1">
          <span className="text-lg font-black">
            {Number(product.price).toLocaleString('fa-IR')}
          </span>

          <span className="text-xs text-zinc-500">
            تومان
          </span>
        </div>

        <div className="flex cursor-pointer items-center gap-1 text-lg transition-all duration-300 group-hover:text-teal-700">
            <div className="flex items-center gap-2 text-lg text-zinc-500">
                <EditIcon key={`${product.id}-${product.title}-${product.price}-${product.img?.length ?? 0}`} product={product} handler={onEdit} />
                <ChangeVisibilityIcon product={product} handler={onToggleVisibility} />
                <RemoveIcon product={product} handler={onRemove} />
            </div>
        </div>
      </footer>
    </article>
  );
};

export default ProductCard;