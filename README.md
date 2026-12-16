# Oluwaferanmi Adeniji — Portfolio

Personal site of Oluwaferanmi Adeniji, product engineer (Lagos, remote):
case studies, writing on design systems/interface decisions and web
architecture/infrastructure, and resume. Writing feed at `/rss.xml`.
Built with Astro + Tailwind + React islands.

## Hosting & canonical domain

Primary: **GitHub Pages** — https://judeadeniji.github.io/ (deployed by
`.github/workflows/deploy-github-pages.yml`, which sets
`SITE_URL=https://judeadeniji.github.io/`).

Mirrors: Vercel (`oferanmi.vercel.app`) and Netlify
(`oferanmi.netlify.app`). They must leave `SITE_URL` unset (or set it
to the GitHub URL) so canonical/OG/sitemap URLs consolidate on the
primary instead of self-canonicalizing duplicate copies. See
`.env.example`.

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Installs dependencies                            |
| `bun dev`             | Starts local dev server at `localhost:4321`      |
| `bun build`           | Build your production site to `./dist/`          |
| `bun preview`         | Preview your build locally, before deploying     |
| `bun astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `bun astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
