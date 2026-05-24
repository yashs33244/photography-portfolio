import { NextResponse } from 'next/server'
import { getMetadata, putMetadata, MetadataStore } from '../../../lib/r2'

export async function GET() {
  const store = await getMetadata()
  return NextResponse.json(store)
}

export async function POST(req: Request) {
  const store: MetadataStore = await req.json()
  await putMetadata(store)
  return NextResponse.json({ ok: true })
}
