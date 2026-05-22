'use client'
import { useState, useEffect, useRef } from 'react'
import { Photo, Category, PHOTOS, CATEGORIES, STUDIO } from '../data'
import Dashboard from './Dashboard'
import Library from './Library'
import Upload from './Upload'
import CategoriesMgr from './CategoriesMgr'
import ActivityLog from './ActivityLog'
import Settings from './Settings'

declare const gsap: any

interface AdminAppProps {
  onLogout: () => void
  onExit: () => void
}

export default function AdminApp({ onLogout, onExit }: AdminAppProps) {
  const [page, setPage] = useState('dashboard')
  const [photos, setPhotos] = useState<Photo[]>(PHOTOS)
  const [categories, setCategories] = useState<Category[]>(CATEGORIES)
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (mainRef.current && typeof gsap !== 'undefined') {
      gsap.fromTo(mainRef.current, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' })
    }
  }, [page])

  const nav = [
    { section: 'Studio' },
    { id: 'dashboard', name: 'Dashboard' },
    { id: 'library', name: 'All photos' },
    { id: 'upload', name: 'Bulk upload' },
    { section: 'Manage' },
    { id: 'categories', name: 'Categories' },
    { id: 'activity', name: 'Activity log' },
    { id: 'settings', name: 'Settings' },
  ]

  return (
    <div className="admin-shell" data-screen-label={`Admin ${page}`}>
      <aside className="admin-side">
        <div className="admin-logo">
          <em>{STUDIO.name1}</em> {STUDIO.name2}
          <span className="tag">Studio CMS</span>
        </div>
        <div className="admin-nav">
          {nav.map((n, i) =>
            'section' in n ? (
              <div key={'s' + i} className="admin-nav-section">{n.section}</div>
            ) : (
              <button key={n.id} className={page === n.id ? 'active' : ''} onClick={() => setPage(n.id!)}>
                <span className="dot"></span>{n.name}
              </button>
            )
          )}
        </div>
        <div className="admin-side-foot">
          Signed in as<br />
          <span style={{ color: '#fff' }}>{STUDIO.email}</span>
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <button onClick={onExit}>← View public site</button>
            <button onClick={onLogout}>Sign out</button>
          </div>
        </div>
      </aside>
      <main className="admin-main" ref={mainRef}>
        {page === 'dashboard' && <Dashboard photos={photos} categories={categories} setPage={setPage} />}
        {page === 'library' && <Library photos={photos} setPhotos={setPhotos} categories={categories} setPage={setPage} />}
        {page === 'upload' && <Upload categories={categories} onDone={() => setPage('library')} />}
        {page === 'categories' && <CategoriesMgr categories={categories} setCategories={setCategories} photos={photos} />}
        {page === 'activity' && <ActivityLog />}
        {page === 'settings' && <Settings />}
      </main>
    </div>
  )
}
