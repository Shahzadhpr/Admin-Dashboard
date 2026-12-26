import { useMemo, useState } from "react";
import SectionTitle from "../../components/common/SectionTitle";
import CommentsTable from "../../features/CommentsTable/CommentsTable";
import commentsData, { commentStatuses } from "../../data/comments";
import useLocalStorage from "../../hooks/useLocalStorage";
import useTitle from "../../hooks/useTitle";

function Comments() {
  useTitle("کامنت‌ها");
  const [allComments, setAllComments] = useLocalStorage("dashboard-comments-v1", commentsData);
  const [paginationComments, setPaginationComments] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filteredComments = useMemo(() => {
    const query = search.trim().toLowerCase();
    return allComments.filter((comment) => {
      const matchesStatus = statusFilter === "ALL" || comment.status === statusFilter;
      const matchesSearch = !query || [comment.body, comment.product, comment.user.fullName, comment.user.email]
        .join(" ").toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [allComments, search, statusFilter]);

  const stats = [
    { title: "کل کامنت‌ها", value: allComments.length },
    { title: "در انتظار تایید", value: allComments.filter((c) => c.status === "PENDING").length },
    { title: "تایید شده", value: allComments.filter((c) => c.status === "APPROVED").length },
    { title: "رد شده", value: allComments.filter((c) => c.status === "REJECTED").length },
  ];

  return (
    <div className="container pb-16">
      <SectionTitle Title="لیست کامنت‌ها" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
        {stats.map((stat) => (
          <article key={stat.title} className="bg-white border primary-border-color rounded-xl p-4 shadow-sm">
            <p className="text-sm text-zinc-500">{stat.title}</p>
            <p className="mt-2 text-2xl font-black text-zinc-900">{stat.value.toLocaleString("fa-IR")} <span className="text-sm font-medium text-zinc-500">کامنت</span></p>
          </article>
        ))}
      </div>
      <section className="mt-6">
        <CommentsTable
          comments={filteredComments}
          paginationComments={paginationComments}
          setPaginationComments={setPaginationComments}
          onStatusChange={(id, status) =>
            setAllComments((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)))}
          onRemove={(id) => setAllComments((prev) => prev.filter((c) => c.id !== id))}
          header={{
            title: "کامنت‌ها",
            searchValue: search,
            onSearch: setSearch,
            searchPlaceholder: "جستجوی کامنت، محصول یا کاربر...",
            filter: {
              value: statusFilter,
              onChange: setStatusFilter,
              options: [{ label: "همه وضعیت‌ها", value: "ALL" }, ...commentStatuses],
            },
          }}
        />
      </section>
    </div>
  );
}

export default Comments;
