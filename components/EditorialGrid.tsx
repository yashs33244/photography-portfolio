'use client'
import { useState, useCallback, useEffect, useRef, useMemo } from 'react'
import { Photo } from './data'

interface EditorialGridProps {
  photos: Photo[]
  onOpen: (p: Photo) => void
}

export default function EditorialGrid({ photos, onOpen }: EditorialGridProps) {
  const [loaded, setLoaded] = useState<Set<string>>(new Set())
  const [loaderGone, setLoaderGone] = useState(false)
  const loaderRef = useRef<HTMLDivElement>(null)

  const onLoad = useCallback((id: string) => {
    setLoaded(prev => new Set([...prev, id]))
  }, [])

  const allLoaded = photos.length > 0 && loaded.size >= photos.length

  // Stable key — only changes when the actual set of photo IDs changes,
  // not just when the array reference is recreated (e.g. parent re-renders
  // after closing the lightbox).
  const photoKey = useMemo(
    () => photos.map(p => p.id).join(','),
    [photos]
  )

  // Reset loader only when the photo set genuinely changes (new category).
  useEffect(() => {
    setLoaded(new Set())
    setLoaderGone(false)
  }, [photoKey])

  // Fade loader out once all images have loaded.
  useEffect(() => {
    if (!allLoaded || loaderGone) return
    const el = loaderRef.current
    if (!el) { setLoaderGone(true); return }
    el.style.transition = 'opacity .7s cubic-bezier(.4,0,.2,1)'
    el.style.opacity = '0'
    const t = setTimeout(() => setLoaderGone(true), 750)
    return () => clearTimeout(t)
  }, [allLoaded, loaderGone])

  return (
    <div style={{ position: 'relative' }}>
      {!loaderGone && (
        <div className="grid-loader" ref={loaderRef}>
          <div className="grid-loader-inner">
            <div className="grid-loader-bar">
              <div
                className="grid-loader-fill"
                style={{ width: photos.length ? `${(loaded.size / photos.length) * 100}%` : '0%' }}
              />
            </div>
            <div className="grid-loader-label">
              {photos.length === 0 ? 'Loading…' : `${loaded.size} / ${photos.length}`}
            </div>
          </div>
        </div>
      )}

      <div className={`photo-cols ${allLoaded ? 'photos-visible' : 'photos-hidden'}`}>
        {photos.map(p => (
          <div key={p.id} className="photo-col-item" onClick={() => onOpen(p)}>
            <div className="photo-col-sizer">
              <img
                src={p.src}
                alt={p.title}
                loading="lazy"
                decoding="async"
                onLoad={() => onLoad(p.id)}
                onError={() => onLoad(p.id)}
                className="photo-col-img loaded"
              />
              <div className="photo-col-caption">
                <span>{p.title}</span>
                <span className="photo-col-cat">{p.cat.replace(/-/g, ' ')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
