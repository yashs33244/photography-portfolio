import { NextResponse } from 'next/server'
import { uploadFile, getMetadata, putMetadata, UPLOAD_PREFIX, PhotoMeta } from '../../../lib/r2'

export async function POST(req: Request) {
  const formData = await req.formData()
  const file = formData.get('file') as File
  const cat = (formData.get('cat') as string) || 'moments'
  const title = (formData.get('title') as string) || file.name.replace(/\.[^.]+$/, '')
  const location = (formData.get('location') as string) || 'India'
  const year = parseInt((formData.get('year') as string) || String(new Date().getFullYear()))
  const tags = ((formData.get('tags') as string) || '').split(',').map(t => t.trim()).filter(Boolean)

  if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 })

  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const key = `${UPLOAD_PREFIX}/${cat}/${id}.${ext}`

  const buffer = Buffer.from(await file.arrayBuffer())
  const contentType = file.type || 'image/jpeg'
  const src = await uploadFile(key, buffer, contentType)

  const photo: PhotoMeta = {
    id,
    cat,
    src,
    title,
    location,
    year,
    tags,
    span: 4,
    ar: '3/2',
    key,
  }

  const store = await getMetadata()
  store.photos.push(photo)
  await putMetadata(store)

  return NextResponse.json({ ok: true, photo })
}
