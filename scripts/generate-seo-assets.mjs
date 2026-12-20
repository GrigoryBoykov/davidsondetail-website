import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { BLOG_SLUGS, SERVICE_SLUGS, SITE_ROUTES, SITE_URL } from '../content/shared/site.js'

const root = process.cwd()
const publicDir = path.join(root, 'public')

function out(rel) {
  return path.join(publicDir, rel)
}

async function ensureDir(filePath) {
  await fs.promises.mkdir(path.dirname(filePath), { recursive: true })
}

async function ogFrom(srcRel, destRel, { width = 1200, height = 630 } = {}) {
  const src = path.join(root, srcRel)
  if (!fs.existsSync(src)) {
    console.warn('MISSING', srcRel)
    return
  }
  const dest = out(destRel)
  await ensureDir(dest)
  await sharp(src)
    .rotate()
    .resize(width, height, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(dest)
  const size = fs.statSync(dest).size
  console.log(destRel, `${Math.round(size / 1024)}KB`)
}

async function pngIcon(srcRel, destRel, size) {
  const dest = out(destRel)
  await ensureDir(dest)
  await sharp(path.join(root, srcRel))
    .resize(size, size, {
      fit: 'contain',
      background: { r: 10, g: 10, b: 10, alpha: 1 },
    })
    .png()
    .toFile(dest)
  console.log(destRel)
}

const blogSources = {
  'how-often-should-you-have-your-vehicle-pro-detailed': 'assets/img/blog/01-how-often.webp',
  'whats-included-in-a-professional-complete-detail': 'assets/img/blog/02-complete-detail.webp',
  'why-drivers-choose-mobile-detailing-over-car-washes': 'assets/img/blog/03-mobile-detailing.webp',
  'what-is-paint-correction-and-does-your-vehicle-need-it': 'assets/img/blog/04-paint-correction.webp',
  'why-ceramic-coating-is-worth-it-for-your-vehicle-in-hilton-head-island-sc':
    'assets/img/blog/05-ceramic-coating.webp',
}

await ogFrom('assets/img/home/hero.webp', 'og/default.jpg')
await ogFrom('assets/img/about/hero.webp', 'og/about.jpg')
await ogFrom('assets/img/contact/hero.webp', 'og/contact.jpg')
await ogFrom('assets/img/gallery/complete-detail/middle.webp', 'og/gallery.jpg')
await ogFrom('assets/img/blog/01-how-often.webp', 'og/blog.jpg')

for (const slug of SERVICE_SLUGS) {
  await ogFrom(`assets/img/services/${slug}/hero.webp`, `og/services/${slug}.jpg`)
}

for (const slug of BLOG_SLUGS) {
  await ogFrom(blogSources[slug], `og/blog/${slug}.jpg`)
}

await sharp(path.join(root, 'assets/img/logo.svg'))
  .resize(512, 512, {
    fit: 'contain',
    background: { r: 10, g: 10, b: 10, alpha: 1 },
  })
  .png()
  .toFile(out('og/logo.png'))
console.log('og/logo.png')

await pngIcon('public/favicon.svg', 'favicon-32.png', 32)
await pngIcon('assets/img/logo.svg', 'apple-touch-icon.png', 180)

const lastmod = new Date().toISOString().slice(0, 10)
const origin = SITE_URL.replace(/\/$/, '')
const urls = SITE_ROUTES.map(
  (route) => `  <url>
    <loc>${origin}${route.path === '/' ? '/' : route.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
).join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

await fs.promises.writeFile(out('sitemap.xml'), sitemap)
console.log('sitemap.xml', SITE_ROUTES.length, 'urls')

const serviceLabels = {
  'complete-detail': 'Complete Detail',
  'express-detail': 'Express Detail',
  'interior-detail': 'Interior Detail',
  'exterior-detail': 'Exterior Detail',
  'paint-correction': 'Paint Correction',
  'ceramic-coating': 'Ceramic Coating',
}

const serviceNotes = {
  'complete-detail': 'Full interior and exterior detailing package',
  'express-detail': 'Faster maintenance detail',
  'interior-detail': 'Deep clean for cabin and upholstery',
  'exterior-detail': 'Wash, polish, and exterior protection',
  'paint-correction': 'Scratch and swirl removal',
  'ceramic-coating': 'Long-lasting paint protection',
}

const blogLabels = {
  'how-often-should-you-have-your-vehicle-pro-detailed': 'How Often to Detail',
  'whats-included-in-a-professional-complete-detail': 'Complete Detail Guide',
  'why-drivers-choose-mobile-detailing-over-car-washes': 'Mobile vs Car Wash',
  'what-is-paint-correction-and-does-your-vehicle-need-it': 'Paint Correction Explained',
  'why-ceramic-coating-is-worth-it-for-your-vehicle-in-hilton-head-island-sc':
    'Ceramic Coating Worth It',
}

const llms = `# Davidson Detail

> Professional mobile auto detailing in Hilton Head Island, SC - complete detail, ceramic coating, paint correction, and more delivered to your home or workplace.

Davidson Detail is a mobile detailing business serving Hilton Head Island, SC and surrounding communities. Use the links below for canonical pages about services, booking, and company information.

## Pages

- [Home](${origin}/): Mobile detailing overview and showroom-quality results
- [About](${origin}/about): Company story and approach
- [Gallery](${origin}/gallery): Before-and-after project photos
- [Blog](${origin}/blog): Detailing tips and guides
- [Contact](${origin}/contact): Book a detail or ask a question

## Services

${SERVICE_SLUGS.map(
  (slug) =>
    `- [${serviceLabels[slug]}](${origin}/services/${slug}): ${serviceNotes[slug]}`,
).join('\n')}

## Contact

- [Phone](${origin}/contact): (615) 719-2728
- [Email](mailto:davidsondetailautomotive@gmail.com): davidsondetailautomotive@gmail.com
- [Location](https://www.google.com/maps/search/?api=1&query=55+Gardner+Dr,+Hilton+Head+Island,+SC+29926): 55 Gardner Dr, Hilton Head Island, SC 29926
- [Google Reviews](https://share.google/v9PG2fDWEvyPqRrFZ): Customer reviews

## Optional

- [Privacy Policy](${origin}/privacy): Privacy terms
- [Terms of Service](${origin}/terms): Website terms
- [Sitemap](${origin}/sitemap.xml): Full URL list for crawlers
${BLOG_SLUGS.map(
  (slug) => `- [${blogLabels[slug]}](${origin}/blog/${slug})`,
).join('\n')}
`

await fs.promises.writeFile(out('llms.txt'), llms)
console.log('llms.txt')
console.log('done')
