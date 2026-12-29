/**
 * Optimize public images for faster production loads.
 * - Resize long edge to max 1920px
 * - Re-encode JPEG (mozjpeg q82) / WebP
 * - Convert large opaque PNGs → JPEG (updates path map)
 * - Write tiny .blur.webp placeholders for progressive UX
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import sharp from 'sharp'

const execFileAsync = promisify(execFile)
const IMAGES_ROOT = path.resolve('public/images')
const VIDEO_PATH = path.resolve('public/Videos/NMT/nmt-rise.mp4')
const MAX_EDGE = 1920
const JPEG_QUALITY = 82
const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp'])

const pngToJpgMap = new Map()

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await walk(full)))
    else files.push(full)
  }
  return files
}

function isBlurSibling(file) {
  return file.endsWith('.blur.webp')
}

async function optimizeImage(file) {
  const ext = path.extname(file).toLowerCase()
  if (!IMAGE_EXT.has(ext) || isBlurSibling(file)) return null

  const input = await fs.readFile(file)
  const before = input.length
  const base = sharp(input, { failOn: 'none' }).rotate()
  const meta = await base.metadata()
  const width = meta.width || MAX_EDGE
  const height = meta.height || MAX_EDGE
  const longEdge = Math.max(width, height)

  let pipeline = sharp(input, { failOn: 'none' }).rotate()
  if (longEdge > MAX_EDGE) {
    pipeline = pipeline.resize({
      width: width >= height ? MAX_EDGE : null,
      height: height > width ? MAX_EDGE : null,
      fit: 'inside',
      withoutEnlargement: true,
    })
  }

  const opaquePng = ext === '.png' && meta.hasAlpha !== true
  let outPath = file
  let outBuffer

  if (ext === '.jpg' || ext === '.jpeg' || opaquePng) {
    outBuffer = await pipeline
      .jpeg({ quality: JPEG_QUALITY, mozjpeg: true, chromaSubsampling: '4:2:0' })
      .toBuffer()
    if (opaquePng) {
      outPath = file.replace(/\.png$/i, '.jpg')
      pngToJpgMap.set(
        '/' + path.relative('public', file).split(path.sep).join('/'),
        '/' + path.relative('public', outPath).split(path.sep).join('/')
      )
    }
  } else if (ext === '.webp') {
    outBuffer = await pipeline.webp({ quality: 80 }).toBuffer()
  } else {
    outBuffer = await pipeline.png({ compressionLevel: 9 }).toBuffer()
  }

  const finalSize = outBuffer.length
  // Write when smaller, resized, or PNG→JPG conversion
  if (finalSize < before * 0.98 || outPath !== file || longEdge > MAX_EDGE) {
    await fs.writeFile(outPath, outBuffer)
    if (outPath !== file) await fs.unlink(file).catch(() => {})
  }

  const blurPath = `${outPath.replace(/\.(jpg|jpeg|png|webp)$/i, '')}.blur.webp`
  const blurBuffer = await sharp(await fs.readFile(outPath))
    .resize({ width: 24 })
    .webp({ quality: 35 })
    .blur()
    .toBuffer()
  await fs.writeFile(blurPath, blurBuffer)

  const after = (await fs.stat(outPath)).size
  return {
    file: path.relative(process.cwd(), outPath),
    before,
    after,
  }
}

async function optimizeVideo() {
  try {
    await fs.access(VIDEO_PATH)
  } catch {
    console.log('No video to optimize.')
    return
  }

  let ffmpegPath
  try {
    ffmpegPath = (await import('@ffmpeg-installer/ffmpeg')).default.path
  } catch {
    console.log('ffmpeg installer missing — skip video.')
    return
  }

  const tmp = VIDEO_PATH.replace(/\.mp4$/i, '.web.mp4')
  const before = (await fs.stat(VIDEO_PATH)).size

  try {
    await execFileAsync(ffmpegPath, [
      '-y',
      '-i',
      VIDEO_PATH,
      '-vf',
      'scale=\'min(1280,iw)\':\'min(720,ih)\':force_original_aspect_ratio=decrease',
      '-c:v',
      'libx264',
      '-preset',
      'medium',
      '-crf',
      '28',
      '-movflags',
      '+faststart',
      '-an',
      tmp,
    ])
    const after = (await fs.stat(tmp)).size
    if (after < before) {
      await fs.rename(tmp, VIDEO_PATH)
      console.log(
        `Video: -${Math.round((1 - after / before) * 100)}%  (${(before / 1024 / 1024).toFixed(2)}MB → ${(after / 1024 / 1024).toFixed(2)}MB)`
      )
    } else {
      await fs.unlink(tmp).catch(() => {})
      console.log('Video already efficient — kept original.')
    }
  } catch (err) {
    console.error('Video optimize failed:', err.message)
    await fs.unlink(tmp).catch(() => {})
  }
}

async function rewritePngRefs() {
  if (!pngToJpgMap.size) return
  const targets = [
    'src',
    'index.html',
    'public/sitemap.xml',
  ]

  async function rewriteFile(file) {
    let text = await fs.readFile(file, 'utf8')
    let changed = false
    for (const [from, to] of pngToJpgMap) {
      if (text.includes(from)) {
        text = text.split(from).join(to)
        changed = true
      }
    }
    if (changed) await fs.writeFile(file, text)
  }

  async function walkSrc(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true })
    for (const entry of entries) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) await walkSrc(full)
      else if (/\.(js|jsx|ts|tsx|html|xml|css|json|md)$/i.test(entry.name)) {
        await rewriteFile(full)
      }
    }
  }

  for (const t of targets) {
    const full = path.resolve(t)
    const stat = await fs.stat(full).catch(() => null)
    if (!stat) continue
    if (stat.isDirectory()) await walkSrc(full)
    else await rewriteFile(full)
  }

  console.log(`Updated ${pngToJpgMap.size} PNG→JPG path references.`)
}

async function main() {
  const files = await walk(IMAGES_ROOT)
  let saved = 0
  let totalBefore = 0
  let totalAfter = 0

  console.log(`Optimizing ${files.length} files under public/images...\n`)

  for (const file of files) {
    try {
      const result = await optimizeImage(file)
      if (!result) continue
      totalBefore += result.before
      totalAfter += result.after
      const pct = Math.round((1 - result.after / result.before) * 100)
      console.log(
        `${String(pct).padStart(3)}%  ${result.file}  (${(result.before / 1024).toFixed(0)}KB → ${(result.after / 1024).toFixed(0)}KB)`
      )
      if (result.after < result.before) saved += result.before - result.after
    } catch (err) {
      console.error(`Failed: ${file}`, err.message)
    }
  }

  await rewritePngRefs()
  console.log('\nOptimizing video...')
  await optimizeVideo()

  console.log(
    `\nImages saved ~${(saved / 1024 / 1024).toFixed(2)} MB (${(totalBefore / 1024 / 1024).toFixed(2)} → ${(totalAfter / 1024 / 1024).toFixed(2)} MB)`
  )
}

main()
