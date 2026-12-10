# rayfolio.com

Ray Robertson's personal site: Product Owner for design systems, UX and accessibility.

Built with [Astro](https://astro.build) and plain CSS. Hosted on GitHub Pages.

## Run it locally

You need Node.js 22.23 or newer (24 LTS recommended).

```sh
npm install      # once, after cloning
npm run dev      # local preview at http://localhost:4321
npm run build    # production build into dist/
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/data/current-role.ts` | Everything tied to the current employer, plus the proof numbers. Edit this when changing jobs. |
| `src/data/site.ts` | Name, tagline, contact links, principles, experience. |
| `src/components/Hero.astro` | The hero and its one-time word swap. |
| `src/pages/index.astro` | The one-page home layout. |
| `src/pages/work/` | Case study pages. |
| `src/styles/global.css` | Design tokens (colors, type scale, spacing) and base styles. |
| `public/CNAME` | Tells GitHub Pages to serve the site at rayfolio.com. |
| `.github/workflows/deploy.yml` | Builds and deploys on every push to `main`. |

## Deploying

Push or merge to `main`. The GitHub Action builds the site and publishes it. Watch it in the **Actions** tab.
GitHub Pages must have **Settings > Pages > Source** set to **GitHub Actions**.
