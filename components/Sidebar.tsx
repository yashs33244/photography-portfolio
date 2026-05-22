'use client'
import { useEffect, useRef } from 'react'
import { STUDIO, Category } from './data'

declare const gsap: any

interface Route {
  kind: string
  cat?: string
  page?: string
}

interface SidebarProps {
  route: Route
  setRoute: (r: Route) => void
  categories: Category[]
}

export default function Sidebar({ route, setRoute, categories }: SidebarProps) {
  const sideRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sideRef.current) return
    const tl = gsap.timeline()
    tl.fromTo(sideRef.current,
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
    )
    tl.fromTo(sideRef.current.querySelectorAll('.anim-in'),
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out' },
      '-=0.4'
    )
    tl.fromTo(sideRef.current.querySelectorAll('.sicon'),
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'back.out(2)' },
      '-=0.3'
    )
  }, [])

  return (
    <aside className="sidebar" ref={sideRef}>
      <button className="logo anim-in" onClick={() => setRoute({ kind: 'home' })} style={{ cursor: 'pointer' }}>
        <span><span className="mark"></span>{STUDIO.name1.toUpperCase()}</span>
        <span>{STUDIO.name2.toUpperCase()}</span>
        <span className="logo-sub">{STUDIO.tagline}</span>
      </button>

      <nav className="nav">
        {categories.map(c => (
          <button
            key={c.id}
            className={`anim-in ${route.kind === 'category' && route.cat === c.id ? 'active' : ''}`}
            onClick={() => setRoute({ kind: 'category', cat: c.id })}
          >
            {c.name}
          </button>
        ))}
        <div className="nav-divider anim-in"></div>
        <button
          className={`anim-in ${route.kind === 'about' ? 'active' : ''}`}
          onClick={() => setRoute({ kind: 'about' })}
        >
          About + Contact
        </button>
      </nav>

      <div className="side-footer anim-in">
        <div className="socials">
          <a className="sicon" href="#" aria-label="Instagram" title="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
              <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a className="sicon" href="#" aria-label="Vimeo" title="Vimeo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
              <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
              <path d="M8 9.5c1-1 2-1.2 2.5 0 .5 1.2.6 5 2 5 1.2 0 3-3.2 3.5-5.5 .3-1.4-1-1.6-2-1.2" />
            </svg>
          </a>
          <a className="sicon" href="#" aria-label="Behance" title="Behance">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h5a2.5 2.5 0 010 5H3z" />
              <path d="M3 11h5.5a2.75 2.75 0 010 5.5H3z" />
              <path d="M14 13.5a3 3 0 116 0c0 .3-.1.5-.3.5H14z" />
              <path d="M15 17.5c.5.6 1.4 1 2.3 1a3 3 0 002.4-1.2" />
              <path d="M15 7h4" />
            </svg>
          </a>
          <a className="sicon" href={`mailto:${STUDIO.email}`} aria-label="Email" title="Email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
              <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
              <path d="M4 7l8 6 8-6" />
            </svg>
          </a>
        </div>
        <div>
          <div className="label">Contact</div>
          <a href={`mailto:${STUDIO.email}`} className="val">{STUDIO.email}</a>
        </div>
        <div>
          <div className="label">Represented by</div>
          <span className="val">{STUDIO.reps}</span>
        </div>
        <div>
          <div className="label">Based in</div>
          <span className="val">{STUDIO.location}</span>
        </div>
      </div>
    </aside>
  )
}
