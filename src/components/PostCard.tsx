import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group">
      <Link href={`/blog/${post.slug}`} className="block">
        {post.cover && (
          <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-xl border border-ink/10">
            <Image
              src={post.cover}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        )}
        <div className="mt-4">
          {post.date && (
            <time
              dateTime={post.date}
              className="text-sm text-ink-soft"
            >
              {formatDate(post.date)}
            </time>
          )}
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-ink-soft">
            {post.title}
          </h2>
          {post.description && (
            <p className="mt-2 text-ink-soft">
              {post.description}
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}
