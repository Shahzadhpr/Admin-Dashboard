const UserFields = ({ user, onChange }) => {
  const inputClass =
    "mt-2 block w-full h-11 rounded-lg border primary-border-color bg-zinc-50 px-3 text-sm text-zinc-800 shadow-sm outline-none transition-all duration-200 placeholder:text-zinc-400 hover:border-zinc-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10";

  const fields = [
    { label: "نام", key: "firstname", type: "text", placeholder: "نام را وارد کنید..." },
    { label: "نام خانوادگی", key: "lastname", type: "text", placeholder: "نام خانوادگی را وارد کنید..." },
    { label: "نام کاربری", key: "userName", type: "text", placeholder: "نام کاربری را وارد کنید...", ltr: true },
    { label: "ایمیل", key: "email", type: "email", placeholder: "example@mail.com", ltr: true },
    { label: "سن", key: "age", type: "number", placeholder: "سن را وارد کنید..." },
    { label: "شهر", key: "city", type: "text", placeholder: "شهر را وارد کنید..." },
  ];

  const change = (key, value) => onChange({ ...user, [key]: value });

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {fields.map((field) => (
        <div key={field.key}>
          <label className="text-sm font-medium text-zinc-700 select-none">{field.label}</label>
          <input
            type={field.type}
            min={field.type === "number" ? 1 : undefined}
            max={field.type === "number" ? 120 : undefined}
            dir={field.ltr ? "ltr" : undefined}
            placeholder={field.placeholder}
            className={`${inputClass} ${field.ltr ? "text-start" : ""}`}
            value={user[field.key] ?? ""}
            onChange={(event) => change(field.key, event.target.value)}
          />
        </div>
      ))}
    </div>
  );
};

export default UserFields;
