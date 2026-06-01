import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Svi postovi sa bloga.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="flex-1 bg-white">
      <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <header className="mb-12">
        <h1 className="text-4xl font-semibold tracking-tight text-ink">
          Blog
        </h1>
        <p className="mt-3 text-lg text-ink-soft">
          Beleške, vodiči i razmišljanja — sve na jednom mestu.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-ink-soft">
          Još nema objavljenih postova. Uskoro stiže prvi!
        </p>
      ) : (
        <div className="flex flex-col gap-12">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
      </div>
    </main>
  );
}
