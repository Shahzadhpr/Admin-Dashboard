function SummaryCart({ title, value, Icon }) {
  return (
    <article className="h-[137px] bg-white rounded-lg hover:bg-gradient-to-t hover:scale-[1.02] transition-all duration-300 ease-in-out from-zinc-200/15 select-none cursor-pointer hover:shadow-md border flex justify-between flex-col primary-border-color shadow-sm py-[23.5px] px-4">
      <div className="flex items-center justify-between">
        <p>{title}</p>

        <div className="size-[36px] rounded-md border text-green-600 primary-border-color flex-center text-xl">
          {<Icon />}
        </div>
      </div>
      <p className="text-4xl">
        <strong>{Number(value).toLocaleString('fa-IR')}</strong>
        <span className="text-base text-zinc-600"> عدد</span>
      </p>
    </article>
  );
}

export default SummaryCart;