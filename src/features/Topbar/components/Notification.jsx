import { useState } from "react";
import { Link } from "react-router";
import { BiBell } from "react-icons/bi";
import useLocalStorage from "../../../hooks/useLocalStorage";
import ticketsData from "../../../data/tickets";
import commentsData from "../../../data/comments";

function Notification() {
  const [isOpen, setIsOpen] = useState(false);
  const [allTickets] = useLocalStorage("dashboard-tickets-v1", ticketsData);
  const [allComments] = useLocalStorage("dashboard-comments-v1", commentsData);
  const openTickets = allTickets.filter((t) => t.status === "OPEN").length;
  const pendingComments = allComments.filter((c) => c.status === "PENDING").length;
  const total = openTickets + pendingComments;

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="اعلان‌ها"
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative flex size-10 border primary-border-color rounded-full items-center justify-center cursor-pointer transition-all duration-300 hover:text-white hover:primary-bg hover:scale-105"
      >
        <BiBell className="text-[21px]" />
        {total > 0 && (
          <span className="absolute -top-1 -left-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[11px] font-bold flex-center">
            {total.toLocaleString("fa-IR")}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute left-0 top-12 w-[min(300px,85vw)] bg-white border primary-border-color rounded-xl shadow-2xl overflow-hidden z-30">
          <p className="px-4 py-3 font-bold text-sm text-zinc-800 border-b primary-border-color">اعلان‌ها</p>
          <Link to="/Tickets" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-sm hover:bg-zinc-50 border-b primary-border-color">
            {openTickets.toLocaleString("fa-IR")} تیکت باز منتظر پاسخ است.
          </Link>
          <Link to="/Comments" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-sm hover:bg-zinc-50">
            {pendingComments.toLocaleString("fa-IR")} کامنت در انتظار تایید است.
          </Link>
        </div>
      )}
    </div>
  );
}

export default Notification;
