'use client'
import { useState, useEffect, useRef } from 'react'
import { Photo, Category } from '../data'
import PhotoFrame from '../PhotoFrame'

declare const gsap: any

interface EditDrawerProps {
  photo: Photo
  categories: Category[]
  onClose: () => void
  onSave: (p: Photo) => void
  onDelete: (id: string) => void
}

export default function EditDrawer({ photo, categories, onClose, onSave, onDelete }: EditDrawerProps) {
  const [draft, setDraft] = useState<Photo>(photo)
  const [tagInput, setTagInput] = useState('')
  const drawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (drawerRef.current && typeof gsap !== 'undefined') {
      gsap.fromTo(drawerRef.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
      )
    }
  }, [])

  const close = () => {
    if (drawerRef.current && typeof gsap !== 'undefined') {
      gsap.to(drawerRef.current, { x: 60, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: onClose })
    } else {
      onClose()
    }
  }

  const set = (k: keyof Photo, v: unknown) => setDraft({ ...draft, [k]: v })
  const addTag = (t: string) => {
    if (!t.trim() || draft.tags.includes(t.trim())) return
    set('tags', [...draft.tags, t.trim()])
    setTagInput('')
  }
  const removeTag = (t: string) => set('tags', draft.tags.filter(x => x !== t))

  return (
    <div className="drawer-mask" onClick={close}>
      <div className="drawer" ref={drawerRef} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <h2>Edit <em>photo</em></h2>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.1em', marginTop: 4, textTransform: 'uppercase' }}>ID · {draft.id}</div>
          </div>
          <button className="close" onClick={close}>Close · Esc</button>
        </div>
        <div className="preview"><PhotoFrame photo={draft} eager /></div>
        <div className="field">
          <label>Title</label>
          <input value={draft.title} onChange={(e) => set('title', e.target.value)} />
        </div>
        <div className="row">
          <div className="field">
            <label>Category</label>
            <select value={draft.cat} onChange={(e) => set('cat', e.target.value)}>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Year</label>
            <input type="number" value={draft.year} onChange={(e) => set('year', +e.target.value)} />
          </div>
        </div>
        <div className="field">
          <label>Location</label>
          <input value={draft.location} onChange={(e) => set('location', e.target.value)} />
        </div>
        <div className="field">
          <label>Alt text</label>
          <textarea defaultValue={`${draft.title} — photographed in ${draft.location}, ${draft.year}.`} />
        </div>
        <div className="field">
          <label>Tags</label>
          <div className="tags">
            {draft.tags.map(t => (
              <span key={t} className="tag">{t}<button onClick={() => removeTag(t)}>×</button></span>
            ))}
            <input
              placeholder="add tag + Enter"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(tagInput) } }}
            />
          </div>
        </div>
        <div className="row">
          <div className="field">
            <label>Aspect ratio</label>
            <select value={draft.ar} onChange={(e) => set('ar', e.target.value)}>
              <option value="3/4">3 / 4 portrait</option>
              <option value="4/3">4 / 3</option>
              <option value="3/2">3 / 2</option>
              <option value="16/9">16 / 9</option>
              <option value="1/1">Square</option>
            </select>
          </div>
          <div className="field">
            <label>Grid span</label>
            <select value={draft.span} onChange={(e) => set('span', +e.target.value)}>
              {[3, 4, 5, 6, 7, 8, 9, 12].map(n => <option key={n} value={n}>{n} columns</option>)}
            </select>
          </div>
        </div>
        <div className="drawer-foot">
          <button className="btn danger" onClick={() => { if (window.confirm('Delete this photo?')) onDelete(draft.id) }}>Delete</button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn ghost" onClick={close}>Cancel</button>
            <button className="btn primary" onClick={() => onSave(draft)}>Save changes</button>
          </div>
        </div>
      </div>
    </div>
  )
}
