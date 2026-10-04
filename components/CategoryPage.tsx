'use client'
import { useMemo } from 'react'
import { Photo } from './data'
import EditorialGrid from './EditorialGrid'

interface CategoryPageProps {
  catId: string
  onOpen: (p: Photo) => void
  photos: Photo[]
}

export default function CategoryPage({ catId, onOpen, photos }: CategoryPageProps) {
  // Memoize so a parent re-render (e.g. closing the lightbox) never creates a
  // new array reference — EditorialGrid would otherwise re-mount from the
  // first batch again.
  const catPhotos = useMemo(() => photos.filter(p => p.cat === catId), [photos, catId])
  const catName = catId.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())

  return (
    <div data-screen-label={`Category ${catName}`} className="page-fade">
      <div className="page-head">
        <h1 className="page-title">
          {catName} <em>—</em>{' '}
          <span style={{ fontFamily: 'var(--mono)', fontSize: 14, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {String(catPhotos.length).padStart(2, '0')} works
          </span>
        </h1>
        <div className="page-meta">2020 — 2026</div>
      </div>
      <EditorialGrid photos={catPhotos} onOpen={onOpen} />
    </div>
  )
}
