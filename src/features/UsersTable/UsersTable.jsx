import { useState } from "react";
import clsx from "clsx";
import { BiEdit } from "react-icons/bi";
import { HiOutlineTrash } from "react-icons/hi";
import Table from "../../components/common/Table/Table";
import TableHead from "../../components/common/Table/components/TableHead";
import TableHeadCell from "../../components/common/Table/components/TableHeadCell";
import TableBody from "../../components/common/Table/components/TableBody";
import TableRow from "../../components/common/Table/components/TableRow";
import Tablecell from "../../components/common/Table/components/Tablecell";
import Modal from "../../components/common/Modal";
import { usersTableHeadRow } from "../../data/users";
import UserFields from "./components/UserFields";
import { AVATAR_URL } from "../../data/constants";
import SafeImage from "../../components/common/SafeImage";
import EmptyState, { emptyStateProps } from "../../components/common/EmptyState";

const roleBadge = {
  ADMIN: "text-violet-600 bg-violet-500/10 border-violet-500/20",
  SUPPORT: "text-blue-600 bg-blue-500/10 border-blue-500/20",
  USER: "text-zinc-600 bg-zinc-500/10 border-zinc-500/20",
};

function EditUser({ user, onEdit }) {
  const [draft, setDraft] = useState(user);
  return (
    <Modal
      title="ویرایش کاربر"
      submitLabel="ذخیره تغییرات"
      onSubmit={() => onEdit(draft)}
      Trigger={
        <button type="button" aria-label={`ویرایش ${user.fullName}`} className="text-green-600 cursor-pointer text-lg hover:scale-110 transition-transform">
          <BiEdit />
        </button>
      }
    >
      <UserFields user={draft} onChange={setDraft} />
    </Modal>
  );
}

function RemoveUser({ user, onRemove }) {
  return (
    <Modal
      title="حذف کاربر"
      submitLabel="حذف"
      onSubmit={() => onRemove(user.id)}
      Trigger={
        <button type="button" aria-label={`حذف ${user.fullName}`} className="cursor-pointer text-red-500 text-lg hover:scale-110 transition-transform">
          <HiOutlineTrash />
        </button>
      }
    >
      <p>
        آیا از حذف کاربر{" "}
        <kbd className="bg-red-100 text-red-600 rounded-md px-1.5 py-0.5 font-bold">{user.fullName}</kbd>{" "}
        اطمینان دارید؟
      </p>
    </Modal>
  );
}

const UsersTable = ({ users, paginationUsers, setPaginationUsers, header, onEdit, onRemove }) => {
  return (
    <Table
      header={header}
      pagination={{ item: users, setItem: setPaginationUsers, itemPerPages: 8 }}
    >
      <TableHead>
        {usersTableHeadRow.map((item) => (
          <TableHeadCell key={item}>{item}</TableHeadCell>
        ))}
      </TableHead>

      <TableBody>
        {paginationUsers.map((user) => (
          <TableRow key={user.id}>
            <Tablecell card="hidden">{Number(user.id).toLocaleString("fa-IR")}</Tablecell>
            <Tablecell card="title">
              <div className="flex items-center gap-2.5 min-w-0">
                <SafeImage src={user.profile} fallbackSrc={AVATAR_URL} alt={`عکس پروفایل ${user.fullName}`} width={36} height={36} frameClassName="size-9 rounded-full" />
                <div className="min-w-0 leading-5">
                  <p className="font-semibold text-zinc-800 truncate max-md:overflow-visible max-md:whitespace-normal">{user.fullName}</p>
                  <p className="text-xs text-zinc-500 truncate max-md:overflow-visible max-md:whitespace-normal max-md:break-all max-md:text-end" dir="ltr">{user.email}</p>
                </div>
              </div>
            </Tablecell>
            <Tablecell label="شماره تماس"><span dir="ltr" className="break-all">{user.phoneNumber}</span></Tablecell>
            <Tablecell label="نقش">
              <span className={clsx("badge", roleBadge[user.role?.value] ?? roleBadge.USER)}>
                {user.role?.label ?? "کاربر"}
              </span>
            </Tablecell>
            <Tablecell label="وضعیت">
              <span className={clsx("badge", user.status === "INACTIVE" ? "danger-badge" : "success-badge")}>
                {user.status === "INACTIVE" ? "غیرفعال" : "فعال"}
              </span>
            </Tablecell>
            <Tablecell card="hidden">{user.joinedAt ?? "—"}</Tablecell>
            <Tablecell card="actions">
              <div className="flex items-center gap-2">
                <EditUser
                  key={`${user.id}-${user.fullName}-${user.role?.value}-${user.status}`}
                  user={user}
                  onEdit={onEdit}
                />
                <RemoveUser user={user} onRemove={onRemove} />
              </div>
            </Tablecell>
          </TableRow>
        ))}
      </TableBody>

      {users.length === 0 && (
        <EmptyState title="کاربری پیدا نشد" {...emptyStateProps(header)} />
      )}
    </Table>
  );
};

export default UsersTable;
