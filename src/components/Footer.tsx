import Link from "next/link";

type FooterLink = {
  label: string;
  href: string;
  /** Da li je spoljašnji link (otvara <a> umesto <Link>). */
  external?: boolean;
  /** Prikazuje strelicu → pored teksta. */
  arrow?: boolean;
};

const columns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Čitaj",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Prvi koraci", href: "/blog/prvi-koraci", arrow: true },
      { label: "Zašto pišem", href: "/blog/zasto-pisem", arrow: true },
    ],
  },
  {
    heading: "Sajt",
    links: [
      { label: "Početna", href: "/" },
      { label: "O meni", href: "/o-meni" },
      { label: "Kontakt", href: "/kontakt" },
    ],
  },
  {
    heading: "Mreže",
    // TODO: zameni "#" stvarnim adresama svojih profila.
    links: [
      { label: "GitHub", href: "#", external: true },
      { label: "X (Twitter)", href: "#", external: true },
      { label: "Instagram", href: "#", external: true },
    ],
  },
];

function FooterAnchor({ link }: { link: FooterLink }) {
  const className =
    "inline-flex items-center gap-2 text-ink transition-colors hover:text-ink-soft";
  const content = (
    <>
      {link.label}
      {link.arrow && <span aria-hidden>→</span>}
    </>
  );

  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noreferrer noopener"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={link.href} className={className}>
      {content}
    </Link>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="rounded-t-[40px] bg-cream-dark text-ink sm:rounded-t-[56px]">
      <div className="mx-auto w-full max-w-7xl px-8 py-20 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Velika izjava */}
          <div>
            <p className="max-w-md font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Luka Ludus, mesto gde ideje dobiju formu reči i ostanu zapisane.
            </p>
            <p className="mt-10 text-ink-soft">
              Pisano u Srbiji.
              <br />
              Posvećeno radoznalima.
            </p>
          </div>

          {/* Kolone linkova */}
          {columns.map((column, i) => (
            <div key={column.heading}>
              <h3 className="text-base font-normal text-ink-soft">
                {column.heading}
              </h3>
              <ul className="mt-6 space-y-4 text-base">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterAnchor link={link} />
                  </li>
                ))}
              </ul>

              {/* "Kontaktiraj me" stoji ispod prve kolone */}
              {i === 0 && (
                <a
                  href="mailto:luka@ludusvibe.com"
                  className="mt-16 inline-block font-medium text-ink underline underline-offset-4 transition-colors hover:text-ink-soft"
                >
                  Kontaktiraj me
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Donja traka */}
        <div className="mt-20 grid grid-cols-1 gap-4 border-t border-ink/10 pt-8 text-sm text-ink-soft lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <p>© {year} Luka Ludus</p>
          {/* TODO: napravi ove stranice ili ukloni linkove. */}
          <a href="#" className="transition-colors hover:text-ink">
            Politika privatnosti
          </a>
          <a href="#" className="transition-colors hover:text-ink">
            Uslovi korišćenja
          </a>
        </div>
      </div>
    </footer>
  );
}
