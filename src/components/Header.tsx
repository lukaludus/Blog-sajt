import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/[.08] bg-white/80 backdrop-blur dark:border-white/[.145] dark:bg-black/80">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-black dark:text-zinc-50"
        >
          Luka Ludus
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link
            href="/"
            className="transition-colors hover:text-black dark:hover:text-zinc-50"
          >
            Početna
          </Link>
          <Link
            href="/o-meni"
            className="transition-colors hover:text-black dark:hover:text-zinc-50"
          >
            O meni
          </Link>
          <Link
            href="/blog"
            className="transition-colors hover:text-black dark:hover:text-zinc-50"
          >
            Blog
          </Link>
        </nav>
      </div>
    </header>
  );
}
