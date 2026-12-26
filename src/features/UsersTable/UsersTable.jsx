import { displayId } from "../../utils/id"
import { useState } from "react";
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
            <Tablecell card="hidden">{displayId(user.id)}</Tablecell>
            <Tablecell card="title">
              <div className="flex items-center gap-2.5 min-w-0">
                <SafeImage src={user.profile} fallbackSrc={AVATAR_URL} alt={`عکس پروفایل ${user.fullName}`} width={36} height={36} frameClassName="size-9 rounded-full" />
                <div className="min-w-0 leading-5">
                  <p className="font-semibold text-zinc-800 truncate max-md:overflow-visible max-md:whitespace-normal">{user.fullName}</p>
                  <p className="text-xs text-zinc-500 truncate max-md:overflow-visible max-md:whitespace-normal max-md:break-all max-md:text-end" dir="ltr">{user.email}</p>
                </div>
              </div>
            </Tablecell>
            <Tablecell label="نام کاربری"><span dir="ltr" className="break-all">{user.userName}</span></Tablecell>
            <Tablecell label="سن">{user.age === "" ? "—" : Number(user.age).toLocaleString("fa-IR")}</Tablecell>
            <Tablecell label="شهر">{user.city || "—"}</Tablecell>
            <Tablecell card="actions">
              <div className="flex items-center gap-2">
                <EditUser
                  key={`${user.id}-${user.fullName}-${user.userName}-${user.age}-${user.city}`}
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
