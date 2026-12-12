# Aleksandar Janjikj — portfolio / CV site (v2)

Static one-page site built with [Astro](https://astro.build). No client framework; a few lines of vanilla JS for the theme toggle, copy-email button and scroll effects.

## Edit content
All text lives in `src/data/profile.ts`. Replace `public/Aleksandar-Janjikj-CV.pdf` to update the downloadable CV. Images live in `src/assets/` and are optimized to WebP at build time.

## Develop
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static files to dist/
```

## Deploy
```bash
docker compose up -d --build   # serves on port 80 via nginx
```
`dist/` can also be uploaded as-is to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## SEO
- **Site URL:** taken from `SITE_URL`, or Netlify's automatic `URL` variable at build time. Once you have a custom domain, set `SITE_URL=https://your-domain` in Netlify → Site configuration → Environment variables.
- **Generated at build time:** canonical link, Open Graph and Twitter tags, JSON-LD (`ProfilePage` + `Person` + `WebSite`), `sitemap-index.xml`, `robots.txt` and a `noindex` 404 page.
- **Titles and descriptions:** the `seo` block in `src/data/profile.ts`.
- **Social preview and icons:** `public/og-image.png`, the icons and `public/aleksandar-janjikj.jpg` come from `node scripts/generate-images.mjs`. Re-run it after changing the photo or tagline.
- **After going live:** add the site in Google Search Console, submit `/sitemap-index.xml`, put the site link on your LinkedIn profile (Contact info → Website) and check the preview with LinkedIn Post Inspector.
