'use client'
import { useEffect, useRef } from 'react'
import { Photo, Category, ACTIVITY } from '../data'
import PhotoFrame from '../PhotoFrame'

declare const gsap: any

interface DashboardProps {
  photos: Photo[]
  categories: Category[]
  setPage: (p: string) => void
}

export default function Dashboard({ photos, categories, setPage }: DashboardProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(ref.current.querySelectorAll('.stat, .panel'),
      { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power2.out' }
    )
    ref.current.querySelectorAll<HTMLElement>('.stat .v').forEach(el => {
      const target = parseFloat(el.dataset.target || '')
      if (!isNaN(target)) {
        const o = { v: 0 }
        gsap.to(o, {
          v: target, duration: 1.2, ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString() }
        })
      }
    })
  }, [])

  const totalSize = '14.2 GB'
  const lastUpload = '12 min ago'

  return (
    <div ref={ref}>
      <div className="admin-head">
        <div>
          <h1 className="admin-h1">Welcome back, <em>Maren.</em></h1>
          <div className="admin-sub">STUDIO OVERVIEW · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
        </div>
        <div className="admin-actions">
          <button className="btn ghost" onClick={() => setPage('library')}>View Library</button>
          <button className="btn primary" onClick={() => setPage('upload')}>+ Upload Photos</button>
        </div>
      </div>

      <div className="stat-row">
        <div className="stat">
          <div className="k">Total photos</div>
          <div className="v" data-target={photos.length}>0</div>
          <div className="d">+14 this week</div>
        </div>
        <div className="stat">
          <div className="k">Categories</div>
          <div className="v" data-target={categories.length}>0</div>
          <div className="d">+1 new</div>
        </div>
        <div className="stat">
          <div className="k">R2 storage</div>
          <div className="v" style={{ fontSize: 36 }}>{totalSize}</div>
          <div className="d">of 50 GB plan</div>
        </div>
        <div className="stat alt">
          <div className="k">Last upload</div>
          <div className="v" style={{ fontSize: 26, fontStyle: 'italic', fontWeight: 500 }}>{lastUpload}</div>
          <div className="d">14 files · Editorial</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20 }}>
        <div className="panel">
          <div className="panel-h">
            <h3>Recent uploads</h3>
            <div className="meta">Last 24 hrs</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 8 }}>
            {photos.slice(0, 12).map(p => (
              <div key={p.id} style={{ aspectRatio: '1', overflow: 'hidden', background: 'var(--bg-tint)' }}>
                <PhotoFrame photo={p} text={false} />
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-h">
            <h3>Activity</h3>
            <div className="meta">Audit log</div>
          </div>
          <div className="activity">
            {ACTIVITY.slice(0, 6).map((a, i) => (
              <div className="item" key={i}>
                <div className="time">{a.t}</div>
                <div className="dot"></div>
                <div>{a.text}</div>
                <div className="verb">{a.verb}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginTop: 20 }}>
        {categories.slice(0, 3).map(c => {
          const count = photos.filter(p => p.cat === c.id).length
          const cover = photos.find(p => p.cat === c.id)
          return (
            <div key={c.id} className="panel" style={{ padding: 0, overflow: 'hidden' }}>
              {cover && <div style={{ aspectRatio: '16/9' }}><PhotoFrame photo={cover} /></div>}
              <div style={{ padding: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div>
                  <div style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontWeight: 600, fontSize: 24, letterSpacing: '-0.02em' }}>{c.name}</div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.08em', marginTop: 4 }}>{count} photos · {c.kind}</div>
                </div>
                <button className="btn ghost" onClick={() => setPage('library')}>Manage →</button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
