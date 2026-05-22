'use client'
import { useEffect, useRef } from 'react'
import { PHOTOS, CATEGORIES, STUDIO } from './data'
import PhotoFrame from './PhotoFrame'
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
}

export default function Home({ onOpen, setRoute }: HomeProps) {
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
  }, [])

  const featured = PHOTOS.find(p => p.id === 'v01')!
  const reels = PHOTOS.filter(p => p.cat === 'video' && p.id !== 'v01')

  return (
    <div data-screen-label="Home" className="page-fade">
      <p ref={introRef} className="home-intro">
        {STUDIO.name1} {STUDIO.name2} is a director and photographer working across <em>beauty, lifestyle &amp; narrative</em>.
      </p>

      <div ref={reelRef} className="home-reel" onClick={() => onOpen(featured)} style={{ cursor: 'zoom-in' }}>
        <div ref={heroImgRef} style={{ position: 'absolute', inset: 0 }}>
          <PhotoFrame photo={featured} eager />
        </div>
        <div className="reel-badge">Latest · Short film</div>
        <div className="reel-title">{featured.title.split(' — ')[0]}</div>
      </div>

      <div className="reel-list">
        {reels.map(p => (
          <div key={p.id} className="tile" onClick={() => onOpen(p)}>
            <PhotoFrame photo={p} />
            <div className="cap">{p.title}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 56, paddingTop: 28, borderTop: '1px solid var(--rule)' }}>
        <div style={{ fontFamily: 'var(--display)', fontWeight: 600, fontStyle: 'italic', fontSize: 26, letterSpacing: '-0.02em' }}>
          Selected stills, by category →
        </div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.06em' }}>
          {CATEGORIES.length} categories · {PHOTOS.length} works
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginTop: 20 }}>
        {CATEGORIES.filter(c => c.id !== 'video').slice(0, 6).map(c => {
          const sample = PHOTOS.find(p => p.cat === c.id)
          return (
            <div key={c.id} className="tile" style={{ aspectRatio: '4/5' }} onClick={() => setRoute({ kind: 'category', cat: c.id })}>
              {sample && <PhotoFrame photo={sample} />}
              <div className="cap" style={{ opacity: 1, transform: 'none', left: 14, bottom: 14, fontSize: 12 }}>
                {c.name.toUpperCase()} →
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
