import rss from "@astrojs/rss";
import { getPosts, postUrl } from "@/lib/posts";
import { site } from "@/site.mjs";

export async function GET() {
  return rss({
    title: site.title,
    description: site.description,
    site: site.url,
    items: (await getPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: new Date(post.data.createdAt),
      link: postUrl(post),
    })),
    customData: "<language>ko</language>",
  });
}
