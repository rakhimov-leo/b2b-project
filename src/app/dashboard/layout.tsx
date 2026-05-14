import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Umumiy" },
  { href: "/katalog", label: "Katalog" },
  { href: "/", label: "Sayt" },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
      <aside className="hidden w-56 shrink-0 border-r border-slate-200 bg-white px-4 py-6 dark:border-slate-800 dark:bg-slate-900 md:block">
        <Link href="/" className="flex items-center gap-2 px-2 font-semibold text-slate-900 dark:text-white">
          <Image
            src="/images/logo-mark.svg"
            alt="UzTrade B2B"
            width={32}
            height={32}
            className="rounded-lg"
            unoptimized
          />
          UzTrade B2B
        </Link>
        <nav className="mt-8 flex flex-col gap-1 text-sm font-medium">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 md:hidden">
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            Kabinet
          </span>
          <Link
            href="/"
            className="text-sm font-medium text-indigo-600 dark:text-indigo-400"
          >
            Sayt
          </Link>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
