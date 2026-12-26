import { useMemo, useState } from "react";
import SectionTitle from "../../components/common/SectionTitle";
import Modal from "../../components/common/Modal";
import TicketsTable from "../../features/TicketsTable/TicketsTable";
import TicketFields from "../../features/TicketsTable/components/TicketFields";
import ticketsData, { ticketStatuses } from "../../data/tickets";
import useLocalStorage from "../../hooks/useLocalStorage";
import useTitle from "../../hooks/useTitle";

const emptyTicket = () => ({
  title: "",
  user: { fullName: "", email: "", profile: "/images/profile-avatar-user.jpg" },
  department: "پشتیبانی فنی",
  priority: "MEDIUM",
  message: "",
});

function Tickets() {
  useTitle("تیکت‌ها");
  const [allTickets, setAllTickets] = useLocalStorage("dashboard-tickets-v1", ticketsData);
  const [paginationTickets, setPaginationTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [newTicket, setNewTicket] = useState(emptyTicket);
  const [error, setError] = useState("");

  const filteredTickets = useMemo(() => {
    const query = search.trim().toLowerCase();
    return allTickets.filter((ticket) => {
      const matchesStatus = statusFilter === "ALL" || ticket.status === statusFilter;
      const matchesSearch = !query || [ticket.title, ticket.user.fullName, ticket.user.email, ticket.department]
        .join(" ").toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [allTickets, search, statusFilter]);

  const stats = [
    { title: "کل تیکت‌ها", value: allTickets.length },
    { title: "تیکت‌های باز", value: allTickets.filter((t) => t.status === "OPEN").length },
    { title: "پاسخ داده شده", value: allTickets.filter((t) => t.status === "ANSWERED").length },
    { title: "بسته شده", value: allTickets.filter((t) => t.status === "CLOSED").length },
  ];

  const createTicket = () => {
    const valid =
      newTicket.title.trim().length >= 4 &&
      newTicket.user.fullName.trim().length >= 3 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newTicket.user.email.trim()) &&
      newTicket.message.trim().length >= 5;
    if (!valid) {
      setError("عنوان، نام، ایمیل معتبر و متن پیام را کامل وارد کنید.");
      return false;
    }
    const today = new Date().toLocaleDateString("fa-IR");
    setError("");
    setAllTickets((prev) => {
      const id = Math.max(0, ...prev.map((t) => Number(t.id) || 0)) + 1;
      return [...prev, {
        id,
        title: newTicket.title.trim(),
        user: newTicket.user,
        department: newTicket.department,
        priority: newTicket.priority,
        status: "OPEN",
        createdAt: today,
        updatedAt: today,
        messages: [{ id: `${id}-1`, author: "user", name: newTicket.user.fullName, body: newTicket.message.trim(), date: today }],
      }];
    });
    setNewTicket(emptyTicket());
  };

  // Ready element (not an inline component) so the open Modal stays
  // mounted while typing in its form; see SectionTitle.
  const addButton = (
    <Modal title="ایجاد تیکت جدید" submitLabel="ثبت تیکت" onSubmit={createTicket}
      Trigger={<button type="button" className="text-white primary-bg px-4 py-2 text-sm cursor-pointer hover:opacity-90 rounded-md">تیکت جدید</button>}>
      <TicketFields ticket={newTicket} onChange={setNewTicket} />
      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
    </Modal>
  );

  return (
    <div className="container pb-16">
      <SectionTitle Title="لیست تیکت‌ها" Button={addButton} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
        {stats.map((stat) => (
          <article key={stat.title} className="bg-white border primary-border-color rounded-xl p-4 shadow-sm">
            <p className="text-sm text-zinc-500">{stat.title}</p>
            <p className="mt-2 text-2xl font-black text-zinc-900">{stat.value.toLocaleString("fa-IR")} <span className="text-sm font-medium text-zinc-500">تیکت</span></p>
          </article>
        ))}
      </div>
      <section className="mt-6">
        <TicketsTable
          tickets={filteredTickets}
          paginationTickets={paginationTickets}
          setPaginationTickets={setPaginationTickets}
          onRemove={(id) => setAllTickets((prev) => prev.filter((t) => t.id !== id))}
          header={{
            title: "تیکت‌ها",
            searchValue: search,
            onSearch: setSearch,
            searchPlaceholder: "جستجوی تیکت یا کاربر...",
            filter: {
              value: statusFilter,
              onChange: setStatusFilter,
              options: [{ label: "همه وضعیت‌ها", value: "ALL" }, ...ticketStatuses],
            },
          }}
        />
      </section>
    </div>
  );
}

export default Tickets;
