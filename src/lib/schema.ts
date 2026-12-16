// Shared structured-data builders.
//
// Every page type references the same Person entity via
// `@id: {siteOrigin}#person` so search engines see one consistent
// identity instead of per-page fragments with drifting fields.

export const KNOWS_ABOUT = [
  "TypeScript",
  "Node.js",
  "Go",
  "React",
  "Next.js",
  "Hono",
  "PostgreSQL",
  "SQLite",
  "Docker",
];

interface ProfileLike {
  name: string;
  avatarUrl: string;
  twitterHandle: string;
  contact: {
    email: string;
    github: string;
    linkedin: string;
  };
}

function withTrailingSlash(url: string): string {
  return url.endsWith("/") ? url : `${url}/`;
}

export function personId(siteOrigin: string): string {
  return `${withTrailingSlash(siteOrigin)}#person`;
}

export function personSchema(siteOrigin: string, profile: ProfileLike) {
  const origin = withTrailingSlash(siteOrigin);
  return {
    "@type": "Person",
    "@id": personId(origin),
    name: profile.name,
    jobTitle: "Product Engineer",
    url: origin,
    // 22KB WebP for crawlers; the 245KB PNG stays build-time-only as
    // the OG endpoints' takumi source and is never referenced in HTML.
    image: new URL("/avatar.webp", origin).href,
    email: profile.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    knowsAbout: KNOWS_ABOUT,
    sameAs: [
      profile.contact.github,
      profile.contact.linkedin,
      `https://x.com/${profile.twitterHandle}`,
    ],
  };
}
