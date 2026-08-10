/**
 * Converts raster masters exported from Figma into web-ready WebP.
 *
 * IMPORTANT: Never recompress existing .webp files with low quality / downscale
 * to chase PageSpeed. That visibly ruins photos. Only encode FROM PNG/JPG
 * masters at quality >= 86.
 *
 * Usage:
 *   node scripts/optimize-images.mjs            # dry run
 *   node scripts/optimize-images.mjs --write    # write .webp files
 *   node scripts/optimize-images.mjs --delete-source
 *
 * Gallery images get two variants: a grid-sized one and a "-full" master used
 * by the PhotoSwipe lightbox. Everything else keeps its master resolution
 * (already exported at 2x) and is only re-encoded.
 */
import { readdir, stat, unlink } from 'node:fs/promises'
import { dirname, join, posix, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const IMG_DIR = join(ROOT, 'assets', 'img')

const SOURCE_EXT = /\.(png|jpe?g)$/i
const MIN_SOURCE_BYTES = 300 * 1024
const MAX_WIDTHS = {
  'home/reviews/google-review-logo.png': 160,
}

const QUALITY_GRID = 86
const QUALITY_FULL = 88

const GALLERY_DIR = /^(home\/projects|gallery\/[a-z-]+)\//
const GRID_WIDTH_SIDE = 760
const GRID_WIDTH_MIDDLE = 1280

const args = new Set(process.argv.slice(2))
const write = args.has('--write')
const deleteSource = args.has('--delete-source')

async function collect(dir) {
  const found = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) found.push(...(await collect(full)))
    else if (SOURCE_EXT.test(entry.name)) found.push(full)
  }
  return found
}

function planFor(relPath, width) {
  const capped = Math.min(MAX_WIDTHS[relPath] ?? width, width)
  const isGallery = GALLERY_DIR.test(relPath)
  if (!isGallery) {
    return [{ suffix: '', width: capped, quality: QUALITY_GRID }]
  }

  const isMiddle = posix.basename(relPath).startsWith('middle')
  const gridWidth = Math.min(isMiddle ? GRID_WIDTH_MIDDLE : GRID_WIDTH_SIDE, width)

  const plan = [{ suffix: '', width: gridWidth, quality: QUALITY_GRID }]
  if (width > gridWidth) {
    plan.push({ suffix: '-full', width, quality: QUALITY_FULL })
  }
  return plan
}

const sources = (await collect(IMG_DIR)).sort()
let sourceBytes = 0
let outputBytes = 0
let skipped = 0

for (const source of sources) {
  const relPath = relative(IMG_DIR, source).replace(/\\/g, '/')
  const { size } = await stat(source)

  if (size < MIN_SOURCE_BYTES && !(relPath in MAX_WIDTHS)) {
    skipped += 1
    continue
  }

  const image = sharp(source)
  const { width } = await image.metadata()
  sourceBytes += size

  const results = []
  for (const variant of planFor(relPath, width)) {
    const target = source.replace(SOURCE_EXT, `${variant.suffix}.webp`)

    if (!write) {
      results.push(`${variant.width}w${variant.suffix}`)
      continue
    }

    const { size: bytes } = await sharp(source)
      .resize({
        width: variant.width,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: variant.quality, effort: 5 })
      .toFile(target)

    outputBytes += bytes
    results.push(`${variant.suffix || 'main'}:${Math.round(bytes / 1024)}KB`)
  }

  if (write && deleteSource) {
    await unlink(source)
  }

  console.log(relPath, results.join(' '))
}

console.log(
  write
    ? `done. sources ${Math.round(sourceBytes / 1024 / 1024)}MB -> webp ${Math.round(outputBytes / 1024 / 1024)}MB (skipped ${skipped})`
    : `dry run. ${sources.length} sources, skipped ${skipped}. pass --write to encode.`,
)
