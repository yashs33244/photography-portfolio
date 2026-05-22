'use client'
import { PHOTOS, CATEGORIES, Photo } from './data'
import EditorialGrid from './EditorialGrid'

interface CategoryPageProps {
  catId: string
  onOpen: (p: Photo) => void
}

export default function CategoryPage({ catId, onOpen }: CategoryPageProps) {
  const cat = CATEGORIES.find(c => c.id === catId)!
  const photos = PHOTOS.filter(p => p.cat === catId)

  return (
    <div data-screen-label={`Category ${cat.name}`} className="page-fade">
      <div className="page-head">
        <h1 className="page-title">
          {cat.name} <em>—</em>{' '}
          <span style={{ fontFamily: 'var(--mono)', fontSize: 14, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {String(photos.length).padStart(2, '0')} works
          </span>
        </h1>
        <div className="page-meta">2022 — 2025</div>
      </div>
      <EditorialGrid photos={photos} onOpen={onOpen} />
    </div>
  )
}
