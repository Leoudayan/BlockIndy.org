# blockindy.org

Source of the BlockIndy website, in English (`/`) and Tamil (`/ta/`). Built on the
[App Landing](https://github.com/bohd4nx/app-landing) template by bohd4nx (MIT, see `LICENSE`):
Next.js, Tailwind CSS and next-intl, exported as static files.

This branch (`site-source`) holds the source. The live site is the built output on `master`,
which GitHub Pages serves at https://blockindy.org.

## Where things are

| What | Where |
| --- | --- |
| Page text | `messages/en/*.json` and `messages/ta/*.json` (same keys in both; the build fails if Tamil misses one) |
| Prices, FAQ, features, reviews | `messages/<lang>/pricing.json`, `faq.json`, `features.json`, `reviews.json` |
| Store links, versions, social links, screenshots | `src/lib/config/site.ts` |
| Colours | `src/app/globals.css` (BlockIndy's logo green, mint and orange) |
| Privacy, Terms, Support | `public/privacy.html`, `public/terms.html`, `public/support.html`, copied as they are |
| AdMob file and domain | `public/app-ads.txt`, `public/CNAME` |
| App screenshots | `public/assets/screenshots/*.webp` (540 x 1170) |
| Link-preview picture | `public/og.png` (1200 x 630) |

## Build and look at it

```bash
npx -y pnpm@10 install
SITE_URL=https://blockindy.org npx -y pnpm@10 build    # writes out/
python3 -m http.server 8793 --directory out            # http://localhost:8793
```

`npx -y pnpm@10 typecheck` and `npx -y pnpm@10 exec biome check .` should both pass first.

## Publish

Publishing replaces the live site, so check the build first.

1. Build as above.
2. Copy `out/` over the files on the `master` branch of this repository, keeping `.nojekyll`,
   `LICENSE*` and `README*` there. `.nojekyll` must stay: without it GitHub Pages drops the
   `_next/` folder and the page loses its styles and scripts.
3. Commit and push `master`. GitHub Pages publishes it in about a minute.

## Two things to know

- Every text lookup on the server names its language (`getTranslations({ locale, namespace })`).
  The static build has no request to read the language from, so a lookup without one fails the build.
- The root layout always writes `<html lang="en">`; `scripts/postbuild.mjs` sets `lang="ta"` on the
  Tamil page after the build.
