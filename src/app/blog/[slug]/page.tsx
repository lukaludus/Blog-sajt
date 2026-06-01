import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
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
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <Link
        href="/blog"
        className="text-sm text-ink-soft transition-colors hover:text-ink"
      >
        ← Nazad na blog
      </Link>

      <article className="mt-8">
        <header className="mb-8">
          {post.date && (
            <time
              dateTime={post.date}
              className="text-sm text-ink-soft"
            >
              {formatDate(post.date)}
            </time>
          )}
          <h1 className="mt-2 text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            {post.title}
          </h1>
        </header>

        {post.cover && (
          <div className="relative mb-10 aspect-[1200/630] w-full overflow-hidden rounded-xl border border-ink/10">
            <Image
              src={post.cover}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        <div className="prose prose-stone max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
    </main>
  );
}
