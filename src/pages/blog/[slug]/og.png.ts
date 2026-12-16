import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { render } from 'takumi-js';
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { dotBandDataUri } from '../../../lib/og-band';
import { postPlate } from '../../../lib/images';
import { getSeriesForPost } from '../../../lib/series';

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

export const GET: APIRoute<{
  post: CollectionEntry<'blog'>
}> = async ({ props, url }) => {
  const { post } = props;

  // Fetch author data dynamically
  const profileCollection = await getCollection('profile');
  const author = profileCollection[0].data;

  // Plate image priority: the post's own plate, then its seriesImage, then
  // its series cover, then the author avatar as fallback. (See lib/series.ts
  // for how the cover is resolved from whichever part declares it.) Local
  // files are inlined as data URIs because takumi-js cannot fetch at build time.
  const MIME: Record<string, string> = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.avif': 'image/avif',
  };
  const localImageDataUri = (publicPath: string | undefined): string | null => {
    if (!publicPath || !publicPath.startsWith('/')) return null;
    const filePath = path.join(process.cwd(), 'public', publicPath);
    if (!fs.existsSync(filePath)) return null;
    const mime = MIME[path.extname(publicPath).toLowerCase()] ?? 'image/png';
    return `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
  };
  const series = await getSeriesForPost(post);
  const plateSrc =
    localImageDataUri(post.data.image ?? postPlate(post.id)?.src ?? post.data.seriesImage ?? series?.image?.src) ??
    localImageDataUri(author.avatarUrl) ??
    author.avatarUrl;

  const bandSrc = await dotBandDataUri(author.name);

  // Suisse Int'l — the Swiss neo-grotesque the poster system is built on.
  // Loaded from a jsDelivr mirror of graphicsway/SuisseIntl, pinned by
  // commit so the letterforms never drift under us.
  const SUISSE_COMMIT = '65b20630ccc0c57fec107c9a2612cc7bb1a16c9d';
  const fetchSuisse = (file: string) =>
    fetch(`https://cdn.jsdelivr.net/gh/graphicsway/SuisseIntl@${SUISSE_COMMIT}/SuisseIntl/${file}`)
      .then((r) => r.arrayBuffer());
  const [suisseRegular, suisseMedium, suisseSemibold] = await Promise.all([
    fetchSuisse('SuisseIntl-Regular-37bdc06ea8b7e13ed3f5bf85ed566872.woff2'),
    fetchSuisse('SuisseIntl-Medium-ce63eece310243865b115e45bf48969e.woff2'),
    fetchSuisse('SuisseIntl-SemiBold-bd4ef70e58eff9a40e126f0938a9164f.woff2'),
  ]);

  // Light Swiss poster palette, matching the site tokens in global.css
  // (--color-canvas / --color-foreground / --color-border).
  const colors = {
    canvas: '#fafaf9',
    border: '#e7e5e4',
    foreground: '#1c1917',
    muted: '#78716c',
    tertiary: '#a8a29e',
  };

  const titleLen = post.data.title.length;
  const titleSize = titleLen > 64 ? '42px' : titleLen > 48 ? '48px' : titleLen > 34 ? '56px' : '64px';

  const element = React.createElement(
    'div',
    {
      style: {
        width: '1200px',
        height: '630px',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: colors.canvas,
        color: colors.foreground,
        fontFamily: 'Suisse Intl',
      }
    },

    // Portrait plate: bleeds off the top and right edges, stops at the band
    React.createElement('img', {
      src: plateSrc,
      style: {
        position: 'absolute',
        right: '0px',
        top: '0px',
        width: '500px',
        height: '558px',
        objectFit: 'cover',
      },
    }),

    // Top micro row: eyebrow square + category, domain at the seam
    React.createElement(
      'div',
      {
        style: {
          position: 'absolute',
          left: '64px',
          top: '44px',
          width: '576px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
      },
      React.createElement(
        'div',
        { style: { display: 'flex', alignItems: 'center', gap: '14px' } },
        React.createElement('div', {
          style: {
            width: '11px',
            height: '11px',
            backgroundColor: colors.foreground,
            flexShrink: 0,
          },
        }),
        React.createElement(
          'span',
          {
            style: {
              fontSize: '18px',
              fontWeight: 500,
              letterSpacing: '0.22em',
            },
          },
          (post.data.category || 'Blog').toUpperCase()
        )
      ),
      React.createElement(
        'span',
        { style: { fontSize: '18px', color: colors.tertiary } },
        url.hostname
      )
    ),

    // The title as architecture: massive, tight, left-aligned
    React.createElement(
      'div',
      {
        style: {
          position: 'absolute',
          left: '64px',
          top: '150px',
          width: '600px',
          fontSize: titleSize,
          fontWeight: 600,
          lineHeight: '1.04',
          letterSpacing: '-0.02em',
        }
      },
      post.data.title
    ),

    // Footer row above the band: author line + date
    React.createElement(
      'div',
      {
        style: {
          position: 'absolute',
          left: '64px',
          top: '448px',
          width: '576px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          paddingTop: '20px',
          borderTop: `1px solid ${colors.border}`
        }
      },
      React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '3px' } },
        React.createElement('span', { style: { fontSize: '20px', fontWeight: 500 } }, author.name),
        React.createElement('span', { style: { fontSize: '17px', color: colors.muted } }, 'Web Designer & Developer')
      ),
      React.createElement(
        'div',
        { style: { fontSize: '20px', color: colors.tertiary, fontFamily: 'Suisse Intl' } },
        new Date(post.data.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      )
    ),

    // Vertical microtype along the portrait seam
    React.createElement(
      'div',
      {
        style: {
          position: 'absolute',
          left: '668px',
          top: '540px',
          transform: 'rotate(-90deg)',
          transformOrigin: 'left top',
          whiteSpace: 'nowrap',
          fontSize: '19px',
          fontWeight: 500,
          letterSpacing: '0.22em',
          color: colors.muted,
        },
      },
      'WEB DESIGNER & DEVELOPER'
    ),

    // Hairline above the signature band
    React.createElement('div', {
      style: {
        position: 'absolute',
        left: '0px',
        top: '557px',
        width: '1200px',
        height: '1px',
        backgroundColor: colors.border,
      },
    }),

    // Dot-matrix signature band (the name in the site's glyph system)
    React.createElement('img', {
      src: bandSrc,
      style: {
        position: 'absolute',
        left: '0px',
        bottom: '0px',
        width: '1200px',
        height: '72px',
      },
    })
  );

  const output = await render(element, {
    width: 1200,
    height: 630,
    format: "png",
    fonts: [
      { name: 'Suisse Intl', data: () => suisseRegular, weight: 400 },
      { name: 'Suisse Intl', data: () => suisseMedium, weight: 500 },
      { name: 'Suisse Intl', data: () => suisseSemibold, weight: 600 },
    ]
  });

  return new Response(output as BodyInit, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
