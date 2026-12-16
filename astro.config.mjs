// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

import { satteri } from '@astrojs/markdown-satteri';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Primary domain: GitHub Pages. Vercel/Netlify are mirrors — leave
  // SITE_URL unset there (or set it to the GitHub URL) so every deploy
  // canonicalizes to GitHub Pages and search signals consolidate.
  site: process.env.SITE_URL ?? 'https://judeadeniji.github.io/',
  redirects: {
    // The featured-posts archive was folded into the writing index.
    '/blog/featured': '/blog',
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
