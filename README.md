# blockindy.org

Source of the BlockIndy website, in English (`/`) and Tamil (`/ta/`). Built on the
[App Landing](https://github.com/bohd4nx/app-landing) template by bohd4nx (MIT, see `LICENSE`):
Next.js, Tailwind CSS and next-intl, exported as static files.

This branch (`site-source`) holds the source. The live site is the built output on `master`,
which GitHub Pages serves at https://blockindy.org.

## Where things are

| What                                             | Where                                                                                                  |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Page text                                        | `messages/en/*.json` and `messages/ta/*.json` (same keys in both; the build fails if Tamil misses one) |
| Prices, FAQ, features, reviews                   | `messages/<lang>/pricing.json`, `faq.json`, `features.json`, `reviews.json`                            |
| Store links, versions, social links, screenshots | `src/lib/config/site.ts`                                                                               |
| Colours                                          | `src/app/globals.css` (BlockIndy's logo green, mint and orange)                                        |
| Privacy, Terms, Support                          | `public/privacy.html`, `public/terms.html`, `public/support.html`, copied as they are                  |
| AdMob file and domain                            | `public/app-ads.txt`, `public/CNAME`                                                                   |
| App screenshots                                  | `public/assets/screenshots/*.webp` (540 x 1170), described in `messages/<lang>/screenshots.json`       |
| Link-preview picture                             | `public/og.png` (1200 x 630)                                                                           |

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
2. Copy `out/` over the files on the `master` branch of this repository, keeping
   `THIRD-PARTY-NOTICES.txt`, `README.md` and `.github/` there.
3. Commit and push `master`. The GitHub job `.github/workflows/pages.yml` publishes it in a minute or two:
   the site is live once its step `publish` is green. The run itself then waits 15 minutes for the prices.

## The price strip

The strip at the top of every page reads `/prices.json`. WazirX and CoinDCX don't let other
websites read their prices from a visitor's browser, so a GitHub job collects them instead:
`.github/workflows/pages.yml` on `master` runs about every 15 minutes, runs `.github/fetch-prices.mjs`
and publishes the site with a fresh `prices.json`. The copies of both files kept here are
`deploy/pages.yml` and `deploy/fetch-prices.mjs`; change them here and copy them to `master`.

- GitHub Pages must be set to publish from GitHub Actions (Settings → Pages → Source).
- If both exchanges fail, the job keeps the last prices; the strip hides itself once they are
  6 hours old, so it never shows stale prices.
- GitHub skips most scheduled runs, so each run starts the next one itself: its job `next` waits on the
  15-minute timer of the `price-timer` environment (Settings → Environments), then starts the workflow
  again. Only the newest run goes on, so a push never makes two chains. Without the timer the job stops
  with an error instead of running non-stop.
- The schedule is the back-up: it restarts the chain if a run fails, within a few hours. To go back to
  the schedule alone, delete the job `next`.
- GitHub turns scheduled jobs off in a public repository after 60 days without a push. It emails a
  warning first; Actions → "Publish blockindy.org" → Enable turns it back on.
- To see the strip locally, run `node deploy/fetch-prices.mjs out/prices.json` after building.
- It respects the visitor's "reduce motion" setting: the strip then stands still and can be swiped.

## Two things to know

- Every text lookup on the server names its language (`getTranslations({ locale, namespace })`).
  The static build has no request to read the language from, so a lookup without one fails the build.
- The root layout always writes `<html lang="en">`; `scripts/postbuild.mjs` sets `lang="ta"` on the
  Tamil page after the build.
