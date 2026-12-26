function SectionTitle({ Title, Button, className = "text-xl sm:text-2xl" }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className={`font-bold text-zinc-900 font-IRANSansX ${className}`}>
          {Title}
        </h2>
      </div>

      {Button && (
        <div className="flex items-center gap-3">
          {/* Accept a ready element as well as a component: an element keeps
              its subtree (e.g. an open Modal) mounted across re-renders,
              while a component defined inline in the page remounts. */}
          {typeof Button === "function" ? <Button /> : Button}
        </div>
      )}
    </div>
  );
}

export default SectionTitle;
