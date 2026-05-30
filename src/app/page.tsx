import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <section className="border-b border-black/[.08] pb-12 dark:border-white/[.145]">
        <h1 className="text-4xl font-bold tracking-tight text-black sm:text-5xl dark:text-zinc-50">
          Zdravo, ja sam Luka.
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          Dobrodošli na moj blog. Ovde pišem beleške, vodiče i razmišljanja o
          stvarima koje me zanimaju.
        </p>
        <div className="mt-6 flex gap-4 text-sm font-medium">
          <Link
            href="/blog"
            className="rounded-full bg-black px-5 py-2.5 text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-200"
          >
            Pročitaj blog
          </Link>
          <Link
            href="/o-meni"
            className="rounded-full border border-black/[.08] px-5 py-2.5 text-black transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:text-zinc-50 dark:hover:bg-white/[.06]"
          >
            O meni
          </Link>
        </div>
      </section>

      {latestPosts.length > 0 && (
        <section className="pt-12">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-black dark:text-zinc-50">
              Najnoviji postovi
            </h2>
            <Link
              href="/blog"
              className="text-sm font-medium text-zinc-500 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Svi postovi →
            </Link>
          </div>
          <div className="flex flex-col gap-12">
            {latestPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
