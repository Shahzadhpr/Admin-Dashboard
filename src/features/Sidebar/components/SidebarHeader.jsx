import { Link } from "react-router";
import SafeImage from "../../../components/common/SafeImage";

function SidebarHeader() {
  return (
    <div className="pb-6 border-b-2 primary-border-color">
        <Link to="/" className="flex gap-3 items-center">
            <SafeImage src="/images/logo.png" alt="لوگوی پنل سبز" width={40} height={40} loading="eager" frameClassName="size-10 rounded-md" />
            <span className="text-lg font-black text-zinc-900">پنل سبز</span>
        </Link>
    </div>
  )
}

export default SidebarHeader