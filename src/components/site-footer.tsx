export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white py-10 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} UzTrade B2B — korporativ savdo portali (namuna).</p>
        <p className="text-slate-400">
          GitHub uchun portfolio loyihasi. Backend va autentifikatsiya keyingi bosqichda
          ulash mumkin.
        </p>
      </div>
    </footer>
  );
}
