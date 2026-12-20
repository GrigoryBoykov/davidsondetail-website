# Davidson Detail — website source

Marketing website for Davidson Detail (Hilton Head Island, SC). Built with Nuxt 3 as a static site, with a small PHP endpoint for the contact form.

Production site: https://www.davidsondetail.com

## Requirements

- Node.js 18 or newer (20+ recommended)
- npm (comes with Node)
- For the contact form on a PHP host: PHP 8.x and Composer (to install PHPMailer), or copy `public/api/vendor` if you already have it from a previous deploy

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:3000).

## Production build

```bash
npm run generate
```

This writes a static site into `.output/public`.

Deploy by uploading the **contents** of `.output/public` to the web root of the hosting account (the folder that serves `https://www.davidsondetail.com`).

After changing content, images, or code, run `npm run generate` again and re-upload the updated files. Hashed assets under `_nuxt/` change between builds, so a full replace of that folder is safer than partial uploads.

## Useful npm scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server with hot reload |
| `npm run generate` | Builds SEO helpers, then generates the static site |
| `npm run preview` | Serves the last generated/built output locally |
| `npm run seo:assets` | Regenerates favicon/OG/sitemap helpers only |
| `npm run format` | Formats the codebase with Prettier |

## Project layout

```
assets/          Images, fonts, global SCSS
components/      Vue components (home, services, layout, UI, etc.)
composables/     Shared client logic (SEO, gallery lightbox, etc.)
content/         Page copy and structured data (JS modules)
layouts/         App layout shell
pages/           Routes (file-based routing)
plugins/         Client plugins (fonts preload, Lenis, etc.)
public/          Files copied as-is into the site root (including /api)
scripts/         Build helpers (SEO assets, image tooling)
nuxt.config.js   Nuxt / Vite configuration
```

### Where to edit content

Most marketing text lives under `content/`:

- `content/pages/home.js` — home page sections
- `content/pages/about.js`, `gallery.js`, `contact.js`, blog posts, etc.
- `content/pages/services/` — individual service pages
- `content/shared/` — shared CTAs, contacts, navigation

UI structure and styling live in `components/` and `assets/scss/`.

### Images

Optimized WebP assets are under `assets/img/`. Prefer keeping quality high; do not aggressively recompress existing WebP files just to chase PageSpeed scores.

Gallery page images use a grid size plus a `-full.webp` variant for the lightbox. Do not rename those pairs without updating imports in `content/pages/gallery.js`.

Home projects gallery (`assets/img/home/projects/`) is separate from the Gallery page assets.

### Contact form (PHP)

The front-end posts to `/api/contact.php`.

1. On the server (or locally), from `public/api`:

   ```bash
   composer install
   ```

2. Copy `public/api/mail.config.example.php` to `public/api/mail.config.php` and fill in SMTP / recipient settings.

3. This handoff archive includes a working `public/api/mail.config.php` with the current SMTP settings. Treat the archive as private. For a fresh setup you can also copy `mail.config.example.php` and fill in your own values.

`public/.htaccess` includes rewrite and long-cache headers for static assets. Keep it when deploying to Apache.

### Environment

Optional public site URL (canonical, Open Graph, JSON-LD):

```bash
# .env (local only; see .env.example)
NUXT_PUBLIC_SITE_URL=https://www.davidsondetail.com
```

If unset, the config falls back to the production domain above.

## Notes for the next developer

- This is a **static** Nuxt site (`nuxt generate`), not a Node server in production.
- Smooth scrolling (Lenis) is disabled on viewports ≤768px.
- FAQ accordion uses a CSS grid height animation so it works in Safari on iPhone as well as Chromium.
- After pulling a fresh copy: `npm install`, then `npm run dev` or `npm run generate`.

## Handoff contents

This archive is the application source (no `node_modules`, no `.nuxt`, no `.output`). After unzipping:

```bash
npm install
npm run generate
```

Then deploy `.output/public`. If the contact form should work on the server, make sure `api/mail.config.php` is present there (copy from this project’s `public/api/mail.config.php` when uploading).
