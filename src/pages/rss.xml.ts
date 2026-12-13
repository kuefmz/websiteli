import { getBlogPosts } from "../content/blog";

const imageTypes: Record<string, string> = {
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

function escapeAttribute(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function GET({ site }: { site: URL }) {
  const posts = await getBlogPosts("en" as any);
  const items = posts
    .map((post) => {
      const url = new URL(`/en/blog/${post.slug}/`, site).toString();
      const imageUrl = new URL(post.featuredImage, site).toString();
      const extension = post.featuredImage.slice(post.featuredImage.lastIndexOf(".")).toLowerCase();
      const imageType = imageTypes[extension] ?? "image/jpeg";
      const safeImageUrl = escapeAttribute(imageUrl);
      return `<item>
        <title><![CDATA[${post.title}]]></title>
        <link>${url}</link>
        <guid>${url}</guid>
        <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
        <description><![CDATA[${post.description}]]></description>
        <enclosure url="${safeImageUrl}" type="${imageType}" />
        <media:content url="${safeImageUrl}" medium="image" type="${imageType}" width="${post.featuredImageWidth}" height="${post.featuredImageHeight}" />
      </item>`;
    })
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
      <channel>
        <title>Websiteli Blog</title>
        <link>${new URL("/en/blog/", site).toString()}</link>
        <description>Practical guides about websites, SEO, analytics and AI automation.</description>
        ${items}
      </channel>
    </rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
      },
    },
  );
}
