import { createId } from "../../utils/id";
import { useMemo, useState } from "react";
import SectionTitle from "../../components/common/SectionTitle";
import Modal from "../../components/common/Modal";
import UsersTable from "../../features/UsersTable/UsersTable";
import UserFields from "../../features/UsersTable/components/UserFields";
import usersData, { userRoles } from "../../data/users";
import useLocalStorage from "../../hooks/useLocalStorage";
import useTitle from "../../hooks/useTitle";

const emptyUser = () => ({
  id: createId(),
  userName: "",
  fullName: "",
  phoneNumber: "",
  email: "",
  role: userRoles[0],
  status: "ACTIVE",
  joinedAt: new Date().toLocaleDateString("fa-IR"),
  profile: "/images/profile-avatar-user.jpg",
});

const isValidUser = (user, allUsers) =>
  user.fullName.trim().length >= 3 &&
  user.userName.trim().length >= 3 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email.trim()) &&
  /^09\d{9}$/.test(user.phoneNumber.trim()) &&
  !allUsers.some(
    (item) => item.id !== user.id &&
      (item.userName.toLowerCase() === user.userName.trim().toLowerCase() ||
        item.email.toLowerCase() === user.email.trim().toLowerCase())
  );

function Users() {
  useTitle("کاربران");
  const [allUsers, setAllUsers] = useLocalStorage("dashboard-users-v1", usersData);
  const [paginationUsers, setPaginationUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [newUser, setNewUser] = useState(emptyUser);
  const [error, setError] = useState("");

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return allUsers.filter((user) => {
      const matchesRole = roleFilter === "ALL" || user.role?.value === roleFilter;
      const matchesSearch =
        !query ||
        [user.fullName, user.userName, user.email, user.phoneNumber]
          .join(" ")
          .toLowerCase()
          .includes(query);
      return matchesRole && matchesSearch;
    });
  }, [allUsers, search, roleFilter]);

  const stats = [
    { title: "کل کاربران", value: allUsers.length },
    { title: "مدیران", value: allUsers.filter((u) => u.role?.value === "ADMIN").length },
    { title: "پشتیبانی", value: allUsers.filter((u) => u.role?.value === "SUPPORT").length },
    { title: "کاربران فعال", value: allUsers.filter((u) => u.status !== "INACTIVE").length },
  ];

  const createUser = () => {
    if (!isValidUser(newUser, allUsers)) {
      setError("اطلاعات را کامل و درست وارد کنید؛ نام کاربری و ایمیل نباید تکراری باشند و شماره تماس باید با 09 شروع شود.");
      return false;
    }
    setError("");
    setAllUsers((prev) => [...prev, { ...newUser, id: Math.max(0, ...prev.map((u) => Number(u.id) || 0)) + 1 }]);
    setNewUser(emptyUser());
  };

  const editUser = (updated) => {
    if (!isValidUser(updated, allUsers)) return false;
    setAllUsers((prev) => prev.map((user) => (user.id === updated.id ? updated : user)));
  };

  const removeUser = (id) => setAllUsers((prev) => prev.filter((user) => user.id !== id));

  // Ready element (not an inline component) so the open Modal stays
  // mounted while typing in its form; see SectionTitle.
  const addButton = (
    <Modal
      title="ایجاد کاربر جدید"
      submitLabel="ایجاد کاربر"
      onSubmit={createUser}
      Trigger={
        <button type="button" className="text-white primary-bg px-4 py-2 text-sm cursor-pointer hover:opacity-90 rounded-md">
          کاربر جدید
        </button>
      }
    >
      <UserFields user={newUser} onChange={setNewUser} />
      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
    </Modal>
  );

  return (
    <div className="container pb-16">
      <SectionTitle Title="لیست کاربران" Button={addButton} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
        {stats.map((stat) => (
          <article key={stat.title} className="bg-white border primary-border-color rounded-xl p-4 shadow-sm">
            <p className="text-sm text-zinc-500">{stat.title}</p>
            <p className="mt-2 text-2xl font-black text-zinc-900">
              {stat.value.toLocaleString("fa-IR")} <span className="text-sm font-medium text-zinc-500">نفر</span>
            </p>
          </article>
        ))}
      </div>

      <section className="mt-6">
        <UsersTable
          users={filteredUsers}
          paginationUsers={paginationUsers}
          setPaginationUsers={setPaginationUsers}
          onEdit={editUser}
          onRemove={removeUser}
          header={{
            title: "کاربران",
            searchValue: search,
            onSearch: setSearch,
            searchPlaceholder: "جستجوی نام، ایمیل یا شماره...",
            filter: {
              value: roleFilter,
              onChange: setRoleFilter,
              options: [
                { label: "همه نقش‌ها", value: "ALL" },
                ...userRoles.map((role) => ({ label: role.label, value: role.value })),
              ],
            },
          }}
        />
      </section>
    </div>
  );
}

export default Users;
