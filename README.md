# timmendenhall.com

Personal portfolio built with Next.js 16, React 19, Tailwind CSS 4 and three.js
(via React Three Fiber). Exported as a static site and deployed to GitHub Pages.

## Development

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build    # static export to ./out
```

## Adding a project to the Work page

1. Put the media in `public/projects/<slug>/`: screenshots (`.png`, `.jpg`,
   `.webp`) and short clips (`.mp4`/`.webm`, 5–20 s, ideally under 8 MB). Give
   each video a poster image.
2. Add an entry to `src/data/projects.ts`. Set `cover` for the card image,
   `preview` for a clip that plays when the card is hovered, and `media` for the
   gallery shown when the project is opened. Mark it `featured: true` to show it
   on the home page.

Projects can be linked directly with `/work#<slug>`.

## Structure

- `src/app` — routes (`/`, `/work`, `/lab`, `/about`, `/resume`)
- `src/components/Hero` — home hero and the three.js particle scene
- `src/components/Lab` — `/lab` experiments (instanced wave field)
- `src/components/Projects` — work cards, gallery and project dialog
- `src/data` — projects, experience, skills and links
