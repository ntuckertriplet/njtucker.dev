# njtucker.dev

Personal website and portfolio for Nathan Tucker, covering software
engineering, finance, aerospace, and hands-on technical projects.

<p>
  <a href="https://www.linkedin.com/in/nathan-tucker-a74286161/">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?logo=linkedin&logoColor=white" alt="Connect on LinkedIn" />
  </a>
  <a href="https://njtucker.dev">
    <img src="https://img.shields.io/badge/Personal%20Site-njtucker.dev-1c1917?logo=vercel&logoColor=white" alt="Visit my personal site" />
  </a>
</p>

## What's here

- **Home** - overview, selected projects, and current interests.
- **Resume** - work history, education, and projects.
- **Blog** - build notes on custom rocket avionics, high-power rocketry, and a
  homelab.
- **Bike Visualizer** - compare bicycle frame geometries by overlaying selected
  models and sizes.

## Tech stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Next.js Image Optimization

## Run locally

Requirements: Node.js 20.9 or later and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and run in production

```bash
npm run build
npm run start
```

The production server runs at [http://localhost:3000](http://localhost:3000)
by default.

## Project layout

```text
src/
  app/          App Router pages and layouts
  components/   Shared navigation, layout, and interactive components
  lib/
    geometry/   Bicycle geometry data
    resume/     Résumé content
    types/      Shared TypeScript types
public/
  blog/         Blog images and downloadable documents
```

## Updating content

- Edit résumé details in `src/lib/resume/index.ts`.
- Blog posts are pages under `src/app/blog/`. Add a link and summary to
  `src/app/blog/page.tsx` when adding a post.
- Store blog media under `public/blog/`. Use `next/image` and provide an
  appropriate `sizes` value when adding images to a page.
- Add or update bicycle data in `src/lib/geometry/index.ts`. Frame dimensions
  are represented in centimeters and angles in degrees.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

Note: `npm run lint` currently calls the legacy `next lint` command, which is
not available in the configured Next.js version.

