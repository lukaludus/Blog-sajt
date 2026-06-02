import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-ink"
        >
          Luka Ludus
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-ink-soft">
          <Link href="/" className="transition-colors hover:text-ink">
            Početna
          </Link>
          <Link href="/o-meni" className="transition-colors hover:text-ink">
            O meni
          </Link>
          <Link href="/blog" className="transition-colors hover:text-ink">
            Blog
          </Link>
          <Link href="/kontakt" className="transition-colors hover:text-ink">
            Kontakt
          </Link>
        </nav>
      </div>
    </header>
  );
}
