# truejackwu.github.io

Personal site: `https://truejackwu.github.io`

Built with [Astro](https://astro.build). No client-side framework, no runtime
dependencies — the build output is plain HTML and CSS.

## Where things live

```
src/
  data/site.ts          <- every piece of text on the page
  layouts/Base.astro    <- <head>, fonts, theme bootstrap
  components/           <- Nav, Hero, Card, SectionHead, Footer
  scripts/main.ts       <- theme toggle, nav state, scroll reveal
  styles/global.css     <- design tokens + all styling
  pages/index.astro     <- page composition
public/                 <- hero.webp, hero.jpg, favicon.svg
```

To change copy, edit **`src/data/site.ts`** only. Components read from it.

## Local development

Requires Node 22.23+ (Astro 7). This machine uses `D:\node\node-v24.13.0-win-x64`.

```powershell
# if node is not already 24 in your PATH
$env:PATH = "D:\node\node-v24.13.0-win-x64;" + $env:PATH

pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # output in dist/
pnpm preview  # serve dist/
```

## Deployment

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

One-time setup: **Settings → Pages → Build and deployment → Source =
"GitHub Actions"**. After that, pushing is enough.

## Notes

- `_legacy-static/` holds the first hand-written version of the site, ignored by git.
- Theme choice is stored in `localStorage` under `jw-theme`.
