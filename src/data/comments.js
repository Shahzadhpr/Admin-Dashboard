export const commentStatuses = [
  { label: "در انتظار تایید", value: "PENDING" },
  { label: "تایید شده", value: "APPROVED" },
  { label: "رد شده", value: "REJECTED" },
];

export const commentsTableHeadRow = [
  "شناسه",
  "کاربر",
  "محصول",
  "متن کامنت",
  "امتیاز",
  "وضعیت",
  "تاریخ",
  "عملیات",
];

const commentRows = [
  [1, "پیمان احمدی", "peymangeek@gmail.com", "آیفون 17 پرومکس نارنجی", "کیفیت دوربینش فوق‌العاده‌ست، ارزش خرید داره.", 5, "APPROVED", "1404/11/01"],
  [2, "رضا احمدی", "reza2@example.com", "Samsung S24 Ultra", "باتریش نسبت به مدل قبلی خیلی بهتر شده.", 4, "APPROVED", "1404/11/02"],
  [3, "محمد حسینی", "mohammad3@example.com", "Xiaomi Note 14 Pro", "قیمتش نسبت به امکاناتش مناسبه ولی ارسال دیر شد.", 3, "PENDING", "1404/11/03"],
  [4, "زهرا رضایی", "zahra4@example.com", "Google Pixel 9 Pro", "عکس‌های شبش واقعا چشمگیره.", 5, "APPROVED", "1404/11/03"],
  [5, "سارا مرادی", "sara5@example.com", "OnePlus 13", "شارژ سریعش عالیه، نیم ساعته فول می‌شه.", 5, "PENDING", "1404/11/04"],
  [6, "امیر جلالی", "amir6@example.com", "Oppo Find X8 Pro", "طراحیش قشنگه اما قاب محافظ سخت پیدا می‌شه.", 4, "APPROVED", "1404/10/29"],
  [7, "علی رضایی", "ali7@example.com", "آیفون 17 پرومکس نارنجی", "رنگ نارنجیش توی عکس قشنگ‌تر از واقعیته.", 3, "REJECTED", "1404/10/28"],
  [8, "زهرا حسینی", "zahra16@example.com", "Samsung S22 Ultra", "برای کار روزمره هنوز کاملا جواب می‌ده.", 4, "APPROVED", "1404/10/30"],
  [9, "امیر محمدی", "amir18@example.com", "Google Pixel 7 Pro", "نرم‌افزار خالص گوگل تجربه متفاوتیه.", 5, "PENDING", "1404/11/05"],
  [10, "رضا محمدی", "reza20@example.com", "Nokia X30", "ساخت بدنه‌اش محکمه و خوش‌دسته.", 4, "APPROVED", "1404/11/01"],
  [11, "سارا رضایی", "sara17@example.com", "Motorola Edge 50 Pro", "صفحه نمایشش روشن و شفافه.", 4, "PENDING", "1404/11/05"],
  [12, "محمد احمدی", "mohammad15@example.com", "Xiaomi Note 14 Pro", "اسپیکرش ضعیف‌تر از چیزی بود که انتظار داشتم.", 2, "REJECTED", "1404/10/26"],
];

export const comments = commentRows.map(
  ([id, fullName, email, product, body, rating, status, date]) => ({
    id,
    user: { fullName, email, profile: "/images/profile-avatar-user.jpg" },
    product,
    body,
    rating,
    status,
    date,
  })
);

export default comments;
