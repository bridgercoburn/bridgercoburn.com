# bridgercoburn.com

Bridger Coburn's portfolio: experience, numbers, skills, coaching and contact, on one page.

Built with Astro. Hosted on Cloudflare (Worker name `bridgercoburn-com`). Every push to the production
branch (`main`) on GitHub is published in about a minute.

## Changing things

- **Jobs, numbers, skills and project cards:** all in `src/data/experience.json`. No employer names, by choice.
- **Headline and section text:** `src/pages/index.astro`.
- **Blog posts:** see `BLOG.md`. One file per post in `src/content/blog/`.
- **LinkedIn button:** paste the address into `src/site.ts` and it appears.
- **Old quiz links:** `public/_redirects` sends `/lds-quiz` and `/ldsquiz` to actualmormons.com/quiz.
- **Photos:** see `PHOTOS.md`. Drop a file with the right name into `src/assets/photos/`.
- **Site name, description, links:** `src/site.ts`.
- **Colors and fonts:** the top of `src/styles/site.css`.

Or ask Claude: "add an article called ..." or "swap the hero photo for this one" does the same thing.

## Preview on your computer

```
npm install
npm run dev
```

Then open the address it prints. `npm run build` makes the finished site in `dist/`.

## Launch switch

`launched` in `src/site.ts` is `true`, which lets search engines show the site. Set it to `false` to ask
them to stay away. To speed things up, submit `https://bridgercoburn.com/sitemap-index.xml` in Google Search Console
and Bing Webmaster Tools.

## What's where

- `src/pages/` the pages. One file per page.
- `src/layouts/Base.astro` the header and footer every page shares.
- `src/kit/` shared building blocks (photos, scrollers, search-engine tags). Rarely needs touching.
- `public/_headers` the security rules Cloudflare sends with every page.
- `wrangler.jsonc` the Cloudflare settings.
