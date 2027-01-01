import { getPosts, postUrl, topic } from "@/lib/posts";

export type SearchEntry = { title: string; href: string; year: string; tags: [string, string][] };

export async function GET() {
  const index = (await getPosts()).map((post): SearchEntry => ({
    title: post.data.title,
    href: postUrl(post),
    year: post.data.createdAt.slice(0, 4),
    tags: post.data.tags.map((tag) => [topic(tag), tag]),
  }));
  return Response.json(index);
}
