// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

import { satteri } from '@astrojs/markdown-satteri';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Defaults to production (Vercel); override per-deploy, e.g.
  // SITE_URL=https://judeadeniji.github.io/ bun run build
  site: process.env.SITE_URL ?? 'https://oferanmi.vercel.app/',
  redirects: {
    // The featured-posts archive was folded into the writing index.
    '/blog/featured': '/blog',
    // The series was first published as "Redesigning this site". The name
    // and every slug changed in one move, so the old URLs permanently point
    // at their replacements rather than 404ing in search results.
    '/blog/redesigning-this-site-1-before-swiss': '/blog/the-swiss-rebuild-1-before-swiss',
    '/blog/redesigning-this-site-2-the-first-wrong-pass': '/blog/the-swiss-rebuild-2-the-first-wrong-pass',
    '/blog/redesigning-this-site-3-the-honest-image': '/blog/the-swiss-rebuild-3-the-honest-image',
    '/blog/redesigning-this-site-4-the-glyph-layer': '/blog/the-swiss-rebuild-4-the-glyph-layer',
    '/blog/redesigning-this-site-5-what-the-system-forgot': '/blog/the-swiss-rebuild-5-what-the-system-forgot',
    '/blog/series/redesigning-this-site': '/blog/series/the-swiss-rebuild',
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
