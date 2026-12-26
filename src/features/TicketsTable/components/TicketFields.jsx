import { ticketDepartments, ticketPriorities } from "../../../data/tickets";

const TicketFields = ({ ticket, onChange }) => {
  const inputClass =
    "mt-2 block w-full h-11 rounded-lg border primary-border-color bg-zinc-50 px-3 text-sm text-zinc-800 shadow-sm outline-none transition-all duration-200 placeholder:text-zinc-400 hover:border-zinc-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10";
  const change = (key, value) => onChange({ ...ticket, [key]: value });

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div className="md:col-span-2">
        <label className="text-sm font-medium text-zinc-700">عنوان تیکت</label>
        <input className={inputClass} value={ticket.title} placeholder="موضوع تیکت را وارد کنید..."
          onChange={(e) => change("title", e.target.value)} />
      </div>
      <div>
        <label className="text-sm font-medium text-zinc-700">نام کاربر</label>
        <input className={inputClass} value={ticket.user.fullName} placeholder="نام و نام خانوادگی"
          onChange={(e) => change("user", { ...ticket.user, fullName: e.target.value })} />
      </div>
      <div>
        <label className="text-sm font-medium text-zinc-700">ایمیل کاربر</label>
        <input type="email" dir="ltr" className={`${inputClass} text-start`} value={ticket.user.email} placeholder="example@mail.com"
          onChange={(e) => change("user", { ...ticket.user, email: e.target.value })} />
      </div>
      <div>
        <label className="text-sm font-medium text-zinc-700">دپارتمان</label>
        <select className={`${inputClass} cursor-pointer`} value={ticket.department}
          onChange={(e) => change("department", e.target.value)}>
          {ticketDepartments.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <div>
        <label className="text-sm font-medium text-zinc-700">اولویت</label>
        <select className={`${inputClass} cursor-pointer`} value={ticket.priority}
          onChange={(e) => change("priority", e.target.value)}>
          {ticketPriorities.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="text-sm font-medium text-zinc-700">متن پیام</label>
        <textarea className={`${inputClass} min-h-[130px] resize-none py-3`} value={ticket.message}
          placeholder="متن تیکت را وارد کنید..." onChange={(e) => change("message", e.target.value)} />
      </div>
    </div>
  );
};

export default TicketFields;
