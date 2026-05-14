import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Kirish",
  description: "B2B kabinetga kirish (namuna forma, backend yo‘q).",
};

export default function LoginPage() {
  return (
    <div className="mx-auto min-h-[calc(100vh-8rem)] max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-slate-950 lg:grid lg:min-h-[480px] lg:grid-cols-2">
        <div className="relative hidden min-h-[280px] lg:block">
          <Image
            src="/images/login-side.svg"
            alt="Kabinetga kirish illustratsiyasi"
            fill
            className="object-cover object-center"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
          <p className="absolute bottom-8 left-8 right-8 text-sm font-medium text-white/90">
            Korporativ savdo — bitta joydan buyurtma, narx va yetkazib berish
            jarayonlarini boshqiring.
          </p>
        </div>
        <div className="flex flex-col justify-center p-8 sm:p-10">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <Image
              src="/images/logo-mark.svg"
              alt=""
              width={40}
              height={40}
              className="rounded-lg"
              unoptimized
            />
            <span className="font-semibold text-slate-900 dark:text-white">
              UzTrade B2B
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Kabinetga kirish
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Bu sahifa faqat UI namunasi. Haqiqiy login uchun keyinroq autentifikatsiya
            ulashingiz mumkin.
          </p>
          <div className="mt-8 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Korporativ email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.uz"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-indigo-600/0 transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-600/15 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Parol
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-indigo-600/0 transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-600/15 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <Link
              href="/dashboard"
              className="flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Demo sifatida kabinetga o‘tish
            </Link>
          </div>
          <p className="mt-6 text-center text-xs text-slate-500 lg:text-left">
            <Link
              href="/"
              className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Bosh sahifaga qaytish
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
