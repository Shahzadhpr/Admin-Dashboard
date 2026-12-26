function TableHead({children}) {
  return (
    <div className="grow hidden md:flex *:flex-1 *:shrink items-center text-sm bg-[#F6F8FA] min-h-10 py-2 *:grow *:px-3 text-[#666D80] *:font-semibold">
      {children}
    </div>
  );
}

export default TableHead