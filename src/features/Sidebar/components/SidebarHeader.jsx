import { Link } from "react-router";
import SafeImage from "../../../components/common/SafeImage";

function SidebarHeader() {
  return (
    <div className="pb-6 border-b-2 primary-border-color">
        <Link to="/" className="flex gap-3 items-center">
            <SafeImage src="/images/logo.png" alt="لوگوی پنل سبز" width={40} height={40} loading="eager" frameClassName="size-10 rounded-md" />
            <span className="text-lg font-black text-zinc-900">پنل سبز</span>
            <span
              className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-700"
              title="نسخه دمو؛ داده‌ها نمونه‌اند و فقط در مرورگر شما ذخیره می‌شوند"
            >
              نسخه دمو
            </span>
        </Link>
    </div>
  )
}

export default SidebarHeader