import { type CollectionEntry, getCollection } from "astro:content";
import { topicNames } from "@/site.mjs";

export type Post = CollectionEntry<"blog">;

export const PAGE_SIZE = 10;
export const topic = (tag: string) => (topicNames as Record<string, string>)[tag] ?? tag;
export const postUrl = (post: Post) => `/posts/${post.data.slug}/`;
export const dots = (date: string) => date.replaceAll("-", ".");

export async function getPosts() {
  const posts = await getCollection("blog");
  return posts.sort((a, b) => b.data.createdAt.localeCompare(a.data.createdAt));
}

export function topics(posts: Post[]) {
  const counts = new Map<string, number>();
  for (const { data } of posts) {
    for (const tag of data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return Array.from(counts, ([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count);
}

export function byYear(posts: Post[]) {
  const years = new Map<string, Post[]>();
  for (const post of posts) {
    const year = post.data.createdAt.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), post]);
  }
  return [...years];
}
