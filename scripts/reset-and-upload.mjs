import { S3Client, ListObjectsV2Command, DeleteObjectsCommand, PutObjectCommand } from '@aws-sdk/client-s3'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { execSync } from 'child_process'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const envPath = path.join(__dirname, '..', '.env')
const env = fs.readFileSync(envPath, 'utf-8')
  .split('\n').filter(l => l.includes('='))
  .reduce((a, l) => { const [k, ...v] = l.split('='); a[k.trim()] = v.join('=').trim(); return a }, {})

const r2 = new S3Client({
  region: 'auto',
  endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
})

const BUCKET = env.R2_BUCKET_NAME
const PUBLIC_BASE = env.R2_PUBLIC_BASE_URL
const METADATA_KEY = env.R2_METADATA_KEY || 'photos/photos.json'

// ── 1. Delete all existing objects ────────────────────────────────────────────
async function nukeAll() {
  console.log('🗑  Deleting all existing R2 objects…')
  let cont, total = 0
  do {
    const list = await r2.send(new ListObjectsV2Command({ Bucket: BUCKET, ContinuationToken: cont }))
    const keys = (list.Contents || []).map(o => ({ Key: o.Key }))
    if (keys.length) {
      await r2.send(new DeleteObjectsCommand({ Bucket: BUCKET, Delete: { Objects: keys } }))
      total += keys.length
    }
    cont = list.NextContinuationToken
  } while (cont)
  console.log(`   ✓ Deleted ${total} objects`)
}

// ── 2. Get real image dimensions via macOS sips ────────────────────────────────
function getDimensions(filePath) {
  try {
    const out = execSync(`sips -g pixelWidth -g pixelHeight "${filePath}" 2>/dev/null`, { encoding: 'utf-8' })
    const w = parseInt(out.match(/pixelWidth:\s*(\d+)/)?.[1] || '1')
    const h = parseInt(out.match(/pixelHeight:\s*(\d+)/)?.[1] || '1')
    return { w, h }
  } catch {
    return { w: 3, h: 2 }
  }
}

function toArString(w, h) {
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b)
  const g = gcd(w, h)
  return `${w / g}/${h / g}`
}

// ── 3. Upload one file ─────────────────────────────────────────────────────────
async function uploadOne(filePath, key) {
  const body = fs.readFileSync(filePath)
  const ext = path.extname(filePath).slice(1).toLowerCase()
  const ct = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg'
  await r2.send(new PutObjectCommand({ Bucket: BUCKET, Key: key, Body: body, ContentType: ct }))
  return `${PUBLIC_BASE}/${key}`
}

// ── 4. Category map: folder → { id, name } ────────────────────────────────────
const CATEGORIES = {
  'architecture': { id: 'architecture', name: 'Architecture' },
  'birds':        { id: 'birds',        name: 'Birds' },
  'fogg-nights':  { id: 'foggy-nights', name: 'Foggy Nights' },
  'Nature':       { id: 'nature',       name: 'Nature' },
  'noname':       { id: 'moments',      name: 'Moments' },
  'people':       { id: 'people',       name: 'People' },
  'skies':        { id: 'skies',        name: 'Skies' },
  'Yellows':      { id: 'yellows',      name: 'Yellows' },
}

// ── 5. Main ────────────────────────────────────────────────────────────────────
async function main() {
  const portfolioDir = '/Users/tanishqsingh/Downloads/portfolio'
  const profilePic   = '/Users/tanishqsingh/Downloads/DSC01307-2.jpg'

  await nukeAll()

  const photos = []

  // Profile picture
  console.log('\n→ Uploading profile picture…')
  try {
    await uploadOne(profilePic, 'profile/yash-profile.jpg')
    console.log('  ✓ profile/yash-profile.jpg')
  } catch (e) { console.error('  ✗ profile pic:', e.message) }

  // Portfolio photos
  for (const [folder, cat] of Object.entries(CATEGORIES)) {
    const dir = path.join(portfolioDir, folder)
    if (!fs.existsSync(dir)) { console.log(`\n⚠ Skipping ${folder} — not found`); continue }

    const files = fs.readdirSync(dir).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f))
    console.log(`\n→ ${cat.name} (${files.length} photos)`)

    for (const filename of files) {
      const filePath = path.join(dir, filename)
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      const ext = path.extname(filename).slice(1).toLowerCase() === 'jpeg' ? 'jpg'
                : path.extname(filename).slice(1).toLowerCase()
      const key = `photos/${cat.id}/${id}.${ext}`

      try {
        const { w, h } = getDimensions(filePath)
        const ar = toArString(w, h)
        const src = await uploadOne(filePath, key)

        photos.push({ id, cat: cat.id, src, title: cat.name, location: 'India', year: 2024, tags: [cat.id], w, h, ar, key })
        console.log(`  ✓ ${filename}  [${w}×${h}]`)
      } catch (e) {
        console.error(`  ✗ ${filename}: ${e.message}`)
      }

      await new Promise(r => setTimeout(r, 80))
    }
  }

  // Save metadata
  const store = {
    photos,
    categories: Object.values(CATEGORIES).map(c => ({
      id: c.id, name: c.name, slug: c.id, kind: 'still',
    })),
  }

  console.log('\n→ Writing metadata…')
  await r2.send(new PutObjectCommand({
    Bucket: BUCKET, Key: METADATA_KEY,
    Body: JSON.stringify(store, null, 2), ContentType: 'application/json',
  }))

  console.log(`\n✅  ${photos.length} photos uploaded across ${Object.keys(CATEGORIES).length} categories`)
}

main().catch(e => { console.error('Fatal:', e); process.exit(1) })
