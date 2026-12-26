import clsx from "clsx";
import { Link } from "react-router";
import { HiOutlineEye, HiOutlineTrash } from "react-icons/hi";
import Table from "../../components/common/Table/Table";
import TableHead from "../../components/common/Table/components/TableHead";
import TableHeadCell from "../../components/common/Table/components/TableHeadCell";
import TableBody from "../../components/common/Table/components/TableBody";
import TableRow from "../../components/common/Table/components/TableRow";
import Tablecell from "../../components/common/Table/components/Tablecell";
import Modal from "../../components/common/Modal";
import { ticketPriorities, ticketStatuses, ticketsTableHeadRow } from "../../data/tickets";
import { AVATAR_URL } from "../../data/constants";
import SafeImage from "../../components/common/SafeImage";
import EmptyState, { emptyStateProps } from "../../components/common/EmptyState";

export const statusBadge = {
  OPEN: "text-amber-600 bg-amber-500/10 border-amber-500/20",
  ANSWERED: "text-teal-600 bg-teal-500/10 border-teal-500/20",
  CLOSED: "text-zinc-500 bg-zinc-500/10 border-zinc-500/20",
};
export const priorityBadge = {
  LOW: "text-zinc-600 bg-zinc-500/10 border-zinc-500/20",
  MEDIUM: "text-blue-600 bg-blue-500/10 border-blue-500/20",
  HIGH: "text-orange-600 bg-orange-500/10 border-orange-500/20",
  URGENT: "text-red-600 bg-red-500/10 border-red-500/20",
};
export const labelOf = (options, value) => options.find((o) => o.value === value)?.label ?? value;

const TicketsTable = ({ tickets, paginationTickets, setPaginationTickets, header, onRemove }) => (
  <Table header={header} pagination={{ item: tickets, setItem: setPaginationTickets, itemPerPages: 8 }}>
    <TableHead>
      {ticketsTableHeadRow.map((item) => <TableHeadCell key={item}>{item}</TableHeadCell>)}
    </TableHead>
    <TableBody>
      {paginationTickets.map((ticket) => (
        <TableRow key={ticket.id}>
          <Tablecell card="hidden">{Number(ticket.id).toLocaleString("fa-IR")}</Tablecell>
          <Tablecell card="title">
            <Link to={`/TicketsDetails/${ticket.id}`} className="font-semibold text-zinc-800 hover:text-teal-700">
              {ticket.title}
            </Link>
          </Tablecell>
          <Tablecell label="کاربر">
            <div className="flex items-center gap-2.5 min-w-0">
              <SafeImage src={ticket.user.profile} fallbackSrc={AVATAR_URL} alt={`عکس پروفایل ${ticket.user.fullName}`} width={36} height={36} frameClassName="size-9 rounded-full" />
              <div className="min-w-0 leading-5">
                <p className="font-medium text-zinc-800 truncate max-md:overflow-visible max-md:whitespace-normal">{ticket.user.fullName}</p>
                <p className="text-xs text-zinc-500 truncate max-md:overflow-visible max-md:whitespace-normal max-md:break-all max-md:text-end" dir="ltr">{ticket.user.email}</p>
              </div>
            </div>
          </Tablecell>
          <Tablecell card="hidden">{ticket.department}</Tablecell>
          <Tablecell label="اولویت">
            <span className={clsx("badge", priorityBadge[ticket.priority])}>{labelOf(ticketPriorities, ticket.priority)}</span>
          </Tablecell>
          <Tablecell label="وضعیت">
            <span className={clsx("badge", statusBadge[ticket.status])}>{labelOf(ticketStatuses, ticket.status)}</span>
          </Tablecell>
          <Tablecell card="hidden">{ticket.updatedAt}</Tablecell>
          <Tablecell card="actions">
            <div className="flex items-center gap-2">
              <Link to={`/TicketsDetails/${ticket.id}`} aria-label="مشاهده تیکت" className="text-blue-500 text-lg hover:scale-110 transition-transform">
                <HiOutlineEye />
              </Link>
              <Modal
                title="حذف تیکت"
                submitLabel="حذف"
                onSubmit={() => onRemove(ticket.id)}
                Trigger={
                  <button type="button" aria-label="حذف تیکت" className="cursor-pointer text-red-500 text-lg hover:scale-110 transition-transform">
                    <HiOutlineTrash />
                  </button>
                }
              >
                <p>آیا از حذف تیکت <kbd className="bg-red-100 text-red-600 rounded-md px-1.5 py-0.5 font-bold">{ticket.title}</kbd> اطمینان دارید؟</p>
              </Modal>
            </div>
          </Tablecell>
        </TableRow>
      ))}
    </TableBody>
    {tickets.length === 0 && <EmptyState title="تیکتی پیدا نشد" {...emptyStateProps(header)} />}
  </Table>
);

export default TicketsTable;
