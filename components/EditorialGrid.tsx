'use client'
import { useEffect, useRef } from 'react'
import { Photo } from './data'
import PhotoFrame from './PhotoFrame'

declare const gsap: any

interface EditorialGridProps {
  photos: Photo[]
  onOpen: (p: Photo) => void
}

export default function EditorialGrid({ photos, onOpen }: EditorialGridProps) {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!gridRef.current) return
    const tiles = gridRef.current.querySelectorAll('.tile')
    gsap.fromTo(tiles,
      { opacity: 0, y: 18, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.75, stagger: 0.045, ease: 'power3.out' }
    )
  }, [photos])

  return (
    <div className="grid" ref={gridRef}>
      {photos.map((p) => (
        <div
          key={p.id}
          className={`tile s-${p.span}`}
          style={{ aspectRatio: p.ar }}
          onClick={() => onOpen(p)}
        >
          <PhotoFrame photo={p} />
          <div className="cap">{p.title} — {p.location}</div>
        </div>
      ))}
    </div>
  )
}
