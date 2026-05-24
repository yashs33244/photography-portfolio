'use client'
import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { Photo } from './data'

declare const gsap: any

interface LightboxProps {
  photo: Photo | null
  list: Photo[]
  onClose: () => void
  onNavigate: (p: Photo) => void
}

export default function Lightbox({ photo, list, onClose, onNavigate }: LightboxProps) {
  // Internal visibility — stays true during the closing animation
  const [open, setOpen] = useState(false)
  // Snapshot of the last non-null photo so we can render during close animation
  const [snap, setSnap] = useState<Photo | null>(null)

  const maskRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const closingRef = useRef(false)

  const displayed = snap

  const idx = useMemo(
    () => list.findIndex(p => p.id === displayed?.id),
    [list, displayed]
  )

  // ── Open ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!photo) return
    closingRef.current = false
    setSnap(photo)
    setOpen(true)
  }, [photo?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open || !maskRef.current || !stageRef.current) return
    gsap.fromTo(maskRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' })
    gsap.fromTo(stageRef.current,
      { opacity: 0, scale: 0.96, y: 14 },
      { opacity: 1, scale: 1, y: 0, duration: 0.44, ease: 'power3.out' }
    )
  }, [open, snap?.id])

  // ── Close ─────────────────────────────────────────────────────────────────
  const handleClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true

    const m = maskRef.current
    const s = stageRef.current

    const done = () => {
      setOpen(false)
      setSnap(null)
      closingRef.current = false
      onClose()
    }

    if (m && s && typeof gsap !== 'undefined') {
      gsap.to(s, { opacity: 0, scale: 0.96, duration: 0.18, ease: 'power2.in' })
      gsap.to(m, { opacity: 0, duration: 0.24, ease: 'power2.in', onComplete: done })
    } else {
      done()
    }
  }, [onClose])

  // ── Keyboard ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowLeft' && idx > 0) onNavigate(list[idx - 1])
      if (e.key === 'ArrowRight' && idx < list.length - 1) onNavigate(list[idx + 1])
    }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [open, idx, list, handleClose, onNavigate])

  // ── Navigate (update snap while open) ────────────────────────────────────
  useEffect(() => {
    if (photo && open) setSnap(photo)
  }, [photo]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!open && !snap) return null

  return (
    <div
      ref={maskRef}
      className="lb open"
      onClick={handleClose}
    >
      <div className="lb-counter">
        {String(idx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
      </div>

      <button className="lb-close" onClick={handleClose}>Close · Esc</button>

      {idx > 0 && (
        <button
          className="lb-nav lb-prev"
          onClick={e => { e.stopPropagation(); onNavigate(list[idx - 1]) }}
        >‹</button>
      )}
      {idx < list.length - 1 && (
        <button
          className="lb-nav lb-next"
          onClick={e => { e.stopPropagation(); onNavigate(list[idx + 1]) }}
        >›</button>
      )}

      <div
        ref={stageRef}
        className="lb-stage"
        onClick={e => e.stopPropagation()}
      >
        {displayed && (
          <>
            <img
              key={displayed.id}
              src={displayed.src}
              alt={displayed.title}
              className="lb-img"
            />
            <div className="lb-meta">
              <div className="title">{displayed.title}</div>
              <div>{displayed.cat.replace(/-/g, ' ')} · {displayed.year}</div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
