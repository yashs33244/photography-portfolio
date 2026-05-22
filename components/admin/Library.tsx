'use client'
import { useState, useMemo } from 'react'
import { Photo, Category } from '../data'
import PhotoFrame from '../PhotoFrame'
import EditDrawer from './EditDrawer'

interface LibraryProps {
  photos: Photo[]
  setPhotos: (p: Photo[]) => void
  categories: Category[]
  setPage: (p: string) => void
}

export default function Library({ photos, setPhotos, categories, setPage }: LibraryProps) {
  const [view, setView] = useState<'grid' | 'table'>('grid')
  const [q, setQ] = useState('')
  const [catFilter, setCatFilter] = useState('all')
  const [sort, setSort] = useState('recent')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [editing, setEditing] = useState<Photo | null>(null)

  const filtered = useMemo(() => {
    let r = photos
    if (catFilter !== 'all') r = r.filter(p => p.cat === catFilter)
    if (q.trim()) {
      const Q = q.toLowerCase()
      r = r.filter(p =>
        p.title.toLowerCase().includes(Q) ||
        p.location.toLowerCase().includes(Q) ||
        p.tags.some(t => t.toLowerCase().includes(Q))
      )
    }
    if (sort === 'title') r = [...r].sort((a, b) => a.title.localeCompare(b.title))
    if (sort === 'year') r = [...r].sort((a, b) => b.year - a.year)
    return r
  }, [photos, q, catFilter, sort])

  const toggleSel = (id: string) => {
    const s = new Set(selected)
    if (s.has(id)) s.delete(id); else s.add(id)
    setSelected(s)
  }
  const clearSel = () => setSelected(new Set())
  const selectAll = () => setSelected(new Set(filtered.map(p => p.id)))

  const bulkDelete = () => { setPhotos(photos.filter(p => !selected.has(p.id))); clearSel() }
  const bulkMove = (cat: string) => { setPhotos(photos.map(p => selected.has(p.id) ? { ...p, cat } : p)); clearSel() }
  const deleteOne = (id: string) => {
    if (!window.confirm('Delete this photo? This cannot be undone.')) return
    setPhotos(photos.filter(p => p.id !== id))
  }
  const savePhoto = (updated: Photo) => {
    setPhotos(photos.map(p => p.id === updated.id ? updated : p))
    setEditing(null)
  }

  return (
    <div>
      <div className="admin-head">
        <div>
          <h1 className="admin-h1">All <em>photos</em></h1>
          <div className="admin-sub">{filtered.length} of {photos.length} photos · Cloudflare R2</div>
        </div>
        <div className="admin-actions">
          <button className="btn ghost" onClick={selectAll}>Select all</button>
          <button className="btn primary" onClick={() => setPage('upload')}>+ Upload</button>
        </div>
      </div>

      <div className="lib-toolbar">
        <input className="search" placeholder="Search by title, location, tag…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
          <option value="all">ALL CATEGORIES</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name.toUpperCase()}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="recent">RECENT</option>
          <option value="title">TITLE A→Z</option>
          <option value="year">YEAR</option>
        </select>
        <div className="toggle">
          <button className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')}>GRID</button>
          <button className={view === 'table' ? 'on' : ''} onClick={() => setView('table')}>TABLE</button>
        </div>
      </div>

      {filtered.length === 0 && <div className="empty">No photos match your filters.</div>}

      {view === 'grid' && filtered.length > 0 && (
        <div className="lib-grid">
          {filtered.map(p => (
            <div
              key={p.id}
              className={`lib-card ${selected.has(p.id) ? 'selected' : ''}`}
              onClick={(e) => {
                if (e.shiftKey || e.metaKey || e.ctrlKey) toggleSel(p.id)
                else setEditing(p)
              }}
            >
              <PhotoFrame photo={p} text={false} />
              <div className="check" onClick={(e) => { e.stopPropagation(); toggleSel(p.id) }}>
                {selected.has(p.id) ? '✓' : '+'}
              </div>
              <div className="info">
                <div className="t">{p.title}</div>
                <div className="c">{p.cat.toUpperCase()} · {p.year}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'table' && filtered.length > 0 && (
        <table className="lib-table">
          <thead>
            <tr>
              <th style={{ width: 30 }}></th>
              <th>Preview</th>
              <th>Title</th>
              <th>Category</th>
              <th>Location</th>
              <th>Year</th>
              <th>Tags</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td><input type="checkbox" checked={selected.has(p.id)} onChange={() => toggleSel(p.id)} /></td>
                <td><div className="thumb" style={{ position: 'relative' }}><PhotoFrame photo={p} text={false} /></div></td>
                <td style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontWeight: 500, fontSize: 16, letterSpacing: '-0.01em' }}>{p.title}</td>
                <td style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>{p.cat}</td>
                <td>{p.location}</td>
                <td style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>{p.year}</td>
                <td>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {p.tags.slice(0, 3).map(t => (
                      <span key={t} style={{ fontFamily: 'var(--mono)', fontSize: 10, padding: '2px 6px', background: 'var(--bg-tint)' }}>{t}</span>
                    ))}
                  </div>
                </td>
                <td>
                  <div className="row-actions" style={{ justifyContent: 'flex-end' }}>
                    <button onClick={() => setEditing(p)}>Edit</button>
                    <button className="del" onClick={() => deleteOne(p.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selected.size > 0 && (
        <div className="bulkbar">
          <div className="count">{selected.size} selected</div>
          <select onChange={(e) => { if (e.target.value) { bulkMove(e.target.value); e.target.value = '' } }}>
            <option value="">MOVE TO CATEGORY…</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <div className="spacer"></div>
          <button className="btn ghost" style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'var(--bg)' }} onClick={clearSel}>Clear</button>
          <button className="btn danger" onClick={bulkDelete}>Delete {selected.size}</button>
        </div>
      )}

      {editing && (
        <EditDrawer
          photo={editing}
          categories={categories}
          onClose={() => setEditing(null)}
          onSave={savePhoto}
          onDelete={(id) => { deleteOne(id); setEditing(null) }}
        />
      )}
    </div>
  )
}
