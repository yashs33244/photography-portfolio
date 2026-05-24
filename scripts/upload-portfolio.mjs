import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Load env from .env
const envPath = path.join(__dirname, '..', '.env')
const env = fs.readFileSync(envPath, 'utf-8')
  .split('\n')
  .filter(l => l.includes('='))
  .reduce((acc, l) => {
    const [k, ...v] = l.split('=')
    acc[k.trim()] = v.join('=').trim()
    return acc
  }, {})

const r2 = new S3Client({
  region: 'auto',
  endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
})

const BUCKET = env.R2_BUCKET_NAME
const PUBLIC_BASE = env.R2_PUBLIC_BASE_URL
const METADATA_KEY = env.R2_METADATA_KEY || 'photos/photos.json'

// Category mapping: folder name → { id, name }
const CATEGORY_MAP = {
  'architecture': { id: 'architecture', name: 'Architecture' },
  'birds':        { id: 'birds',        name: 'Birds' },
  'fogg-nights':  { id: 'foggy-nights', name: 'Foggy Nights' },
  'Nature':       { id: 'nature',       name: 'Nature' },
  'noname':       { id: 'moments',      name: 'Moments' },
  'people':       { id: 'people',       name: 'People' },
  'skies':        { id: 'skies',        name: 'Skies' },
  'Yellows':      { id: 'yellows',      name: 'Yellows' },
}

async function uploadFile(key, filePath, contentType) {
  const body = fs.readFileSync(filePath)
  await r2.send(new PutObjectCommand({ Bucket: BUCKET, Key: key, Body: body, ContentType: contentType }))
  console.log(`  ✓ ${key}`)
  return `${PUBLIC_BASE}/${key}`
}

function getContentType(filename) {
  const ext = filename.split('.').pop().toLowerCase()
  if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg'
  if (ext === 'png') return 'image/png'
  if (ext === 'webp') return 'image/webp'
  return 'image/jpeg'
}

async function getExistingMetadata() {
  try {
    const res = await r2.send(new GetObjectCommand({ Bucket: BUCKET, Key: METADATA_KEY }))
    const body = await res.Body.transformToString()
    return JSON.parse(body)
  } catch {
    return { photos: [], categories: [] }
  }
}

async function main() {
  const portfolioDir = '/Users/tanishqsingh/Downloads/portfolio'
  const profilePic = '/Users/tanishqsingh/Downloads/DSC01307-2.jpg'

  console.log('📷 Yash Singh Photography — R2 Upload')
  console.log('Bucket:', BUCKET)
  console.log('')

  const store = await getExistingMetadata()
  console.log(`Existing photos in metadata: ${store.photos.length}`)

  // Upload profile picture
  console.log('\n→ Uploading profile picture...')
  try {
    const profileKey = 'profile/yash-profile.jpg'
    await uploadFile(profileKey, profilePic, 'image/jpeg')
  } catch (e) {
    console.error('  ✗ Profile pic failed:', e.message)
  }

  // Upload all portfolio photos
  const categories = Object.values(CATEGORY_MAP)
  const existingKeys = new Set(store.photos.map(p => p.key))

  for (const [folder, cat] of Object.entries(CATEGORY_MAP)) {
    const dir = path.join(portfolioDir, folder)
    if (!fs.existsSync(dir)) {
      console.log(`\n⚠ Skipping ${folder} (not found)`)
      continue
    }

    const files = fs.readdirSync(dir).filter(f => /\.(jpg|jpeg|png|webp|JPG|JPEG|PNG)$/i.test(f))
    console.log(`\n→ ${cat.name} (${files.length} photos)`)

    for (const filename of files) {
      const ext = filename.split('.').pop().toLowerCase()
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      const key = `photos/${cat.id}/${id}.${ext}`

      if (existingKeys.has(key)) {
        console.log(`  · skipping ${filename} (already uploaded)`)
        continue
      }

      const filePath = path.join(dir, filename)
      try {
        const src = await uploadFile(key, filePath, getContentType(filename))
        const cleanTitle = filename
          .replace(/\.[^.]+$/, '')
          .replace(/[-_]/g, ' ')
          .replace(/DSC\d+(-Enhanced-NR)?(-\d+)?/i, '')
          .replace(/IMG_\d+(_\d+)?/i, '')
          .replace(/PXL_\d+_\d+\.NIGHT/i, 'Night shot')
          .replace(/IMG\d+/i, '')
          .replace(/dalai-tl-\d+/i, 'Dalai Hills')
          .trim() || cat.name

        store.photos.push({
          id,
          cat: cat.id,
          src,
          title: cleanTitle || cat.name,
          location: 'India',
          year: 2024,
          tags: [cat.id],
          span: 4,
          ar: '3/2',
          key,
        })
      } catch (e) {
        console.error(`  ✗ ${filename}: ${e.message}`)
      }

      // Small delay to avoid rate limiting
      await new Promise(r => setTimeout(r, 100))
    }
  }

  // Set categories
  store.categories = [
    { id: 'people',       name: 'People',       slug: 'people',       kind: 'still' },
    { id: 'nature',       name: 'Nature',       slug: 'nature',       kind: 'still' },
    { id: 'birds',        name: 'Birds',        slug: 'birds',        kind: 'still' },
    { id: 'skies',        name: 'Skies',        slug: 'skies',        kind: 'still' },
    { id: 'architecture', name: 'Architecture', slug: 'architecture', kind: 'still' },
    { id: 'foggy-nights', name: 'Foggy Nights', slug: 'foggy-nights', kind: 'still' },
    { id: 'yellows',      name: 'Yellows',      slug: 'yellows',      kind: 'still' },
    { id: 'moments',      name: 'Moments',      slug: 'moments',      kind: 'still' },
  ]

  // Save metadata
  console.log('\n→ Saving metadata...')
  await r2.send(new PutObjectCommand({
    Bucket: BUCKET,
    Key: METADATA_KEY,
    Body: JSON.stringify(store, null, 2),
    ContentType: 'application/json',
  }))

  console.log(`\n✅ Done! ${store.photos.length} photos in metadata`)
  console.log(`   Public URL: ${PUBLIC_BASE}`)
}

main().catch(e => { console.error('Fatal:', e); process.exit(1) })
