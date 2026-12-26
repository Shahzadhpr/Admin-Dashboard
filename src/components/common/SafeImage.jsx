import { useState } from "react"
import clsx from "clsx"
import { HiOutlinePhotograph } from "react-icons/hi"

// Image in a fixed frame that is never a silent blank box: a placeholder
// background + icon shows while loading, an empty/broken source falls back
// to `fallbackSrc` (the embedded default product/avatar WebP), and if that
// fails too the placeholder stays. Sizing/shape classes go on
// `frameClassName`; the img fills the frame.
function SafeImage({
  src,
  fallbackSrc,
  alt,
  frameClassName,
  imgClassName,
  width,
  height,
  loading = "lazy",
}) {
  // Override state is keyed by the src it belongs to, so a changed src
  // (e.g. product image replaced in the form) starts fresh without effects.
  const [override, setOverride] = useState(null)
  const active =
    override?.forSrc === src
      ? override
      : { current: src || fallbackSrc, status: src || fallbackSrc ? "loading" : "error" }

  const handleError = () => {
    if (fallbackSrc && active.current !== fallbackSrc) {
      setOverride({ forSrc: src, current: fallbackSrc, status: "loading" })
    } else {
      setOverride({ forSrc: src, current: active.current, status: "error" })
    }
  }

  return (
    <span
      className={clsx(
        "relative inline-block shrink-0 overflow-hidden bg-zinc-100 align-middle",
        frameClassName
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center text-zinc-300"
      >
        <HiOutlinePhotograph className="h-1/2 max-h-14 w-auto" />
      </span>
      {active.current && active.status !== "error" && (
        <img
          src={active.current}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          onLoad={() =>
            setOverride({ forSrc: src, current: active.current, status: "loaded" })
          }
          onError={handleError}
          className={clsx(
            "absolute inset-0 size-full object-cover transition-opacity duration-200",
            active.status === "loaded" ? "opacity-100" : "opacity-0",
            imgClassName
          )}
        />
      )}
    </span>
  )
}

export default SafeImage
