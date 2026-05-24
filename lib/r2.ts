import { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3'

const ACCOUNT_ID = process.env.R2_ACCOUNT_ID!
const ACCESS_KEY = process.env.R2_ACCESS_KEY_ID!
const SECRET_KEY = process.env.R2_SECRET_ACCESS_KEY!
export const BUCKET = process.env.R2_BUCKET_NAME!
export const METADATA_KEY = process.env.R2_METADATA_KEY || 'photos/photos.json'
export const UPLOAD_PREFIX = process.env.R2_UPLOAD_PREFIX || 'photos'
export const PUBLIC_BASE_URL = process.env.R2_PUBLIC_BASE_URL!

export const r2 = new S3Client({
  region: 'auto',
  endpoint: `https://${ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: { accessKeyId: ACCESS_KEY, secretAccessKey: SECRET_KEY },
})

export interface PhotoMeta {
  id: string
  cat: string
  src: string
  title: string
  location: string
  year: number
  tags: string[]
  span: number
  ar: string
  key: string
}

export interface CategoryMeta {
  id: string
  name: string
  slug: string
  kind: string
}

export interface MetadataStore {
  photos: PhotoMeta[]
  categories: CategoryMeta[]
}

export async function getMetadata(): Promise<MetadataStore> {
  try {
    const res = await r2.send(new GetObjectCommand({ Bucket: BUCKET, Key: METADATA_KEY }))
    const body = await res.Body!.transformToString()
    const raw = JSON.parse(body)
    // Normalize legacy format (url/category → src/cat)
    const photos: PhotoMeta[] = (raw.photos || []).map((p: any) => ({
      id: p.id,
      cat: p.cat || p.category || 'moments',
      src: p.src || p.url || '',
      title: p.title || '',
      location: p.location || 'India',
      year: p.year || (p.date ? parseInt(p.date.split('-')[0]) : 2024),
      tags: p.tags || (p.camera ? [p.camera] : []),
      span: p.span || 4,
      ar: p.ar || '3/2',
      key: p.key || '',
    }))
    const categories = raw.categories?.length ? raw.categories : defaultCategories()
    return { photos, categories }
  } catch {
    return { photos: [], categories: defaultCategories() }
  }
}

export async function putMetadata(store: MetadataStore): Promise<void> {
  await r2.send(new PutObjectCommand({
    Bucket: BUCKET,
    Key: METADATA_KEY,
    Body: JSON.stringify(store, null, 2),
    ContentType: 'application/json',
  }))
}

export async function uploadFile(key: string, body: Buffer, contentType: string): Promise<string> {
  await r2.send(new PutObjectCommand({ Bucket: BUCKET, Key: key, Body: body, ContentType: contentType }))
  return `${PUBLIC_BASE_URL}/${key}`
}

export async function deleteFile(key: string): Promise<void> {
  await r2.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }))
}

function defaultCategories(): CategoryMeta[] {
  return [
    { id: 'people', name: 'People', slug: 'people', kind: 'still' },
    { id: 'nature', name: 'Nature', slug: 'nature', kind: 'still' },
    { id: 'birds', name: 'Birds', slug: 'birds', kind: 'still' },
    { id: 'skies', name: 'Skies', slug: 'skies', kind: 'still' },
    { id: 'architecture', name: 'Architecture', slug: 'architecture', kind: 'still' },
    { id: 'foggy-nights', name: 'Foggy Nights', slug: 'foggy-nights', kind: 'still' },
    { id: 'yellows', name: 'Yellows', slug: 'yellows', kind: 'still' },
    { id: 'moments', name: 'Moments', slug: 'moments', kind: 'still' },
  ]
}
