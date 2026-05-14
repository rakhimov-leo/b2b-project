import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "Opt narxlash va chegirmalar",
    body: "Mijoz guruhlari bo‘yicha shartnomalar, hajm bo‘yicha chegirmalar va valyuta qoidalari.",
    image: "/images/feature-pricing.svg",
  },
  {
    title: "Buyurtma va hisobotlar",
    body: "B2B buyurtmalar, qoldiqlar va to‘lovlar bo‘yicha aniq va tezkor ko‘rinish.",
    image: "/images/feature-orders.svg",
  },
  {
    title: "Integratsiya uchun tayyor",
    body: "Keyinchalik ERP, CRM yoki ombor tizimlari bilan REST API orqali bog‘lash oson.",
    image: "/images/feature-api.svg",
  },
] as const;

export default function HomePage() {
  return (
    <div className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
              Korporativ savdo
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              B2B savdo uchun zamonaviy kabinet va katalog
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              UzTrade B2B — yetkazib beruvchilar va xaridorlar o‘rtasidagi buyurtmalar,
              narxlash va hujjatlar oqimini bir joyda boshqarish uchun namuna interfeys.
              GitHub repozitoriyasida ko‘rinadigan vizual va tuzilma namunasi.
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
          </div>
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-200/50 to-violet-200/40 blur-2xl dark:from-indigo-900/30 dark:to-violet-900/20" aria-hidden />
            <Image
              src="/images/hero-b2b.svg"
              alt="B2B savdo va logistika diagrammasi (namuna illustratsiya)"
              width={720}
              height={440}
              className="relative w-full rounded-2xl border border-slate-200/80 shadow-xl dark:border-slate-700/80"
              priority
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3 sm:gap-10 sm:px-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div className="relative h-28 w-full bg-gradient-to-br from-white to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <Image
                  src={f.image}
                  alt=""
                  fill
                  className="object-cover object-center opacity-95"
                  sizes="(max-width:768px) 100vw, 33vw"
                  unoptimized
                />
              </div>
              <div className="p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {f.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {f.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="overflow-hidden rounded-2xl bg-indigo-600 shadow-lg">
          <div className="grid gap-8 p-8 sm:grid-cols-2 sm:items-center sm:gap-10 sm:p-10">
            <div className="relative hidden h-44 sm:block">
              <Image
                src="/images/hero-b2b.svg"
                alt=""
                fill
                className="rounded-xl object-cover object-left opacity-90"
                unoptimized
              />
            </div>
            <div className="text-white">
              <h2 className="text-2xl font-bold tracking-tight">
                Loyihani GitHubga yuklang
              </h2>
              <p className="mt-2 max-w-xl text-indigo-100">
                README ichida o‘rnatish va build buyruqlari bor. Vercel yoki boshqa
                hostingda bir bosqichda chiqarishingiz mumkin.
              </p>
              <Link
                href="/kirish"
                className="mt-6 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
              >
                Kirish sahifasi (UI)
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
