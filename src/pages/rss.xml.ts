import type { APIRoute } from "astro";
import { getCollection, getEntry } from "astro:content";

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET: APIRoute = async ({ site }) => {
  const profile = (await getEntry("profile", "main"))!.data;
  const posts = await getCollection("blog");
  posts.sort((a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf());

  const base = (site ?? new URL("https://judeadeniji.github.io/")).href;
  const feedUrl = new URL("/rss.xml", base).href;
  const blogUrl = new URL("/blog/", base).href;
  const newest = posts[0]?.data.date ?? new Date();

  const items = posts
    .map((post) => {
      const url = new URL(`/blog/${post.id}/`, base).href;
      const description = post.data.description ?? "";
      const category = post.data.category ? `\n      <category>${escapeXml(post.data.category)}</category>` : "";
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.data.date).toUTCString()}</pubDate>
      <description>${escapeXml(description)}</description>${category}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(profile.name)} | Writing</title>
    <link>${blogUrl}</link>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(`Essays on design systems, web architecture, infrastructure, and software engineering by ${profile.name}.`)}</description>
    <language>en-NG</language>
    <lastBuildDate>${new Date(newest).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
