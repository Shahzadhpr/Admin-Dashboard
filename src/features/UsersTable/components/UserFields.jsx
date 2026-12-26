import { userRoles, userStatuses } from "../../../data/users";

const UserFields = ({ user, onChange }) => {
  const inputClass =
    "mt-2 block w-full h-11 rounded-lg border primary-border-color bg-zinc-50 px-3 text-sm text-zinc-800 shadow-sm outline-none transition-all duration-200 placeholder:text-zinc-400 hover:border-zinc-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10";

  const fields = [
    { label: "نام و نام خانوادگی", key: "fullName", type: "text", placeholder: "نام کاربر را وارد کنید..." },
    { label: "نام کاربری", key: "userName", type: "text", placeholder: "نام کاربری را وارد کنید..." },
    { label: "ایمیل", key: "email", type: "email", placeholder: "example@mail.com" },
    { label: "شماره تماس", key: "phoneNumber", type: "tel", placeholder: "09xxxxxxxxx" },
  ];

  const change = (key, value) => onChange({ ...user, [key]: value });

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {fields.map((field) => (
        <div key={field.key}>
          <label className="text-sm font-medium text-zinc-700 select-none">{field.label}</label>
          <input
            type={field.type}
            dir={field.type === "email" || field.type === "tel" ? "ltr" : undefined}
            placeholder={field.placeholder}
            className={`${inputClass} ${field.type === "email" || field.type === "tel" ? "text-start" : ""}`}
            value={user[field.key] ?? ""}
            onChange={(event) => change(field.key, event.target.value)}
          />
        </div>
      ))}

      <div>
        <label className="text-sm font-medium text-zinc-700 select-none">نقش کاربر</label>
        <select
          className={`${inputClass} cursor-pointer`}
          value={user.role?.value ?? "USER"}
          onChange={(event) =>
            change("role", userRoles.find((role) => role.value === event.target.value) ?? userRoles[0])
          }
        >
          {userRoles.map((role) => (
            <option key={role.value} value={role.value}>{role.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-700 select-none">وضعیت</label>
        <select
          className={`${inputClass} cursor-pointer`}
          value={user.status ?? "ACTIVE"}
          onChange={(event) => change("status", event.target.value)}
        >
          {userStatuses.map((status) => (
            <option key={status.value} value={status.value}>{status.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default UserFields;
