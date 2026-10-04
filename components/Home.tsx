'use client'
import { useEffect, useRef } from 'react'
import { STUDIO } from './data'
import { Photo } from './data'

declare const gsap: any

interface Route {
  kind: string
  cat?: string
  page?: string
}

interface HomeProps {
  onOpen: (p: Photo) => void
  setRoute: (r: Route) => void
  photos: Photo[]
}

export default function Home({ onOpen, setRoute, photos }: HomeProps) {
  const introRef = useRef<HTMLParagraphElement>(null)
  const reelRef = useRef<HTMLDivElement>(null)
  const heroImgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (introRef.current) {
      gsap.fromTo(introRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    }
    if (reelRef.current) {
      gsap.fromTo(reelRef.current, { opacity: 0, y: 24, scale: 1.02 }, { opacity: 1, y: 0, scale: 1, duration: 1.0, delay: 0.15, ease: 'power3.out' })
    }
    if (heroImgRef.current) {
      gsap.fromTo(heroImgRef.current,
        { scale: 1.0 },
        { scale: 1.06, duration: 16, ease: 'sine.inOut', repeat: -1, yoyo: true }
      )
    }
  }, [photos])

  const categories = Array.from(new Set(photos.map(p => p.cat)))
  const featured = photos[0]

  return (
    <div data-screen-label="Home" className="page-fade">
      <p ref={introRef} className="home-intro">
        <em>{STUDIO.name1} {STUDIO.name2}</em> — people, nature, birds, and the world in between.
      </p>

      {featured && (
        <div ref={reelRef} className="home-reel" onClick={() => onOpen(featured)} style={{ cursor: 'zoom-in' }}>
          <div ref={heroImgRef} style={{ position: 'absolute', inset: 0 }}>
            <img
              src={featured.src}
              alt={featured.title}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div className="reel-badge">Latest work</div>
          <div className="reel-title">{featured.title}</div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 56, paddingTop: 28, borderTop: '1px solid var(--rule)' }}>
        <div style={{ fontFamily: 'var(--display)', fontWeight: 600, fontStyle: 'italic', fontSize: 26, letterSpacing: '-0.02em' }}>
          Browse by category →
        </div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.06em' }}>
          {categories.length} categories · {photos.length} works
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginTop: 20 }}>
        {categories.slice(0, 6).map(catId => {
          const sample = photos.find(p => p.cat === catId)
          return (
            <div key={catId} className="tile" style={{ aspectRatio: '4/5' }} onClick={() => setRoute({ kind: 'category', cat: catId })}>
              {sample?.src && (
                <img
                  src={sample.src}
                  alt={catId}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              )}
              <div className="cap" style={{ opacity: 1, transform: 'none', left: 14, bottom: 14, fontSize: 12 }}>
                {catId.replace(/-/g, ' ').toUpperCase()} →
              </div>
            </div>
          )
        })}
      </div>

      {photos.length === 0 && (
        <div style={{ marginTop: 60, textAlign: 'center', color: 'var(--muted)', fontFamily: 'var(--mono)', fontSize: 12 }}>
          Loading photos…
        </div>
      )}
    </div>
  )
}
