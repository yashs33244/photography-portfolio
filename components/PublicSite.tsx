'use client'
import { useState, useEffect, useRef, useMemo } from 'react'
import { PHOTOS, CATEGORIES, STUDIO, Photo } from './data'
import Sidebar from './Sidebar'
import Home from './Home'
import CategoryPage from './CategoryPage'
import AboutPage from './AboutPage'
import Lightbox from './Lightbox'

declare const gsap: any

interface Route {
  kind: string
  cat?: string
  page?: string
}

interface PublicSiteProps {
  goAdmin: () => void
}

export default function PublicSite({ goAdmin }: PublicSiteProps) {
  const [route, setRoute] = useState<Route>({ kind: 'home' })
  const [lbPhoto, setLbPhoto] = useState<Photo | null>(null)
  const contentRef = useRef<HTMLElement>(null)

  const currentList = useMemo(() => {
    if (route.kind === 'category') return PHOTOS.filter(p => p.cat === route.cat)
    return PHOTOS
  }, [route])

  useEffect(() => {
    if (!contentRef.current) return
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }
    )
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [route])

  useEffect(() => {
    let buf = ''
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA') return
      buf += e.key.toLowerCase()
      if (buf.length > 6) buf = buf.slice(-6)
      if (buf.endsWith('admin')) goAdmin()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goAdmin])

  return (
    <div className="app">
      <Sidebar route={route} setRoute={setRoute} categories={CATEGORIES} />
      <main className="content" ref={contentRef}>
        {route.kind === 'home' && <Home onOpen={setLbPhoto} setRoute={setRoute} />}
        {route.kind === 'category' && route.cat && <CategoryPage catId={route.cat} onOpen={setLbPhoto} />}
        {route.kind === 'about' && <AboutPage />}

        <footer style={{ marginTop: 80, paddingTop: 22, borderTop: '1px solid var(--rule)', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.08em' }}>
          <div>© {STUDIO.name1} {STUDIO.name2} Studio · MMXXVI</div>
          <button onClick={goAdmin} style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.08em' }}>Admin →</button>
        </footer>
      </main>

      <Lightbox photo={lbPhoto} list={currentList} onClose={() => setLbPhoto(null)} onNavigate={setLbPhoto} />
    </div>
  )
}
