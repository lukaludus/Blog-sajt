"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";

/** Slike za vrteću galeriju (smeštene u public/images). */
const gallery = [
  { src: "/images/newsletter%201.jpg", alt: "Iz zajednice — fotografija 1" },
  { src: "/images/newsletter%202.jpg", alt: "Iz zajednice — fotografija 2" },
  { src: "/images/newsletter%203.jpg", alt: "Iz zajednice — fotografija 3" },
  { src: "/images/newsletter%204.jpg", alt: "Iz zajednice — fotografija 4" },
  { src: "/images/newsletter%205.jpg", alt: "Iz zajednice — fotografija 5" },
  { src: "/images/newsletter%206.jpg", alt: "Iz zajednice — fotografija 6" },
  { src: "/images/newsletter%207.jpg", alt: "Iz zajednice — fotografija 7" },
  { src: "/images/newsletter%208.jpg", alt: "Iz zajednice — fotografija 8" },
];

type Status = "idle" | "loading" | "success" | "error";

type NewsletterProps = {
  /** Tamna podloga (npr. na Kontakt stranici) umesto svetle. */
  dark?: boolean;
};

/**
 * Sekcija za prijavu na newsletter sa galerijom koja se kontinuirano vrti
 * (auto-marquee, pauza na hover — po uzoru na patta.nl). Forma se šalje na
 * /api/newsletter koja preko Resend-a dodaje email u audience.
 */
export default function Newsletter({ dark = false }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || status === "loading") return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Nešto nije u redu. Pokušaj ponovo.");
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Greška u mreži. Pokušaj ponovo.");
    }
  }

  const subtle = dark ? "text-cream/60" : "text-ink-soft";

  // Dupliramo listu da bi petlja bila besšavna (animacija pomera za -50%).
  const reel = [...gallery, ...gallery];

  return (
    <section
      className={
        dark
          ? "overflow-hidden bg-ink text-cream"
          : "overflow-hidden border-t border-ink/10 bg-cream-light text-ink"
      }
    >
      <div className="mx-auto w-full max-w-5xl px-6 pt-24 text-center">
        <Reveal>
          <p
            className={`text-xs font-semibold uppercase tracking-[0.25em] ${subtle}`}
          >
            Pridruži se zajednici
          </p>
          <h2 className="mt-4 text-4xl font-medium tracking-tight sm:text-6xl">
            Hajde da se povežemo
          </h2>
        </Reveal>
      </div>

      {/* Vrteća galerija — puna širina ekrana, sama se pomera */}
      <div className="mt-14 overflow-hidden">
        <div className="marquee-track flex w-max gap-4 sm:gap-6">
          {reel.map((image, i) => (
            <div
              key={i}
              className="relative aspect-[3/4] w-44 shrink-0 overflow-hidden rounded-2xl shadow-lg sm:w-60 lg:w-72"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                draggable={false}
                sizes="(max-width: 640px) 11rem, (max-width: 1024px) 15rem, 18rem"
                className="select-none object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Forma za prijavu */}
      <div className="mx-auto w-full max-w-5xl px-6 pb-24 text-center">
        <Reveal>
          {status === "success" ? (
            <p className="mx-auto mt-14 max-w-md text-lg">
              Hvala što si se prijavio/la! 🎉 Javljam se uskoro.
            </p>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-14 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email adresa
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email*"
                className={`flex-1 rounded-full border px-5 py-3 text-sm outline-none transition-colors focus:ring-2 ${
                  dark
                    ? "border-cream/20 bg-cream/5 text-cream placeholder:text-cream/40 focus:border-cream/40 focus:ring-cream/20"
                    : "border-ink/15 bg-white text-ink placeholder:text-ink-soft focus:border-ink/30 focus:ring-ink/10"
                }`}
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className={`shrink-0 rounded-full px-7 py-3 text-sm font-medium uppercase tracking-wide transition-colors disabled:opacity-60 ${
                  dark
                    ? "bg-cream text-ink hover:bg-cream-light"
                    : "bg-ink text-cream hover:bg-ink/90"
                }`}
              >
                {status === "loading" ? "Šaljem…" : "Prijavi se"}
              </button>
            </form>
          )}
          {status === "error" && (
            <p className="mt-4 text-xs text-red-500">{message}</p>
          )}
          <p className={`mt-4 text-xs ${subtle}`}>
            Poštujemo tvoju privatnost. Odjavi se kad god poželiš.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
