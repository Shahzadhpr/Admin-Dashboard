import { AVATAR_URL } from "../../../data/constants";
import SafeImage from "../../../components/common/SafeImage";

function Profile() {
  return (
    <div
      tabIndex="0"
      className="flex shrink-0 focus-within:ring-2 focus-within:ring-black/20 cursor-pointer items-center gap-2 select-none p-3 hover:bg-black/5 rounded-md duration-150">
      <div className="size-10 shrink-0">
        <SafeImage
          src={AVATAR_URL}
          fallbackSrc={AVATAR_URL}
          alt="عکس پروفایل مدیر"
          width={40}
          height={40}
          loading="eager"
          frameClassName="size-full rounded-full"
        />
      </div>
      <div className="hidden min-w-0 sm:block">
        <p className="text-sm font-bold">شهزاد حسن‌پور</p>
        <p className="text-xs text-gray-600">مدیرعامل</p>
      </div>
    </div>
  )
}

export default Profile