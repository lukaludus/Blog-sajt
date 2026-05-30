import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description: string;
  cover: string;
};

export type Post = PostMeta & {
  content: string;
};

/** Vraća sve slug-ove (imena .md fajlova bez ekstenzije). */
export function getAllSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

/** Učitava jedan post po slug-u; vraća null ako ne postoji. */
export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "",
    description: data.description ?? "",
    cover: data.cover ?? "",
    content,
  };
}

/** Vraća metapodatke svih postova, sortirane po datumu opadajuće. */
export function getAllPosts(): PostMeta[] {
  return getAllSlugs()
    .map((slug) => {
      const post = getPostBySlug(slug);
      if (!post) return null;
      // Izostavi sirovi sadržaj iz liste.
      const { content: _content, ...meta } = post;
      void _content;
      return meta;
    })
    .filter((post): post is PostMeta => post !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Formatira ISO datum (npr. "2026-05-30") na srpski jezik. */
export function formatDate(date: string): string {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat("sr-RS", { dateStyle: "long" }).format(parsed);
}
