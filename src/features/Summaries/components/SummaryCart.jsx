function SummaryCart({ title, value, unit = "عدد", Icon }) {
  return (
    <article className="bg-white rounded-lg hover:bg-gradient-to-t hover:scale-[1.02] transition-all duration-300 ease-in-out from-zinc-200/15 select-none hover:shadow-md border flex flex-col gap-3 primary-border-color shadow-sm p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-zinc-600">{title}</p>

        {Icon && (
          <div className="size-9 shrink-0 rounded-md border text-green-600 primary-border-color flex-center text-xl" aria-hidden="true">
            <Icon />
          </div>
        )}
      </div>
      <p className="text-3xl leading-none">
        <strong>{Number(value).toLocaleString("fa-IR")}</strong>{" "}
        <span className="text-sm text-zinc-600">{unit}</span>
      </p>
    </article>
  );
}

export default SummaryCart;
