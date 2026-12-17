import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const profile = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/profile" }),
  schema: z.object({
    name: z.string(),
    avatarUrl: z.string(),
    bio: z.string(),
    twitterHandle: z.string(),
    contact: z.object({
      email: z.string(),
      location: z.string().optional(),
      linkedin: z.string(),
      github: z.string(),
      cal: z.string().optional(),
    }),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/projects" }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    description: z.string(),
    technologies: z.array(z.string()),
    repo: z.string().optional(),
    live_url: z.string().optional(),
    features: z.array(z.string()).optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string().optional().default("Uncategorized"),
    featured: z.boolean().optional().default(false),
    series: z.string().optional(),
    seriesOrder: z.number().optional(),
    seriesIntro: z.string().optional(),
    seriesImage: z.string().optional(),
    seriesImageAlt: z.string().optional(),
    seriesImageCaption: z.string().optional(),
    seriesImageNote: z.string().optional(),
    seriesPoints: z.array(z.string()).optional(),
    seriesFacts: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    /** Slugs of standalone companion guides to list on the series hub. */
    seriesGuides: z.array(z.string()).optional(),
    /** Optional opening plate and OG plate declared by the post itself. */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageCaption: z.string().optional(),
    imageCredit: z.string().optional(),
    imageRatio: z.enum(["wide", "standard", "natural"]).optional(),
    imageWidth: z.number().optional(),
    imageHeight: z.number().optional(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/experience" }),
  schema: z.object({
    order: z.number(),
    period: z.string(),
    role: z.string(),
    company: z.string(),
    location: z.string(),
    description: z.string(),
    /** Draft outcome line for cards and case studies. May contain a
        bracketed [add: ...] placeholder until the owner supplies a real result. */
    outcome: z.string().optional(),
    highlights: z.array(z.string()).optional(),
    stack: z.array(z.string()).optional(),
    images: z.array(z.string()).optional(),
    url: z.string().optional(),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = {
  profile,
  projects,
  blog,
  experience,
  work,
};
