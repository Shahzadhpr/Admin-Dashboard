import { Link } from "react-router";
import useTitle from "../../hooks/useTitle";

function NotFound() {
  useTitle("صفحه پیدا نشد");
  return (
    <div className="container pb-16">
      <section className="bg-white border primary-border-color rounded-2xl shadow-sm px-6 py-16 sm:py-24 text-center">
        <p className="text-7xl sm:text-8xl font-black text-teal-600">۴۰۴</p>
        <h2 className="mt-5 text-xl sm:text-2xl font-bold text-zinc-900">صفحه مورد نظر پیدا نشد</h2>
        <p className="mt-3 text-sm sm:text-base text-zinc-500">
          آدرس وارد شده وجود ندارد یا صفحه جابه‌جا شده است.
        </p>
        <Link to="/" className="inline-block mt-8 text-white primary-bg px-6 py-3 text-sm rounded-md">
          بازگشت به داشبورد
        </Link>
      </section>
    </div>
  );
}

export default NotFound;
