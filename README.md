# truejackwu.github.io

Personal site: `https://truejackwu.github.io` (English) · `/zh/` (Chinese)

Built with [Astro](https://astro.build). No client-side framework, no runtime
dependencies — the build output is plain HTML and CSS.

## Where things live

```
src/
  data/site.ts          <- every piece of text, in both languages: { en, zh }
  layouts/Base.astro    <- <head>, fonts, theme bootstrap, hreflang
  components/
    Page.astro          <- the whole page body, rendered once per locale
    Nav, Hero, Card, SectionHead, Footer
  scripts/main.ts       <- theme, nav state, reveal, email copy, lang switch
  styles/global.css     <- design tokens + all styling
  pages/index.astro     <- English route  (/)
  pages/zh/index.astro  <- Chinese route  (/zh/)
public/                 <- hero.webp, hero.jpg, favicon.svg
```

To change copy, edit **`src/data/site.ts`** only. Components read from it and
pick the string for their locale.

## Two languages

Every user-visible string is a pair:

```ts
title: { en: 'Research', zh: '研究' },
```

Each locale is a real static page, so both are crawlable and neither needs
JavaScript to render. The `中文` / `EN` button in the nav is a plain link
between `/` and `/zh/`; `main.ts` just carries the current `#section` anchor
across the switch.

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

Do not open `dist/index.html` by double-clicking — the built page references
`/_astro/...` by absolute path, so it needs an HTTP server. Use `pnpm dev` or
`dev.cmd` (double-click, runs `pnpm dev` for you).

## Deployment

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

One-time setup: **Settings → Pages → Build and deployment → Source =
"GitHub Actions"**. After that, pushing is enough.

## Notes

- Theme choice is stored in `localStorage` under `jw-theme`.
- Last chosen locale is stored under `jw-locale`.
