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
    '/blog/featured': '/blog/',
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
