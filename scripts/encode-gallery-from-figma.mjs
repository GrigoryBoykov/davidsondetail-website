import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import sharp from 'sharp'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const tmp = path.join(root, 'tmp-figma')

const QUALITY_GRID = 86
const QUALITY_FULL = 88
const GRID_SIDE = 760
const GRID_MIDDLE = 1280

function curl(url, out) {
  const r = spawnSync('curl.exe', ['-sL', '-o', out, url], { stdio: 'inherit' })
  if (r.status !== 0 || !fs.existsSync(out) || fs.statSync(out).size < 1000) {
    throw new Error(`download failed: ${out}`)
  }
}

async function writeWebp(src, dest, { width, quality }) {
  const outTmp = dest + '.new'
  let pipe = sharp(src).rotate()
  if (width) pipe = pipe.resize({ width, fit: 'inside', withoutEnlargement: true })
  await pipe.webp({ quality, effort: 5 }).toFile(outTmp)
  fs.copyFileSync(outTmp, dest)
  try {
    fs.unlinkSync(outTmp)
  } catch {}
  const m = await sharp(dest).metadata()
  console.log(
    `${Math.round(fs.statSync(dest).size / 1024)}KB`,
    `${m.width}x${m.height}`,
    path.relative(root, dest),
  )
}

// Gallery page wrappers at 4x (same as original pipeline)
const gallery = [
  ['complete-detail', 'left-top', 'https://www.figma.com/api/mcp/asset/4c7c313a-734f-4890-ac0a-1871e563916d.png'],
  ['complete-detail', 'left-bottom', 'https://www.figma.com/api/mcp/asset/cdf02a7f-f11c-4f7e-8d2e-3c3fc7ed6a24.png'],
  ['complete-detail', 'middle', 'https://www.figma.com/api/mcp/asset/a112ba2f-762e-4ed7-9323-d2d3c6872e43.png'],
  ['complete-detail', 'right-top', 'https://www.figma.com/api/mcp/asset/e2514ffa-a737-4e75-8912-107c0a34f9ed.png'],
  ['complete-detail', 'right-bottom', 'https://www.figma.com/api/mcp/asset/5e1ebe0d-bda8-4b1c-b80f-7cc189a781e9.png'],
  ['express-detail', 'left-top', 'https://www.figma.com/api/mcp/asset/f533f8bc-946e-4a50-877e-94f10a52c9d2.png'],
  ['express-detail', 'left-bottom', 'https://www.figma.com/api/mcp/asset/235060fb-ec64-44a7-b086-7081c6839213.png'],
  ['express-detail', 'middle', 'https://www.figma.com/api/mcp/asset/163b5465-cd6d-401c-82dd-d0d7a24bbbe3.png'],
  ['express-detail', 'right-top', 'https://www.figma.com/api/mcp/asset/652d1a72-191b-441b-88bf-038e56cf6e97.png'],
  ['express-detail', 'right-bottom', 'https://www.figma.com/api/mcp/asset/1e354d77-e1ce-49f4-969b-af5a4e77a0f8.png'],
  ['interior-detail', 'left-top', 'https://www.figma.com/api/mcp/asset/46b237cb-1eb6-48f5-87d4-3ee7d49cce12.png'],
  ['interior-detail', 'left-bottom', 'https://www.figma.com/api/mcp/asset/855db4f0-c875-4a6d-a70c-e7bfa5ed919e.png'],
  ['interior-detail', 'middle', 'https://www.figma.com/api/mcp/asset/de9379d7-27f8-40e2-9dfd-38d8e0cc194f.png'],
  ['interior-detail', 'right-top', 'https://www.figma.com/api/mcp/asset/3f2f590b-562a-4e38-99ec-abed4993acf5.png'],
  ['interior-detail', 'right-bottom', 'https://www.figma.com/api/mcp/asset/19623d0f-fb89-4bcb-bc34-d889b4356ea2.png'],
  ['exterior-detail', 'left-top', 'https://www.figma.com/api/mcp/asset/90a9d0ee-8f4d-4390-be94-b9bb57dfd861.png'],
  ['exterior-detail', 'left-bottom', 'https://www.figma.com/api/mcp/asset/664895dd-fb1b-46fa-b213-ac745cbfaa43.png'],
  ['exterior-detail', 'middle', 'https://www.figma.com/api/mcp/asset/4cf9c596-cc16-4950-a383-f8488ba7af09.png'],
  ['exterior-detail', 'right-top', 'https://www.figma.com/api/mcp/asset/bd4fe081-8391-4a49-986e-a34b0a9b6a07.png'],
  ['exterior-detail', 'right-bottom', 'https://www.figma.com/api/mcp/asset/0379f7b9-6b35-41ee-96b0-fbc9c2be7df1.png'],
  ['paint-correction', 'left-top', 'https://www.figma.com/api/mcp/asset/0f43636a-5178-4a4d-b1e6-582fa81b73ba.png'],
  ['paint-correction', 'left-bottom', 'https://www.figma.com/api/mcp/asset/24213924-9c43-4dd6-ae8f-6c47f7797cfc.png'],
  ['paint-correction', 'middle', 'https://www.figma.com/api/mcp/asset/fd0d026b-14dc-4916-a026-5883be795a8b.png'],
  ['paint-correction', 'right-top', 'https://www.figma.com/api/mcp/asset/478ce870-b41b-4a47-a9fa-75c6fa8aee3d.png'],
  ['paint-correction', 'right-bottom', 'https://www.figma.com/api/mcp/asset/7fa1cfe9-465a-4190-8284-affdc7e2795f.png'],
  ['ceramic-coating', 'left-top', 'https://www.figma.com/api/mcp/asset/56cf3835-5400-4e42-be78-92c6bf85b36b.png'],
  ['ceramic-coating', 'left-bottom', 'https://www.figma.com/api/mcp/asset/f1f26ab8-fed3-4082-823f-2814e4482ec4.png'],
  ['ceramic-coating', 'middle', 'https://www.figma.com/api/mcp/asset/dd7ef132-ecfb-4142-a7f8-4eb3e3a5735c.png'],
  ['ceramic-coating', 'right-top', 'https://www.figma.com/api/mcp/asset/664e1312-f15f-4996-a8b1-0410aa9823b1.png'],
  ['ceramic-coating', 'right-bottom', 'https://www.figma.com/api/mcp/asset/912a2f56-eedb-4f7d-8612-539e0cbe2c0f.png'],
]

for (const [slug, name, url] of gallery) {
  const src = path.join(tmp, `g4-${slug}-${name}.png`)
  if (!fs.existsSync(src) || fs.statSync(src).size < 500000) curl(url, src)

  const meta = await sharp(src).metadata()
  const gridCap = name === 'middle' ? GRID_MIDDLE : GRID_SIDE
  const gridW = Math.min(gridCap, meta.width)
  const gridDest = path.join(root, `assets/img/gallery/${slug}/${name}.webp`)
  const fullDest = path.join(root, `assets/img/gallery/${slug}/${name}-full.webp`)

  await writeWebp(src, gridDest, { width: gridW, quality: QUALITY_GRID })
  // Always write -full for lightbox imports (master resolution, q88)
  await writeWebp(src, fullDest, { width: meta.width, quality: QUALITY_FULL })
}

console.log('gallery 4x done')
