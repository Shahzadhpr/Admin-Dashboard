import { useMemo, useState } from "react";
import SectionTitle from "../../components/common/SectionTitle";
import Modal from "../../components/common/Modal";
import UsersTable from "../../features/UsersTable/UsersTable";
import UserFields from "../../features/UsersTable/components/UserFields";
import useTitle from "../../hooks/useTitle";
import useUsers from "../../hooks/useUsers";
import { usersApi } from "../../services/api";
import { asRecord, fromUser, toUser } from "../../services/mappers";
import { isSampleRecord } from "../../services/mergeSamples";
import { ApiLoading, ApiWarning } from "../../components/common/ApiState";
import { useToast } from "../../components/common/Toast";
import SummaryCart from "../../features/Summaries/components/SummaryCart";
import { HiLocationMarker, HiMail, HiUserGroup, HiUsers } from "react-icons/hi";

const emptyUser = () => ({
  firstname: "",
  lastname: "",
  userName: "",
  email: "",
  age: "",
  city: "",
});

const isValidUser = (user, allUsers) =>
  user.firstname.trim().length >= 2 &&
  user.lastname.trim().length >= 2 &&
  user.userName.trim().length >= 3 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email.trim()) &&
  Number(user.age) >= 1 &&
  Number(user.age) <= 120 &&
  user.city.trim().length >= 2 &&
  !allUsers.some(
    (item) => item.id !== user.id &&
      (item.userName.toLowerCase() === user.userName.trim().toLowerCase() ||
        item.email.toLowerCase() === user.email.trim().toLowerCase())
  );

function Users() {
  useTitle("کاربران");
  const { toast } = useToast();
  const { data: allUsers, setData: setAllUsers, loading, error, reload } = useUsers();
  const [paginationUsers, setPaginationUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("ALL");
  const [newUser, setNewUser] = useState(emptyUser);
  const [formError, setFormError] = useState("");

  const cities = useMemo(
    () => [...new Set(allUsers.map((u) => u.city).filter(Boolean))],
    [allUsers]
  );

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return allUsers.filter((user) => {
      const matchesCity = cityFilter === "ALL" || user.city === cityFilter;
      const matchesSearch =
        !query ||
        [user.fullName, user.userName, user.email, user.city]
          .join(" ")
          .toLowerCase()
          .includes(query);
      return matchesCity && matchesSearch;
    });
  }, [allUsers, search, cityFilter]);

  const ages = allUsers.map((u) => Number(u.age)).filter((age) => age > 0);
  const stats = [
    { title: "کل کاربران", value: allUsers.length, unit: "نفر", Icon: HiUsers },
    { title: "شهرهای مختلف", value: cities.length, unit: "شهر", Icon: HiLocationMarker },
    {
      title: "میانگین سن",
      value: ages.length ? Math.round(ages.reduce((a, b) => a + b, 0) / ages.length) : 0,
      unit: "سال",
      Icon: HiUserGroup,
    },
    { title: "دارای ایمیل", value: allUsers.filter((u) => u.email).length, unit: "نفر", Icon: HiMail },
  ];

  const createUser = async () => {
    if (!isValidUser(newUser, allUsers)) {
      setFormError("اطلاعات را کامل و درست وارد کنید؛ نام کاربری و ایمیل نباید تکراری باشند و سن باید بین ۱ تا ۱۲۰ باشد.");
      return false;
    }
    try {
      const created = asRecord(await usersApi.create(fromUser(newUser)));
      setFormError("");
      if (created) {
        setAllUsers((prev) => [...prev, toUser(created)]);
      } else {
        await reload();
      }
      toast({ title: "کاربر ایجاد شد", description: `${newUser.firstname} ${newUser.lastname}` });
      setNewUser(emptyUser());
    } catch (err) {
      setFormError(err.message);
      return false;
    }
  };

  const editUser = async (updated) => {
    if (!isValidUser(updated, allUsers)) {
      toast({ title: "اطلاعات کاربر معتبر نیست", description: "همه فیلدها را کامل و درست وارد کنید." });
      return false;
    }
    if (isSampleRecord(updated)) {
      setAllUsers((prev) => prev.map((user) => (user.id === updated.id ? { ...updated, fullName: `${updated.firstname} ${updated.lastname}`.trim() } : user)));
      toast({ title: "تغییرات کاربر نمونه ذخیره شد", description: updated.fullName });
      return;
    }
    try {
      const saved = asRecord(await usersApi.update(updated.id, fromUser(updated)));
      setAllUsers((prev) =>
        prev.map((user) => (user.id === updated.id ? toUser(saved ?? { ...fromUser(updated), id: updated.id, username: updated.userName }) : user))
      );
      toast({ title: "تغییرات کاربر ذخیره شد", description: updated.fullName });
    } catch (err) {
      toast({ title: "ذخیره تغییرات ناموفق بود", description: err.message });
      return false;
    }
  };

  const removeUser = async (id) => {
    const index = allUsers.findIndex((user) => user.id === id);
    const removed = allUsers[index];
    try {
      if (!isSampleRecord(removed)) await usersApi.remove(id);
    } catch (err) {
      toast({ title: "حذف کاربر ناموفق بود", description: err.message });
      return false;
    }
    setAllUsers((prev) => prev.filter((user) => user.id !== id));
    if (removed) {
      toast({
        title: "کاربر حذف شد",
        description: removed.fullName,
        action: {
          label: "واگرد",
          // Undo re-creates the user on the server (it gets a new id).
          onClick: async () => {
            if (isSampleRecord(removed)) {
              setAllUsers((prev) => { const next=[...prev]; next.splice(Math.min(index,next.length),0,removed); return next; });
              toast({ title: "کاربر بازگردانده شد", description: removed.fullName });
              return;
            }
            try {
              const created = asRecord(await usersApi.create(fromUser(removed)));
              if (created) {
                setAllUsers((prev) => {
                  const next = [...prev];
                  next.splice(Math.min(index, next.length), 0, toUser(created));
                  return next;
                });
              } else {
                await reload();
              }
              toast({ title: "کاربر بازگردانده شد", description: removed.fullName });
            } catch (err) {
              toast({ title: "بازگردانی ناموفق بود", description: err.message });
            }
          },
        },
      });
    }
  };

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
      {formError && <p role="alert" className="mt-4 text-sm text-red-500">{formError}</p>}
    </Modal>
  );

  return (
    <div className="container pb-16">
      <SectionTitle Title="لیست کاربران" Button={addButton} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
        {stats.map((stat) => (
          <SummaryCart key={stat.title} {...stat} />
        ))}
      </div>

      <section className="mt-6">
        {error && !loading && <ApiWarning message={error} onRetry={reload} />}
        {loading ? (
          <ApiLoading />
        ) : (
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
              searchPlaceholder: "جستجوی نام، ایمیل یا شهر...",
              filter: {
                value: cityFilter,
                onChange: setCityFilter,
                options: [
                  { label: "همه شهرها", value: "ALL" },
                  ...cities.map((city) => ({ label: city, value: city })),
                ],
              },
            }}
          />
        )}
      </section>
    </div>
  );
}

export default Users;
