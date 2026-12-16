import { getCollection } from 'astro:content';
import { render } from 'takumi-js';
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { dotBandDataUri } from '../lib/og-band';

export const GET: APIRoute = async ({ url }) => {
  // Fetch profile data dynamically
  const profileCollection = await getCollection('profile');
  const author = profileCollection[0].data;

  // Convert local avatar to base64 to prevent takumi-js fetch failures
  let avatarSrc = author.avatarUrl;

  if (avatarSrc.startsWith('/')) {
    const avatarPath = path.join(process.cwd(), 'public', avatarSrc);

    if (fs.existsSync(avatarPath)) {
      const avatarBuffer = fs.readFileSync(avatarPath);
      avatarSrc = `data:image/png;base64,${avatarBuffer.toString('base64')}`;
    }
  }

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

  const nameLines = author.name.toUpperCase().split(' ');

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
      },
    },

    // Portrait plate: bleeds off the top and right edges, stops at the band
    React.createElement('img', {
      src: avatarSrc,
      style: {
        position: 'absolute',
        right: '0px',
        top: '0px',
        width: '500px',
        height: '558px',
        objectFit: 'cover',
      },
    }),

    // Top micro row: eyebrow square + series label, domain at the seam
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
          'PORTFOLIO — 2026'
        )
      ),
      React.createElement(
        'span',
        { style: { fontSize: '18px', color: colors.tertiary } },
        url.hostname
      )
    ),

    // The name as architecture: stacked, tight, left-aligned
    React.createElement(
      'div',
      {
        style: {
          position: 'absolute',
          left: '64px',
          top: '104px',
          width: '620px',
          fontSize: '76px',
          fontWeight: 600,
          lineHeight: '0.94',
          letterSpacing: '-0.02em',
        },
      },
      nameLines.map((line) =>
        React.createElement('div', { key: line }, line)
      )
    ),

    // Ink bar under the name
    React.createElement('div', {
      style: {
        position: 'absolute',
        left: '64px',
        top: '284px',
        width: '576px',
        height: '12px',
        backgroundColor: colors.foreground,
      },
    }),

    // Statement
    React.createElement(
      'div',
      {
        style: {
          position: 'absolute',
          left: '64px',
          top: '324px',
          width: '548px',
          fontSize: '30px',
          fontWeight: 500,
          lineHeight: '1.16',
          letterSpacing: '-0.015em',
        },
      },
      'I build websites that turn visitors into customers.'
    ),

    // Supporting positioning
    React.createElement(
      'div',
      {
        style: {
          position: 'absolute',
          left: '64px',
          top: '424px',
          width: '520px',
          fontSize: '20px',
          color: colors.muted,
          lineHeight: '1.45',
        },
      },
      'Strategy, design and development for businesses that want to look as good online as they do offline.'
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
    format: 'png',
    fonts: [
      { name: 'Suisse Intl', data: () => suisseRegular, weight: 400 },
      { name: 'Suisse Intl', data: () => suisseMedium, weight: 500 },
      { name: 'Suisse Intl', data: () => suisseSemibold, weight: 600 },
    ],
  });

  return new Response(output as BodyInit, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
