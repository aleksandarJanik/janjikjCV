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
