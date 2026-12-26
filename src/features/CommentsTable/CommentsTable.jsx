import clsx from "clsx";
import { BiCheck, BiShow, BiX } from "react-icons/bi";
import { HiOutlineTrash } from "react-icons/hi";
import Table from "../../components/common/Table/Table";
import TableHead from "../../components/common/Table/components/TableHead";
import TableHeadCell from "../../components/common/Table/components/TableHeadCell";
import TableBody from "../../components/common/Table/components/TableBody";
import TableRow from "../../components/common/Table/components/TableRow";
import Tablecell from "../../components/common/Table/components/Tablecell";
import Modal from "../../components/common/Modal";
import { commentStatuses, commentsTableHeadRow } from "../../data/comments";
import { AVATAR_URL } from "../../data/constants";
import SafeImage from "../../components/common/SafeImage";
import EmptyState, { emptyStateProps } from "../../components/common/EmptyState";

const statusBadge = {
  PENDING: "text-amber-600 bg-amber-500/10 border-amber-500/20",
  APPROVED: "text-teal-600 bg-teal-500/10 border-teal-500/20",
  REJECTED: "text-red-600 bg-red-500/10 border-red-500/20",
};

const Stars = ({ rating }) => (
  <span className="text-amber-500 tracking-tight" aria-label={`امتیاز ${rating} از ۵`}>
    {"★".repeat(rating)}<span className="text-zinc-300">{"★".repeat(5 - rating)}</span>
  </span>
);

const CommentsTable = ({ comments, paginationComments, setPaginationComments, header, onStatusChange, onRemove }) => (
  <Table header={header} pagination={{ item: comments, setItem: setPaginationComments, itemPerPages: 8 }}>
    <TableHead>
      {commentsTableHeadRow.map((item) => <TableHeadCell key={item}>{item}</TableHeadCell>)}
    </TableHead>
    <TableBody>
      {paginationComments.map((comment) => (
        <TableRow key={comment.id}>
          <Tablecell card="hidden">{Number(comment.id).toLocaleString("fa-IR")}</Tablecell>
          <Tablecell card="title">
            <div className="flex items-center gap-2.5 min-w-0">
              <SafeImage src={comment.user.profile} fallbackSrc={AVATAR_URL} alt={`عکس پروفایل ${comment.user.fullName}`} width={36} height={36} frameClassName="size-9 rounded-full" />
              <div className="min-w-0 leading-5">
                <p className="font-medium text-zinc-800 truncate max-md:overflow-visible max-md:whitespace-normal">{comment.user.fullName}</p>
                <p className="text-xs text-zinc-500 truncate max-md:overflow-visible max-md:whitespace-normal max-md:break-all max-md:text-end" dir="ltr">{comment.user.email}</p>
              </div>
            </div>
          </Tablecell>
          <Tablecell label="محصول">{comment.product}</Tablecell>
          <Tablecell card="text" label="متن کامنت"><span className="line-clamp-2 leading-6">{comment.body}</span></Tablecell>
          <Tablecell card="hidden"><Stars rating={comment.rating} /></Tablecell>
          <Tablecell label="وضعیت">
            <span className={clsx("badge", statusBadge[comment.status])}>
              {commentStatuses.find((s) => s.value === comment.status)?.label}
            </span>
          </Tablecell>
          <Tablecell card="hidden">{comment.date}</Tablecell>
          <Tablecell card="actions">
            <div className="flex items-center gap-1.5">
              <Modal
                title="جزئیات کامنت"
                submitLabel="بستن"
                Trigger={
                  <button type="button" aria-label="مشاهده کامنت" className="text-blue-500 text-lg cursor-pointer hover:scale-110 transition-transform">
                    <BiShow />
                  </button>
                }
              >
                <div className="space-y-3 text-sm leading-7">
                  <p><strong>کاربر:</strong> {comment.user.fullName}</p>
                  <p><strong>محصول:</strong> {comment.product}</p>
                  <p><strong>امتیاز:</strong> <Stars rating={comment.rating} /></p>
                  <p className="bg-zinc-50 border primary-border-color rounded-lg p-3">{comment.body}</p>
                </div>
              </Modal>
              {comment.status !== "APPROVED" && (
                <button type="button" aria-label="تایید کامنت" title="تایید"
                  onClick={() => onStatusChange(comment.id, "APPROVED")}
                  className="text-teal-600 text-xl cursor-pointer hover:scale-110 transition-transform">
                  <BiCheck />
                </button>
              )}
              {comment.status !== "REJECTED" && (
                <button type="button" aria-label="رد کامنت" title="رد"
                  onClick={() => onStatusChange(comment.id, "REJECTED")}
                  className="text-orange-500 text-xl cursor-pointer hover:scale-110 transition-transform">
                  <BiX />
                </button>
              )}
              <Modal
                title="حذف کامنت"
                submitLabel="حذف"
                onSubmit={() => onRemove(comment.id)}
                Trigger={
                  <button type="button" aria-label="حذف کامنت" className="cursor-pointer text-red-500 text-lg hover:scale-110 transition-transform">
                    <HiOutlineTrash />
                  </button>
                }
              >
                <p>آیا از حذف کامنت <kbd className="bg-red-100 text-red-600 rounded-md px-1.5 py-0.5 font-bold">{comment.user.fullName}</kbd> اطمینان دارید؟</p>
              </Modal>
            </div>
          </Tablecell>
        </TableRow>
      ))}
    </TableBody>
    {comments.length === 0 && <EmptyState title="کامنتی پیدا نشد" {...emptyStateProps(header)} />}
  </Table>
);

export default CommentsTable;
