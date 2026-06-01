import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "O meni",
  description: "Nešto više o meni i ovom blogu.",
};

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      <article className="prose prose-stone mx-auto max-w-3xl px-6 py-16">
        <h1>O meni</h1>

        <div className="not-prose my-10 overflow-hidden rounded-2xl border border-ink/10 shadow-sm">
          <video
            src="/video-o-meni.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="aspect-video w-full bg-ink"
          />
        </div>

        <p>
          Zdravo! Ja sam Luka. Ovo je moj lični kutak na internetu gde pišem o
          stvarima koje me zanimaju.
        </p>

        <p>
          <em>
            Ovo je placeholder tekst — zameni ga svojom pričom. Možeš da napišeš
            ko si, čime se baviš i zašto si pokrenuo ovaj blog.
          </em>
        </p>

        <h2>Čime se bavim</h2>
        <p>
          Ovde opiši svoje interese, posao ili projekte. Slobodno koristi listu:
        </p>
        <ul>
          <li>Prva stvar kojom se baviš</li>
          <li>Druga stvar</li>
          <li>Treća stvar</li>
        </ul>

        <h2>Kontakt</h2>
        <p>
          Najlakše me je naći putem mejla:{" "}
          <a href="mailto:luka@ludusvibe.com">luka@ludusvibe.com</a>.
        </p>
      </article>
    </main>
  );
}
