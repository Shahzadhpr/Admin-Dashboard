import { useMemo, useState } from "react";
import SectionTitle from "../../components/common/SectionTitle";
import CommentsTable from "../../features/CommentsTable/CommentsTable";
import commentsData, { commentStatuses } from "../../data/comments";
import useLocalStorage from "../../hooks/useLocalStorage";
import useTitle from "../../hooks/useTitle";
import { useToast } from "../../components/common/Toast";
import SummaryCart from "../../features/Summaries/components/SummaryCart";
import { HiChatAlt, HiCheckCircle, HiClock, HiXCircle } from "react-icons/hi";

function Comments() {
  useTitle("کامنت‌ها");
  const { toast } = useToast();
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
    { title: "کل کامنت‌ها", value: allComments.length, unit: "کامنت", Icon: HiChatAlt },
    { title: "در انتظار تایید", value: allComments.filter((c) => c.status === "PENDING").length, unit: "کامنت", Icon: HiClock },
    { title: "تایید شده", value: allComments.filter((c) => c.status === "APPROVED").length, unit: "کامنت", Icon: HiCheckCircle },
    { title: "رد شده", value: allComments.filter((c) => c.status === "REJECTED").length, unit: "کامنت", Icon: HiXCircle },
  ];

  return (
    <div className="container pb-16">
      <SectionTitle Title="لیست کامنت‌ها" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
        {stats.map((stat) => (
          <SummaryCart key={stat.title} {...stat} />
        ))}
      </div>
      <section className="mt-6">
        <CommentsTable
          comments={filteredComments}
          paginationComments={paginationComments}
          setPaginationComments={setPaginationComments}
          onStatusChange={(id, status) => {
            const comment = allComments.find((c) => c.id === id);
            setAllComments((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
            toast({
              title: status === "APPROVED" ? "کامنت تایید شد" : "کامنت رد شد",
              description: comment?.user.fullName,
            });
          }}
          onRemove={(id) => {
            const index = allComments.findIndex((c) => c.id === id);
            const removed = allComments[index];
            setAllComments((prev) => prev.filter((c) => c.id !== id));
            if (removed) {
              toast({
                title: "کامنت حذف شد",
                description: removed.user.fullName,
                action: {
                  label: "واگرد",
                  onClick: () =>
                    setAllComments((prev) => {
                      if (prev.some((c) => c.id === id)) return prev;
                      const next = [...prev];
                      next.splice(Math.min(index, next.length), 0, removed);
                      return next;
                    }),
                },
              });
            }
          }}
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
