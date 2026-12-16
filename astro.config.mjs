// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

import { satteri } from '@astrojs/markdown-satteri';

import sitemap from '@astrojs/sitemap';

import { readdirSync } from 'node:fs';

// The Swiss-rebuild series was renamed from "Redesigning this site".
// Derive each old post URL from the current post filenames so adding a
// part does not require remembering to add another redirect by hand.
const renamedSeries = { from: 'redesigning-this-site', to: 'the-swiss-rebuild' };
const currentPostSlugs = readdirSync(new URL('./src/content/blog/', import.meta.url))
  .filter((file) => /\.(md|mdx)$/.test(file))
  .map((file) => file.replace(/\.(md|mdx)$/, ''));
const renamedSeriesPostRedirects = Object.fromEntries(
  currentPostSlugs
    .filter((slug) => slug.startsWith(`${renamedSeries.to}-`))
    .map((slug) => [
      `/blog/${renamedSeries.from}${slug.slice(renamedSeries.to.length)}`,
      `/blog/${slug}/`,
    ]),
);

// https://astro.build/config
export default defineConfig({
  // Primary domain: GitHub Pages. Vercel/Netlify are mirrors — leave
  // SITE_URL unset there (or set it to the GitHub URL) so every deploy
  // canonicalizes to GitHub Pages and search signals consolidate.
  site: process.env.SITE_URL ?? 'https://judeadeniji.github.io/',
  trailingSlash: 'always',
  redirects: {
    // The featured-posts archive was folded into the writing index.
    '/blog/featured': '/blog/',
    ...renamedSeriesPostRedirects,
    [`/blog/series/${renamedSeries.from}`]: `/blog/series/${renamedSeries.to}/`,
  },
  markdown: {
    processor: satteri({ 
      features: { smartPunctuation: true, headingAttributes: true },
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      }
    }
  },
  server: {
      port: Number.parseInt(process.env.PORT ?? '4321'),
  },

  vite: {
    plugins: [tailwindcss()]
  },

  image: {
    domains: ['avatars.githubusercontent.com', 'cdn.simpleicons.org'],
  },

  integrations: [react(), mdx(), sitemap()]
});
