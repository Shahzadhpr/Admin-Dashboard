import { createId } from "../../utils/id";
import { useState } from "react";
import clsx from "clsx";
import { Link, useParams } from "react-router";
import { HiArrowRight } from "react-icons/hi";
import SectionTitle from "../../components/common/SectionTitle";
import ticketsData, { ticketPriorities, ticketStatuses } from "../../data/tickets";
import { labelOf, priorityBadge, statusBadge } from "../../features/TicketsTable/TicketsTable";
import useLocalStorage from "../../hooks/useLocalStorage";
import useTitle from "../../hooks/useTitle";
import { AVATAR_URL } from "../../data/constants";
import SafeImage from "../../components/common/SafeImage";
import { useToast } from "../../components/common/Toast";

function TicketsDetails() {
  useTitle("جزئیات تیکت");
  const { toast } = useToast();
  const { id } = useParams();
  const [allTickets, setAllTickets] = useLocalStorage("dashboard-tickets-v1", ticketsData);
  const [reply, setReply] = useState("");
  const ticket = allTickets.find((item) => String(item.id) === String(id));

  if (!ticket) {
    return (
      <div className="container pb-16">
        <div className="bg-white border primary-border-color rounded-xl p-10 text-center shadow-sm">
          <p className="text-lg font-bold text-zinc-800">تیکت مورد نظر پیدا نشد.</p>
          <p className="mt-2 text-sm text-zinc-500">ممکن است این تیکت حذف شده باشد.</p>
          <Link to="/Tickets" className="inline-block mt-6 text-white primary-bg px-4 py-2 text-sm rounded-md">بازگشت به لیست تیکت‌ها</Link>
        </div>
      </div>
    );
  }

  const updateTicket = (changes) =>
    setAllTickets((prev) => prev.map((item) => (item.id === ticket.id ? { ...item, ...changes } : item)));

  const sendReply = () => {
    if (reply.trim().length < 2) return;
    const today = new Date().toLocaleDateString("fa-IR");
    updateTicket({
      status: "ANSWERED",
      updatedAt: today,
      messages: [...ticket.messages, {
        id: createId(), author: "support", name: "پشتیبانی پنل سبز", body: reply.trim(), date: today,
      }],
    });
    setReply("");
    toast({ title: "پاسخ ارسال شد" });
  };

  const selectClass = "h-10 rounded-lg border primary-border-color bg-zinc-50 px-3 text-sm outline-none cursor-pointer focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10";

  return (
    <div className="container pb-16">
      <div className="flex flex-wrap items-center gap-3">
        <Link to="/Tickets" aria-label="بازگشت" className="size-9 flex-center bg-white border primary-border-color rounded-md text-zinc-600 hover:text-teal-700">
          <HiArrowRight />
        </Link>
        <SectionTitle Title={ticket.title} />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-6 items-start">
        <section className="lg:col-span-2 bg-white border primary-border-color rounded-xl p-4 sm:p-6 shadow-sm">
          <div className="space-y-4">
            {ticket.messages.map((message) => (
              <article key={message.id} className={clsx("flex gap-3", message.author === "support" && "flex-row-reverse")}>
                <SafeImage
                  src={message.author === "support" ? AVATAR_URL : ticket.user.profile}
                  fallbackSrc={AVATAR_URL}
                  alt={`عکس پروفایل ${message.name}`}
                  width={40}
                  height={40}
                  frameClassName="size-10 rounded-full"
                />
                <div className={clsx(
                  "max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3",
                  message.author === "support"
                    ? "bg-teal-600 text-white rounded-tl-sm"
                    : "bg-zinc-100 text-zinc-800 rounded-tr-sm"
                )}>
                  <p className="text-xs font-bold opacity-80">{message.name} · {message.date}</p>
                  <p className="mt-1.5 text-sm leading-7 whitespace-pre-line">{message.body}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 border-t primary-border-color pt-5">
            <label className="text-sm font-bold text-zinc-800">پاسخ پشتیبانی</label>
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="پاسخ خود را بنویسید..."
              className="mt-3 w-full min-h-[120px] resize-none rounded-xl border primary-border-color bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={sendReply} disabled={reply.trim().length < 2}
                className="text-white primary-bg px-5 py-2.5 text-sm rounded-md disabled:opacity-40 disabled:cursor-not-allowed">
                ارسال پاسخ
              </button>
              {ticket.status !== "CLOSED" ? (
                <button type="button" onClick={() => { updateTicket({ status: "CLOSED" }); toast({ title: "تیکت بسته شد" }); }}
                  className="px-5 py-2.5 text-sm rounded-md border primary-border-color bg-white text-zinc-700 hover:bg-zinc-50 cursor-pointer">
                  بستن تیکت
                </button>
              ) : (
                <button type="button" onClick={() => { updateTicket({ status: "OPEN" }); toast({ title: "تیکت دوباره باز شد" }); }}
                  className="px-5 py-2.5 text-sm rounded-md border primary-border-color bg-white text-zinc-700 hover:bg-zinc-50 cursor-pointer">
                  باز کردن دوباره
                </button>
              )}
            </div>
          </div>
        </section>

        <aside className="bg-white border primary-border-color rounded-xl p-5 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <SafeImage src={ticket.user.profile} fallbackSrc={AVATAR_URL} alt={`عکس پروفایل ${ticket.user.fullName}`} width={48} height={48} frameClassName="size-12 rounded-full" />
            <div className="min-w-0">
              <p className="font-bold text-zinc-900 truncate">{ticket.user.fullName}</p>
              <p className="text-xs text-zinc-500 truncate" dir="ltr">{ticket.user.email}</p>
            </div>
          </div>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">شناسه</dt><dd className="font-semibold">{Number(ticket.id).toLocaleString("fa-IR")}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">دپارتمان</dt><dd className="font-semibold">{ticket.department}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">تاریخ ایجاد</dt><dd className="font-semibold">{ticket.createdAt}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-zinc-500">آخرین بروزرسانی</dt><dd className="font-semibold">{ticket.updatedAt}</dd></div>
            <div className="flex justify-between items-center gap-3">
              <dt className="text-zinc-500">وضعیت</dt>
              <dd><span className={clsx("badge", statusBadge[ticket.status])}>{labelOf(ticketStatuses, ticket.status)}</span></dd>
            </div>
            <div className="flex justify-between items-center gap-3">
              <dt className="text-zinc-500">اولویت</dt>
              <dd><span className={clsx("badge", priorityBadge[ticket.priority])}>{labelOf(ticketPriorities, ticket.priority)}</span></dd>
            </div>
          </dl>
          <div className="grid grid-cols-2 gap-2 border-t primary-border-color pt-4">
            <select aria-label="تغییر وضعیت" className={selectClass} value={ticket.status}
              onChange={(e) => updateTicket({ status: e.target.value })}>
              {ticketStatuses.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <select aria-label="تغییر اولویت" className={selectClass} value={ticket.priority}
              onChange={(e) => updateTicket({ priority: e.target.value })}>
              {ticketPriorities.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
            </select>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default TicketsDetails;
