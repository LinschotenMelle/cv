# mellelinschoten.nl

Personal cv site of Melle Linschoten, built with Next.js (App Router).

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serves the build on $PORT (default 8080)
npm run lint
npm run format
```

## Where things live

- `src/content/cv.ts`: all cv content (stats, projects, career, skills). The page, the terminal and the structured data read from here.
- `src/lib/site.ts`: URL, titles, descriptions and the Google tag ID.
- `src/components/`: one component and stylesheet per section. `ScrollMotion` handles the scroll animations, `CookieConsent` loads Google Analytics only after consent.

## SEO

- Metadata, canonical URL, Open Graph and Twitter tags: `src/app/layout.tsx`
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`: `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`
- Share images and icons: `src/app/opengraph-image.tsx`, `twitter-image.tsx`, `apple-icon.tsx`, `icon.svg`
- JSON-LD (WebSite, ProfilePage, Person): `src/components/StructuredData.tsx`
- Google Search Console verification: `public/google8f690a0beb17f4e2.html`. Keep this file.

When the content changes, update `SITE_LAST_MODIFIED` in `src/lib/site.ts`: it feeds the sitemap's `lastmod` and the JSON-LD `dateModified`.

## Deployment

Railway (service `cv` in the ProtoForge project) builds and deploys every push to `main`, using the `build` and `start` scripts from `package.json`. The service has `PORT=8080` set, which is the port its domains point to. `www.mellelinschoten.nl` redirects to `mellelinschoten.nl` (see `next.config.ts`).

The old GitHub Pages address, linschotenmelle.github.io/cv/, is served from the `gh-pages` branch and redirects here.
