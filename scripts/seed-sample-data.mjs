// Seed realistic Persian sample users/products onto the real API so the
// dashboard looks complete. Safe to re-run: existing usernames/titles are
// skipped, nothing is deleted.
//
// Usage:  node scripts/seed-sample-data.mjs
//         VITE_API_BASE_URL=https://example.com/api node scripts/seed-sample-data.mjs

const BASE = (process.env.VITE_API_BASE_URL || "https://react-js-cms.iran.liara.run/api").replace(/\/$/, "");

const users = [
  { firstname: "سارا", lastname: "محمدی", username: "sara.mohammadi", email: "sara.mohammadi@example.com", age: 28, city: "تهران" },
  { firstname: "علی", lastname: "رضایی", username: "ali.rezaei", email: "ali.rezaei@example.com", age: 34, city: "مشهد" },
  { firstname: "مریم", lastname: "حسینی", username: "maryam.hosseini", email: "maryam.hosseini@example.com", age: 25, city: "اصفهان" },
  { firstname: "رضا", lastname: "کریمی", username: "reza.karimi", email: "reza.karimi@example.com", age: 41, city: "شیراز" },
  { firstname: "زهرا", lastname: "احمدی", username: "zahra.ahmadi", email: "zahra.ahmadi@example.com", age: 31, city: "تبریز" },
  { firstname: "محمد", lastname: "صادقی", username: "mohammad.sadeghi", email: "mohammad.sadeghi@example.com", age: 29, city: "کرج" },
  { firstname: "فاطمه", lastname: "نجفی", username: "fatemeh.najafi", email: "fatemeh.najafi@example.com", age: 23, city: "قم" },
  { firstname: "امیر", lastname: "موسوی", username: "amir.mousavi", email: "amir.mousavi@example.com", age: 37, city: "اهواز" },
  { firstname: "نگار", lastname: "قاسمی", username: "negar.ghasemi", email: "negar.ghasemi@example.com", age: 26, city: "رشت" },
  { firstname: "حسین", lastname: "عزیزی", username: "hossein.azizi", email: "hossein.azizi@example.com", age: 45, city: "کرمان" },
];

const products = [
  { title: "گوشی موبایل سامسونگ گلکسی A55", price: 18500000, isPublished: true, description: "گوشی میان‌رده با نمایشگر ۱۲۰ هرتزی و دوربین ۵۰ مگاپیکسلی", entity: 24 },
  { title: "لپ‌تاپ ایسوس ویووبوک ۱۵", price: 42000000, isPublished: true, description: "لپ‌تاپ مناسب کار روزمره و برنامه‌نویسی با پردازنده نسل جدید", entity: 12 },
  { title: "هدفون بی‌سیم سونی WH-1000XM5", price: 13900000, isPublished: true, description: "هدفون نویزکنسلینگ با باتری ۳۰ ساعته", entity: 38 },
  { title: "ساعت هوشمند شیائومی واچ S3", price: 5600000, isPublished: true, description: "ساعت هوشمند با پایش ضربان قلب و خواب", entity: 57 },
  { title: "کیبورد مکانیکی ردراگون K552", price: 2850000, isPublished: true, description: "کیبورد گیمینگ مکانیکی با نورپردازی RGB", entity: 73 },
  { title: "ماوس لاجیتک MX Master 3S", price: 4900000, isPublished: true, description: "ماوس ارگونومیک بی‌سیم مناسب کار حرفه‌ای", entity: 45 },
  { title: "مانیتور ال‌جی ۲۷ اینچ 4K", price: 19800000, isPublished: true, description: "مانیتور 4K با پنل IPS و پوشش رنگ بالا", entity: 9 },
  { title: "تبلت اپل آیپد نسل دهم", price: 24500000, isPublished: true, description: "تبلت ۱۰٫۹ اینچی مناسب مطالعه و طراحی", entity: 16 },
  { title: "اسپیکر بلوتوثی جی‌بی‌ال فلیپ ۶", price: 7200000, isPublished: false, description: "اسپیکر ضدآب قابل حمل با صدای قدرتمند", entity: 31 },
  { title: "هارد اکسترنال وسترن دیجیتال ۲ ترابایت", price: 4300000, isPublished: true, description: "هارد قابل حمل USB 3 برای پشتیبان‌گیری", entity: 64 },
];

async function getList(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`GET ${path} -> HTTP ${res.status}`);
  const data = await res.json();
  return Array.isArray(data) ? data : data.data || [];
}

async function seed(path, samples, key) {
  const existing = await getList(path);
  const seen = new Set(existing.map((item) => item[key]));
  let added = 0;
  for (const sample of samples) {
    if (seen.has(sample[key])) continue;
    const res = await fetch(`${BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sample),
    });
    if (!res.ok) throw new Error(`POST ${path} (${sample[key]}) -> HTTP ${res.status}`);
    added += 1;
    console.log(`+ ${path}: ${sample[key]}`);
  }
  const total = (await getList(path)).length;
  console.log(`${path}: ${added} نمونه اضافه شد، مجموع فعلی ${total}`);
  return total;
}

try {
  console.log(`در حال سید روی ${BASE} ...`);
  await seed("/users", users, "username");
  await seed("/products", products, "title");
  console.log("تمام شد ✅ داشبورد را رفرش کنید.");
} catch (err) {
  console.error(`خطا: ${err.message}`);
  console.error("اتصال اینترنت و آدرس API را بررسی کنید و دوباره اجرا کنید.");
  process.exit(1);
}
