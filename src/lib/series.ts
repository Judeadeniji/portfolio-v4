import { getCollection, type CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export interface Series {
  name: string;
  slug: string;
  intro?: string;
  parts: BlogPost[];
}

/** URL-safe slug for a series name. */
export function seriesSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Group every series-tagged post into ordered series. */
export async function getSeries(): Promise<Series[]> {
  const posts = await getCollection("blog");
  const grouped = new Map<string, BlogPost[]>();

  for (const post of posts) {
    const name = post.data.series;
    if (!name) continue;
    const list = grouped.get(name) ?? [];
    list.push(post);
    grouped.set(name, list);
  }

  return Array.from(grouped, ([name, parts]) => {
    const ordered = [...parts].sort(
      (a, b) => (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0),
    );
    const intro = ordered.find((p) => p.data.seriesIntro)?.data.seriesIntro;
    return { name, slug: seriesSlug(name), intro, parts: ordered };
  }).sort((a, b) => a.name.localeCompare(b.name));
}

/** The series a post belongs to, with ordered parts. */
export async function getSeriesForPost(post: BlogPost): Promise<Series | null> {
  if (!post.data.series) return null;
  const all = await getSeries();
  return all.find((s) => s.slug === seriesSlug(post.data.series as string)) ?? null;
}
