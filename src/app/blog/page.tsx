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
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-black dark:text-zinc-50">
          Blog
        </h1>
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
          Beleške, vodiči i razmišljanja — sve na jednom mestu.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">
          Još nema objavljenih postova. Uskoro stiže prvi!
        </p>
      ) : (
        <div className="flex flex-col gap-12">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </main>
  );
}
