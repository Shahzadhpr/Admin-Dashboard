import { AVATAR_URL } from "../../../data/constants";

function Profile() {
  return (
    <div
      tabIndex="0"
      className="flex focus-within:ring-2 focus-within:ring-black/20 cursor-pointer items-center gap-2 select-none p-3 hover:bg-black/5 rounded-md duration-150">
      <div className="size-10">
        <img
          className="size-full rounded-full object-cover"
          src={AVATAR_URL}
          alt="عکس پروفایل مدیر"
          width={40}
          height={40}
          decoding="async"
        />
      </div>
      <div className="hidden sm:block">
        <p className="text-sm font-bold">شهزاد حسن‌پور</p>
        <p className="text-xs text-gray-600">مدیرعامل</p>
      </div>
    </div>
  )
}

export default Profile