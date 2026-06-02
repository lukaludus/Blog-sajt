import Link from "next/link";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import ScrollQuote from "@/components/ScrollQuote";
import Newsletter from "@/components/Newsletter";
import { getAllPosts } from "@/lib/posts";

const features = [
  {
    title: "Dubinski vodiči",
    description:
      "Korak-po-korak objašnjenja kroz koja sam i sam prošao — bez preskakanja dosadnih delova.",
  },
  {
    title: "Iskrena razmišljanja",
    description:
      "Beleške o tome šta funkcioniše, a šta ne. Mišljenja se menjaju, i to je u redu.",
  },
  {
    title: "Praktične beleške",
    description:
      "Kratki zapisi i recepti koje i sam koristim kad zaboravim kako se nešto radi.",
  },
];

export default function Home() {
  const posts = getAllPosts();
  const latestPosts = posts.slice(0, 3);

  const stats = [
    { to: posts.length, suffix: "", label: "Objavljenih tekstova" },
    { to: 4, suffix: "", label: "Oblasti koje pokrivam" },
    { to: 100, suffix: "%", label: "Autorskog sadržaja" },
  ];

  return (
    <main className="flex-1">
      {/* Hero sa video pozadinom */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-ink text-cream">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/video%20landing.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
        {/* Zatamnjenje preko videa radi čitljivosti */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"
        />
        <div className="relative mx-auto w-full max-w-5xl px-6 py-28">
          <p className="text-sm font-medium uppercase tracking-widest text-cream/60">
            Lični blog
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-medium tracking-tight drop-shadow sm:text-7xl">
            Beleške, vodiči i razmišljanja koja vrede tvog vremena.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-cream/80">
            Zdravo, ja sam Luka. Ovde pišem o stvarima koje me zanimaju — od
            tehnologije do svakodnevnih opservacija. Bez buke, samo sadržaj.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 text-sm font-medium">
            <Link
              href="/blog"
              className="rounded-full bg-cream px-6 py-3 text-ink transition-colors hover:bg-cream-light"
            >
              Pročitaj blog
            </Link>
            <Link
              href="/o-meni"
              className="rounded-full border border-cream/30 px-6 py-3 text-cream backdrop-blur transition-colors hover:bg-cream/10"
            >
              Upoznaj me
            </Link>
          </div>
        </div>

        {/* Indikator za skrolovanje */}
        <div
          aria-hidden
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-cream/50"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Statistika — brojevi se "namotaju" pri skrolu */}
      <section className="border-b border-ink/10 bg-white">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 divide-y divide-ink/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 py-12 text-center">
              <div className="text-5xl font-semibold tracking-tight text-ink tabular-nums">
                <Counter to={stat.to} suffix={stat.suffix} />
              </div>
              <div className="mt-3 text-sm text-ink-soft">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Citat sa paralaks efektom pri skrolu */}
      <ScrollQuote />

      {/* Feature kartice — otkrivaju se uz stagger */}
      <section className="border-t border-ink/10 bg-cream-dark py-24">
        <div className="mx-auto w-full max-w-5xl px-6">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-ink">
              Šta ćeš ovde naći
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {features.map((feature, i) => (
              <Reveal key={feature.title} delay={i * 120}>
                <div className="h-full rounded-2xl border border-ink/10 bg-white p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                  <h3 className="text-lg font-semibold text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-ink-soft">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Najnoviji tekstovi */}
      {latestPosts.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto w-full max-w-5xl px-6 py-24">
          <Reveal>
            <div className="mb-12 flex items-baseline justify-between">
              <h2 className="text-3xl font-semibold tracking-tight text-ink">
                Najnoviji tekstovi
              </h2>
              <Link
                href="/blog"
                className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              >
                Svi tekstovi →
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 120}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>
          </div>
        </section>
      )}

      {/* Newsletter — prijava sa galerijom koja se prevlači */}
      <Newsletter />

      {/* CTA */}
      <section className="bg-ink text-cream">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 px-6 py-20 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              Imaš pitanje? Hajde da pričamo.
            </h2>
            <p className="mt-3 text-cream/70">
              Uvek sam otvoren za razgovor, predlog teme ili samo pozdrav.
            </p>
          </div>
          <a
            href="mailto:luka@ludusvibe.com"
            className="shrink-0 rounded-full bg-cream px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-cream-light"
          >
            Pošalji poruku
          </a>
        </div>
      </section>
    </main>
  );
}
