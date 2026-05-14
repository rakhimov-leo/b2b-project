import Link from "next/link";
import { catalogItems } from "@/lib/demo-data";

export const metadata = {
  title: "Katalog",
  description: "B2B mahsulotlar katalogi (namuna ma’lumotlar).",
};

export default function CatalogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Mahsulot katalogi
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
            Opt narxlarni va ombor qoldiqlarini keyinchalik API orqali
            dinamik qilish mumkin. Hozircha demo jadval.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
        >
          Kabinetga o‘tish →
        </Link>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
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
  );
}
