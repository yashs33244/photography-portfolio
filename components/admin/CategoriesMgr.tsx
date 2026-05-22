'use client'
import { useState, useEffect, useRef } from 'react'
import { Category, Photo } from '../data'

declare const gsap: any

interface CategoriesMgrProps {
  categories: Category[]
  setCategories: (c: Category[]) => void
  photos: Photo[]
}

export default function CategoriesMgr({ categories, setCategories, photos }: CategoriesMgrProps) {
  const [draft, setDraft] = useState({ name: '', slug: '', kind: 'still' })
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof gsap !== 'undefined') {
      gsap.fromTo('.cat-row', { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.04, ease: 'power2.out' })
    }
  }, [])

  const add = () => {
    if (!draft.name.trim()) return
    const id = draft.slug.trim() || draft.name.toLowerCase().replace(/\s+/g, '-')
    if (categories.some(c => c.id === id)) { alert('Category exists'); return }
    const next = [...categories, { id, name: draft.name, slug: id, kind: draft.kind }]
    setCategories(next)
    setDraft({ name: '', slug: '', kind: 'still' })
  }

  const del = (id: string) => {
    if (photos.filter(p => p.cat === id).length > 0) {
      if (!confirm('This category contains photos. Delete anyway? Photos will become uncategorized.')) return
    }
    setCategories(categories.filter(c => c.id !== id))
  }

  const rename = (id: string, name: string) => setCategories(categories.map(c => c.id === id ? { ...c, name } : c))

  const move = (i: number, dir: number) => {
    const j = i + dir
    if (j < 0 || j >= categories.length) return
    const next = [...categories];
    [next[i], next[j]] = [next[j], next[i]]
    setCategories(next)
  }

  return (
    <div ref={ref}>
      <div className="admin-head">
        <div>
          <h1 className="admin-h1">Categories <em>manager</em></h1>
          <div className="admin-sub">{categories.length} categories · these become public nav links</div>
        </div>
      </div>

      <div className="cat-list">
        {categories.map((c, i) => {
          const count = photos.filter(p => p.cat === c.id).length
          return (
            <div className="cat-row" key={c.id}>
              <span className="handle">⋮⋮</span>
              <div>
                <input
                  className="name"
                  value={c.name}
                  onChange={(e) => rename(c.id, e.target.value)}
                  style={{ border: 'none', background: 'transparent', padding: 0, width: '100%' }}
                />
                <div className="slug">/{c.slug} · {c.kind}</div>
              </div>
              <div className="count">{count} photos</div>
              <div className="count" style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>{c.kind}</div>
              <div className="actions">
                <button onClick={() => move(i, -1)} title="Move up">↑</button>
                <button onClick={() => move(i, +1)} title="Move down">↓</button>
                <button className="del" onClick={() => del(c.id)}>Delete</button>
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ marginTop: 28 }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 10 }}>+ New category</div>
        <div className="cat-add">
          <input placeholder="Category name (e.g. Architecture)" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          <input placeholder="URL slug (optional)" value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} />
          <select value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value })}>
            <option value="still">Stills</option>
            <option value="motion">Motion / video</option>
          </select>
          <button className="btn primary" onClick={add}>Create</button>
        </div>
      </div>
    </div>
  )
}
