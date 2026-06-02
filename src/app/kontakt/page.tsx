import type { Metadata } from "next";
import Newsletter from "@/components/Newsletter";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Javi se — predlog teme, pitanje ili samo pozdrav. Prijavi se i na newsletter.",
};

const channels = [
  {
    label: "Email",
    value: "luka@ludusvibe.com",
    href: "mailto:luka@ludusvibe.com",
  },
  {
    label: "Instagram",
    value: "@ludusvibe",
    // TODO: zameni stvarnom adresom profila.
    href: "#",
  },
  {
    label: "X (Twitter)",
    value: "@ludusvibe",
    // TODO: zameni stvarnom adresom profila.
    href: "#",
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1">
      {/* Uvod */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-28">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-widest text-ink-soft">
              Kontakt
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-tight text-ink sm:text-6xl">
              Hajde da pričamo.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-ink-soft">
              Imaš pitanje, predlog teme ili samo želiš da se javiš? Piši mi —
              uvek sam otvoren za razgovor. Najbrže ću odgovoriti na mejl.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-3">
            {channels.map((channel, i) => (
              <Reveal key={channel.label} delay={i * 100}>
                <a
                  href={channel.href}
                  className="flex h-full flex-col gap-2 bg-white p-8 transition-colors hover:bg-cream-light"
                  {...(channel.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                >
                  <span className="text-sm font-medium uppercase tracking-widest text-ink-soft">
                    {channel.label}
                  </span>
                  <span className="text-lg font-medium text-ink">
                    {channel.value}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter prijava */}
      <Newsletter dark />
    </main>
  );
}
