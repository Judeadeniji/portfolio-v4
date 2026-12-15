/**
 * Category URLs, in one place.
 *
 * Category names contain spaces ("Deep Dives", "Software Architecture"), so
 * the route param is a slug, never the raw name: /blog/categories/deep-dives.
 * Every link to a category page goes through categoryHref() so the slug rule
 * cannot drift between the index, the article header and the post rows.
 */
export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function categoryHref(category: string): string {
  return `/blog/categories/${categorySlug(category)}`;
}

interface minimumPost {
  data: { category?: string };
}

/** Distinct categories with post counts, most-written first. */
export function categoryList<T extends minimumPost>(posts: T[]) {
  const counts = new Map<string, number>();
  for (const post of posts) {
    const name = post.data.category || "Uncategorized";
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count, href: categoryHref(name) }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
