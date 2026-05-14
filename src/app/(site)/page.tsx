import Link from "next/link";

const features = [
  {
    title: "Opt narxlash va chegirmalar",
    body: "Mijoz guruhlari bo‘yicha shartnomalar, hajm bo‘yicha chegirmalar va valyuta qoidalari.",
  },
  {
    title: "Buyurtma va hisobotlar",
    body: "B2B buyurtmalar, qoldiqlar va to‘lovlar bo‘yicha aniq va tezkor ko‘rinish.",
  },
  {
    title: "Integratsiya uchun tayyor",
    body: "Keyinchalik ERP, CRM yoki ombor tizimlari bilan REST API orqali bog‘lash oson.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
          Korporativ savdo
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          B2B savdo uchun zamonaviy kabinet va katalog
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          UzTrade B2B — yetkazib beruvchilar va xaridorlar o‘rtasidagi buyurtmalar,
          narxlash va hujjatlar oqimini bir joyda boshqarish uchun namuna interfeys.
          GitHub repozitoriyasiga qo‘shib, o‘zingizning backend va dizayn
          qatlamlaringizni ulang.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
          >
            Dashboardni ochish
          </Link>
          <Link
            href="/katalog"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600"
          >
            Mahsulot katalogi
          </Link>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-3 sm:px-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-100 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                {f.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-indigo-600 px-8 py-10 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Loyihani GitHubga yuklang
            </h2>
            <p className="mt-2 max-w-xl text-indigo-100">
              README ichida o‘rnatish va build buyruqlari bor. Vercel yoki boshqa
              hostingda bir bosqichda chiqarishingiz mumkin.
            </p>
          </div>
          <Link
            href="/kirish"
            className="inline-flex shrink-0 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Kirish sahifasi (UI)
          </Link>
        </div>
      </section>
    </div>
  );
}
