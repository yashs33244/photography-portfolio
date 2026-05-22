'use client'
import { useEffect, useRef, useMemo, useCallback } from 'react'
import { Photo } from './data'
import PhotoFrame from './PhotoFrame'

declare const gsap: any

interface LightboxProps {
  photo: Photo | null
  list: Photo[]
  onClose: () => void
  onNavigate: (p: Photo) => void
}

export default function Lightbox({ photo, list, onClose, onNavigate }: LightboxProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const maskRef = useRef<HTMLDivElement>(null)

  const idx = useMemo(() => list.findIndex(p => p.id === photo?.id), [list, photo])

  useEffect(() => {
    if (!photo) return
    const m = maskRef.current
    const s = stageRef.current
    if (m && s) {
      gsap.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.32, ease: 'power2.out' })
      gsap.fromTo(s, { scale: 0.96, y: 12, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.48, ease: 'power3.out' })
    }
  }, [photo?.id])

  const handleClose = useCallback(() => {
    const m = maskRef.current
    const s = stageRef.current
    if (m && s) {
      gsap.to(s, { scale: 0.97, opacity: 0, duration: 0.22, ease: 'power2.in' })
      gsap.to(m, { opacity: 0, duration: 0.28, ease: 'power2.in', onComplete: onClose })
    } else {
      onClose()
    }
  }, [onClose])

  useEffect(() => {
    if (!photo) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowLeft' && idx > 0) onNavigate(list[idx - 1])
      if (e.key === 'ArrowRight' && idx < list.length - 1) onNavigate(list[idx + 1])
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [photo, idx, list, handleClose, onNavigate])

  if (!photo) return null

  return (
    <div ref={maskRef} className="lb open" onClick={handleClose}>
      <div className="lb-counter">{String(idx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</div>
      <button className="lb-close" onClick={handleClose}>Close · Esc</button>
      {idx > 0 && (
        <button className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); onNavigate(list[idx - 1]) }}>‹</button>
      )}
      {idx < list.length - 1 && (
        <button className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); onNavigate(list[idx + 1]) }}>›</button>
      )}
      <div ref={stageRef} className="lb-stage" onClick={(e) => e.stopPropagation()}>
        <div className="lb-photo" style={{ aspectRatio: photo.ar || '3/2' }}>
          <PhotoFrame photo={photo} eager />
        </div>
        <div className="lb-meta">
          <div className="title">{photo.title}</div>
          <div>{photo.location} · {photo.year} · {photo.cat}</div>
        </div>
      </div>
    </div>
  )
}
