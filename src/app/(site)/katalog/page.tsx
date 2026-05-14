import Image from "next/image";
import Link from "next/link";
import { catalogItems } from "@/lib/demo-data";

export const metadata = {
  title: "Katalog",
  description: "B2B mahsulotlar katalogi (namuna ma’lumotlar).",
};

export default function CatalogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-10 text-white shadow-md sm:px-10 dark:border-slate-700">
        <div className="absolute right-0 top-0 h-full w-1/2 max-w-md opacity-30">
          <Image
            src="/images/hero-b2b.svg"
            alt=""
            fill
            className="object-cover object-left"
            unoptimized
          />
        </div>
        <div className="relative max-w-lg">
          <h1 className="text-3xl font-bold tracking-tight">Mahsulot katalogi</h1>
          <p className="mt-2 text-indigo-100">
            Opt narxlarni va ombor qoldiqlarini keyinchalik API orqali dinamik qilish
            mumkin. Quyida vizual kartochkalar va jadval — portfolio uchun namuna.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-flex text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            Kabinetga o‘tish →
          </Link>
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {catalogItems.map((row) => (
          <article
            key={row.sku}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-indigo-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-950 dark:hover:border-indigo-900"
          >
            <div className="relative aspect-[5/4] w-full bg-slate-100 dark:bg-slate-900">
              <Image
                src={row.rasm}
                alt={row.nomi}
                fill
                className="object-contain p-4 transition duration-300 group-hover:scale-[1.02]"
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                unoptimized
              />
            </div>
            <div className="flex flex-1 flex-col border-t border-slate-100 p-4 dark:border-slate-800">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                {row.sku}
              </p>
              <h2 className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
                {row.nomi}
              </h2>
              <p className="mt-2 text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {row.narx}{" "}
                <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                  soʻm
                </span>
              </p>
              <p className="mt-auto pt-3 text-sm text-slate-500 dark:text-slate-400">
                Ombor: {row.ombor}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="border-b border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900 sm:px-6">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Qisqa ro‘yxat (jadval)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-950 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3 sm:px-6">Mahsulot</th>
                <th className="hidden px-4 py-3 sm:table-cell sm:px-6">SKU</th>
                <th className="px-4 py-3 sm:px-6">Opt narxi</th>
                <th className="hidden px-4 py-3 md:table-cell md:px-6">Ombor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {catalogItems.map((row) => (
                <tr
                  key={row.sku}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-900/50"
                >
                  <td className="px-4 py-4 font-medium text-slate-900 sm:px-6 dark:text-white">
                    {row.nomi}
                    <div className="mt-1 text-xs font-normal text-slate-500 sm:hidden">
                      {row.sku}
                    </div>
                  </td>
                  <td className="hidden px-4 py-4 text-slate-600 sm:table-cell sm:px-6 dark:text-slate-300">
                    {row.sku}
                  </td>
                  <td className="px-4 py-4 text-slate-800 sm:px-6 dark:text-slate-200">
                    {row.narx} soʻm
                  </td>
                  <td className="hidden px-4 py-4 text-slate-600 md:table-cell md:px-6 dark:text-slate-400">
                    {row.ombor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
