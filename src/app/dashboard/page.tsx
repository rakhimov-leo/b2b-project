import Image from "next/image";
import { StatusPill } from "@/components/status-pill";
import { orders, statCards } from "@/lib/demo-data";

export const metadata = {
  title: "Kabinet",
  description: "B2B boshqaruv paneli — buyurtmalar va ko‘rsatkichlar.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm dark:border-slate-800">
        <div className="relative h-36 w-full sm:h-40">
          <Image
            src="/images/hero-b2b.svg"
            alt=""
            fill
            className="object-cover object-[center_30%] opacity-90"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Boshqaruv paneli
            </h1>
            <p className="mt-1 max-w-xl text-sm text-slate-300">
              Namuna ma’lumotlar. Haqiqiy KPI va buyurtmalar backenddan keladi.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
              {card.delta}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            So‘nggi buyurtmalar
          </h2>
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Demo
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-950 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3 sm:px-6">Buyurtma</th>
                <th className="px-4 py-3 sm:px-6">Mijoz</th>
                <th className="hidden px-4 py-3 sm:table-cell sm:px-6">Sana</th>
                <th className="px-4 py-3 sm:px-6">Summa</th>
                <th className="px-4 py-3 sm:px-6">Holat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {orders.map((o) => (
                <tr
                  key={o.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                >
                  <td className="px-4 py-4 font-mono text-xs font-medium text-slate-900 sm:px-6 dark:text-white">
                    {o.id}
                  </td>
                  <td className="px-4 py-4 text-slate-700 dark:text-slate-200">
                    {o.mijoz}
                    <div className="mt-1 text-xs text-slate-500 sm:hidden">
                      {o.sana}
                    </div>
                  </td>
                  <td className="hidden px-4 py-4 text-slate-600 sm:table-cell sm:px-6 dark:text-slate-400">
                    {o.sana}
                  </td>
                  <td className="px-4 py-4 text-slate-800 sm:px-6 dark:text-slate-200">
                    {o.summa} soʻm
                  </td>
                  <td className="px-4 py-4 sm:px-6">
                    <StatusPill status={o.holat} />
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
