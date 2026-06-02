import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import ShareButtons from "@/components/ShareButtons";
import { formatDate, getAllSlugs, getPostBySlug } from "@/lib/posts";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      images: post.cover ? [{ url: post.cover }] : undefined,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="bg-white">
      {post.cover && (
        <section className="relative flex h-[66vh] w-full items-center justify-center overflow-hidden">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* Zatamnjenje preko slike da bi se beli tekst čitao */}
          <div className="absolute inset-0 bg-black/60" />
          <h1 className="relative z-10 max-w-4xl px-6 text-center text-4xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl">
            {post.title}
          </h1>
        </section>
      )}

      <div className="mx-auto w-full max-w-3xl px-6 py-16">
        <Link
          href="/blog"
          className="text-sm text-ink-soft transition-colors hover:text-ink"
        >
          ← Nazad na blog
        </Link>

        <article className="mt-8">
          <header className="mb-8">
            {post.date && (
              <time dateTime={post.date} className="text-sm text-ink-soft">
                {formatDate(post.date)}
              </time>
            )}
            {!post.cover && (
              <h1 className="mt-2 text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                {post.title}
              </h1>
            )}
          </header>

          <div className="prose prose-stone max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </div>

          <ShareButtons title={post.title} />
        </article>
      </div>
    </main>
  );
}
