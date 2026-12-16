import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { getSeries, getSeriesForPost } from '../../../lib/series';

export async function getStaticPaths() {
  const posts = await getCollection("blog");
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

/** Strip MDX imports and JSX component tags without touching fenced code. */
function cleanBody(body: string): string {
  const parts = body.split(/(```[\s\S]*?```)/g);
  return parts
    .map((part, index) => {
      if (index % 2 === 1) return part;
      return part
        .replace(/^import\s+.*?$/gm, "")
        .replace(/<\/?[A-Z][A-Za-z0-9]*(\s[^>]*)?\/?>/g, "");
    })
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export const GET: APIRoute = async ({ props, site }) => {
  const { post } = props as { post: CollectionEntry<"blog"> };
  const series = await getSeriesForPost(post);
  const allSeries = await getSeries();
  const guideOf = allSeries.find((entry) =>
    entry.guides.some((guide) => guide.id === post.id),
  );
  const base = site ? site.toString() : 'https://judeadeniji.github.io/';

  const seriesLine = series
    ? `  \n**Series:** ${series.name}, part ${post.data.seriesOrder ?? series.parts.indexOf(post) + 1} of ${series.parts.length} ([read in order](${new URL(`blog/series/${series.slug}/`, base).href}))`
    : guideOf
      ? `  \n**Series:** Companion guide to ${guideOf.name} ([read the series](${new URL(`blog/series/${guideOf.slug}/`, base).href}))`
      : '';

  const content = `# ${post.data.title}

> ${post.data.description}

**Date:** ${new Date(post.data.date).toISOString().slice(0, 10)}  
**Category:** ${post.data.category}${seriesLine}

${cleanBody(post.body ?? "")}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
