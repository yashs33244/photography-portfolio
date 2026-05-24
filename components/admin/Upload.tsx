'use client'
import { useState, useEffect, useRef } from 'react'
import { Category } from '../data'

declare const gsap: any

interface UploadProps {
  categories: Category[]
  onDone: () => void
}

interface UploadFile {
  id: string
  name: string
  size: string
  file: File
  progress: number
  status: 'queued' | 'uploading' | 'done' | 'error'
  errorMsg?: string
}

export default function Upload({ categories, onDone }: UploadProps) {
  const [files, setFiles] = useState<UploadFile[]>([])
  const [defaultCat, setDefaultCat] = useState(categories[0]?.id || 'moments')
  const [defaultTags, setDefaultTags] = useState('')
  const [defaultYear, setDefaultYear] = useState(new Date().getFullYear())
  const [over, setOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const dropRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (typeof gsap !== 'undefined') {
      gsap.fromTo('.upload-fade', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power2.out' })
    }
  }, [])

  const addFiles = (fileList: FileList) => {
    const newFiles: UploadFile[] = Array.from(fileList).map(f => ({
      id: Date.now() + '-' + Math.random().toString(36).slice(2),
      name: f.name,
      size: (f.size / 1024 / 1024).toFixed(1) + ' MB',
      file: f,
      progress: 0,
      status: 'queued',
    }))
    setFiles(prev => [...prev, ...newFiles])
  }

  const uploadAll = async () => {
    if (uploading || files.length === 0) return
    setUploading(true)
    const tags = defaultTags.split(',').map(t => t.trim()).filter(Boolean)

    for (const f of files) {
      if (f.status === 'done') continue
      setFiles(prev => prev.map(x => x.id === f.id ? { ...x, status: 'uploading', progress: 10 } : x))

      try {
        const fd = new FormData()
        fd.append('file', f.file)
        fd.append('cat', defaultCat)
        fd.append('tags', tags.join(','))
        fd.append('year', String(defaultYear))
        fd.append('location', 'India')
        fd.append('title', f.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '))

        setFiles(prev => prev.map(x => x.id === f.id ? { ...x, progress: 40 } : x))

        const res = await fetch('/api/upload', { method: 'POST', body: fd })
        const data = await res.json()

        if (!res.ok || !data.ok) throw new Error(data.error || 'Upload failed')

        setFiles(prev => prev.map(x => x.id === f.id ? { ...x, status: 'done', progress: 100 } : x))
      } catch (err: any) {
        setFiles(prev => prev.map(x => x.id === f.id ? { ...x, status: 'error', errorMsg: err.message, progress: 0 } : x))
      }
    }
    setUploading(false)
  }

  const doneCount = files.filter(f => f.status === 'done').length
  const totalSize = files.length ? files.reduce((s, f) => s + parseFloat(f.size), 0).toFixed(1) + ' MB' : '0 MB'

  return (
    <div>
      <div className="admin-head upload-fade">
        <div>
          <h1 className="admin-h1">Bulk <em>upload</em></h1>
          <div className="admin-sub">Drag photos in or click to browse · uploads go to Cloudflare R2</div>
        </div>
        <div className="admin-actions">
          <button className="btn ghost" onClick={() => setFiles([])}>Clear</button>
          <button className="btn primary" disabled={files.length === 0 || uploading} onClick={uploadAll}>
            {uploading ? 'Uploading…' : `Upload ${files.length} file${files.length !== 1 ? 's' : ''} →`}
          </button>
          <button className="btn ghost" disabled={doneCount === 0} onClick={onDone}>Finish &amp; view library →</button>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*"
        style={{ display: 'none' }}
        onChange={e => e.target.files && addFiles(e.target.files)}
      />

      <div
        ref={dropRef}
        className={`dropzone upload-fade ${over ? 'over' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files) }}
        onClick={() => inputRef.current?.click()}
        style={{ cursor: 'pointer' }}
      >
        <div className="icon">↓</div>
        <h3>Drop photos to upload</h3>
        <p>JPG · PNG · WEBP — up to 80 MB each</p>
        <button className="btn primary" onClick={e => { e.stopPropagation(); inputRef.current?.click() }}>Browse files</button>
      </div>

      <div className="upload-meta upload-fade" style={{ marginTop: 24 }}>
        <div className="field">
          <label>Apply category</label>
          <select value={defaultCat} onChange={(e) => setDefaultCat(e.target.value)}>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Apply tags (comma-separated)</label>
          <input value={defaultTags} onChange={(e) => setDefaultTags(e.target.value)} placeholder="nature, birds, india" />
        </div>
        <div className="field">
          <label>Year</label>
          <input type="number" value={defaultYear} onChange={(e) => setDefaultYear(+e.target.value)} />
        </div>
      </div>

      {files.length > 0 && (
        <div style={{ marginTop: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
            <h3 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 24, letterSpacing: '-0.025em', textTransform: 'uppercase' }}>
              <em style={{ fontWeight: 500, color: 'var(--accent)', textTransform: 'none', letterSpacing: '-0.02em' }}>{doneCount}</em> of {files.length} uploaded
            </h3>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.06em' }}>
              {totalSize} total · streaming to R2
            </div>
          </div>
          {files.map(f => (
            <div className={`file-row ${f.status === 'done' ? 'done' : ''}`} key={f.id}>
              <div>
                <div className="name">{f.name}</div>
                <div className="exif">{f.status === 'error' ? `Error: ${f.errorMsg}` : f.size}</div>
              </div>
              <div className="size">{f.size}</div>
              <div className="status" style={{ color: f.status === 'error' ? '#ff4444' : undefined }}>{f.status.toUpperCase()}</div>
              <div className="progress-wrap"><div className="progress" style={{ width: f.progress + '%' }}></div></div>
              <div className="pct">{Math.round(f.progress)}%</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
