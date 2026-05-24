import { NextResponse } from 'next/server'
import { getMetadata, putMetadata, deleteFile } from '../../../../lib/r2'

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const store = await getMetadata()
  const photo = store.photos.find(p => p.id === id)
  if (!photo) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  if (photo.key) await deleteFile(photo.key)
  store.photos = store.photos.filter(p => p.id !== id)
  await putMetadata(store)
  return NextResponse.json({ ok: true })
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const updates = await req.json()
  const store = await getMetadata()
  store.photos = store.photos.map(p => p.id === id ? { ...p, ...updates } : p)
  await putMetadata(store)
  return NextResponse.json({ ok: true })
}
