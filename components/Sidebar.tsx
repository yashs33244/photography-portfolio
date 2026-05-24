'use client'
import { useEffect, useRef, useState } from 'react'
import { STUDIO, Category } from './data'

declare const gsap: any

interface Route { kind: string; cat?: string; page?: string }

interface SidebarProps {
  route: Route
  setRoute: (r: Route) => void
  categories: Category[]
}

export default function Sidebar({ route, setRoute, categories }: SidebarProps) {
  const sideRef = useRef<HTMLElement>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Desktop entrance animation
  useEffect(() => {
    if (!sideRef.current) return
    const mq = window.matchMedia('(max-width: 768px)')
    if (mq.matches) return
    const tl = gsap.timeline()
    tl.fromTo(sideRef.current, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' })
    tl.fromTo(sideRef.current.querySelectorAll('.anim-in'),
      { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out' }, '-=0.4')
    tl.fromTo(sideRef.current.querySelectorAll('.sicon'),
      { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'back.out(2)' }, '-=0.3')
  }, [])

  // Lock body scroll when mobile nav open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const navigate = (r: Route) => {
    setRoute(r)
    setMobileOpen(false)
  }

  return (
    <>
      {/* ── Mobile top bar ─────────────────────────────────────────── */}
      <div className="mobile-bar">
        <button className="mobile-logo" onClick={() => navigate({ kind: 'home' })}>
          <span className="mark-dot" />
          {STUDIO.name1.toUpperCase()} {STUDIO.name2.toUpperCase()}
        </button>
        <button
          className={`burger ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* ── Mobile overlay nav ─────────────────────────────────────── */}
      {mobileOpen && (
        <div className="mobile-overlay" onClick={() => setMobileOpen(false)}>
          <nav className="mobile-nav" onClick={e => e.stopPropagation()}>
            <div className="mobile-nav-head">
              <span className="mobile-nav-title">{STUDIO.name1} {STUDIO.name2}</span>
              <button onClick={() => setMobileOpen(false)} className="mobile-nav-close">✕</button>
            </div>
            {categories.map(c => (
              <button
                key={c.id}
                className={route.kind === 'category' && route.cat === c.id ? 'active' : ''}
                onClick={() => navigate({ kind: 'category', cat: c.id })}
              >
                {c.name}
              </button>
            ))}
            <div className="mobile-nav-divider" />
            <button
              className={route.kind === 'about' ? 'active' : ''}
              onClick={() => navigate({ kind: 'about' })}
            >
              About + Contact
            </button>
            <div className="mobile-nav-footer">
              <a href={STUDIO.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href={STUDIO.twitter} target="_blank" rel="noopener noreferrer">X</a>
              <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
            </div>
          </nav>
        </div>
      )}

      {/* ── Desktop sidebar ────────────────────────────────────────── */}
      <aside className="sidebar" ref={sideRef}>
        <button className="logo anim-in" onClick={() => navigate({ kind: 'home' })} style={{ cursor: 'pointer' }}>
          <span><span className="mark"></span>{STUDIO.name1.toUpperCase()}</span>
          <span>{STUDIO.name2.toUpperCase()}</span>
          <span className="logo-sub">{STUDIO.tagline}</span>
        </button>

        <nav className="nav">
          {categories.map(c => (
            <button
              key={c.id}
              className={`anim-in ${route.kind === 'category' && route.cat === c.id ? 'active' : ''}`}
              onClick={() => navigate({ kind: 'category', cat: c.id })}
            >
              {c.name}
            </button>
          ))}
          <div className="nav-divider anim-in" />
          <button
            className={`anim-in ${route.kind === 'about' ? 'active' : ''}`}
            onClick={() => navigate({ kind: 'about' })}
          >
            About + Contact
          </button>
        </nav>

        <div className="side-footer anim-in">
          <div className="socials">
            <a className="sicon" href={STUDIO.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a className="sicon" href={STUDIO.twitter} target="_blank" rel="noopener noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4l16 16M4 20L20 4" />
              </svg>
            </a>
            <a className="sicon" href={STUDIO.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="3" />
                <path d="M7 10v7M7 7v.5" />
                <path d="M11 17v-4a2 2 0 014 0v4M11 10v7" />
              </svg>
            </a>
            <a className="sicon" href={`mailto:${STUDIO.email}`} aria-label="Email">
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
        </div>
      </aside>
    </>
  )
}
