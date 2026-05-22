'use client'
import { useState, useEffect, useRef } from 'react'
import { Category, PH } from '../data'
import PhotoFrame from '../PhotoFrame'

declare const gsap: any

interface UploadProps {
  categories: Category[]
  onDone: () => void
}

interface UploadFile {
  id: string
  name: string
  size: string
  src: string
  exif: string
  progress: number
  status: string
}

export default function Upload({ categories, onDone }: UploadProps) {
  const [files, setFiles] = useState<UploadFile[]>([])
  const [defaultCat, setDefaultCat] = useState(categories[1]?.id || 'editorial')
  const [defaultTags, setDefaultTags] = useState('')
  const [defaultYear, setDefaultYear] = useState(new Date().getFullYear())
  const [over, setOver] = useState(false)
  const dropRef = useRef<HTMLDivElement>(null)

  const sampleFiles = [
    { name: 'IMG_2241.RAW', size: '38.2 MB', src: PH('1502082553048-f009c37129b9'), exif: 'Leica Q3 · ƒ1.7 · ISO 400' },
    { name: 'IMG_2244.RAW', size: '41.6 MB', src: PH('1506905925346-21bda4d32df4'), exif: 'Leica Q3 · ƒ2.8 · ISO 200' },
    { name: 'IMG_2247.RAW', size: '36.9 MB', src: PH('1469854523086-cc02fe5d8800'), exif: 'Leica Q3 · ƒ4.0 · ISO 100' },
    { name: 'IMG_2250.RAW', size: '40.1 MB', src: PH('1488426862026-3ee34a7d66df'), exif: 'Sony A7IV · 85mm · ƒ1.8' },
    { name: 'IMG_2253.RAW', size: '37.4 MB', src: PH('1483985988355-763728e1935b'), exif: 'Sony A7IV · 50mm · ƒ2.0' },
  ]

  useEffect(() => {
    if (typeof gsap !== 'undefined') {
      gsap.fromTo('.upload-fade', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power2.out' })
    }
  }, [])

  const beginSimulatedUpload = () => {
    const next: UploadFile[] = sampleFiles.map((f, i) => ({ ...f, id: 'u' + Date.now() + '-' + i, progress: 0, status: 'queued' }))
    setFiles(next)
    next.forEach((f, i) => {
      setTimeout(() => {
        const interval = setInterval(() => {
          setFiles(curr => curr.map(x => {
            if (x.id !== f.id) return x
            const inc = 6 + Math.random() * 10
            const p = Math.min(100, x.progress + inc)
            return { ...x, progress: p, status: p < 100 ? 'uploading' : 'done' }
          }))
        }, 220)
        setTimeout(() => clearInterval(interval), 2400 + Math.random() * 800)
      }, i * 350)
    })
  }

  const totalSize = files.length ? files.reduce((sum, f) => sum + parseFloat(f.size), 0).toFixed(1) + ' MB' : '0 MB'
  const doneCount = files.filter(f => f.status === 'done').length

  return (
    <div>
      <div className="admin-head upload-fade">
        <div>
          <h1 className="admin-h1">Bulk <em>upload</em></h1>
          <div className="admin-sub">Drag photos in or click to browse · uploads stream to R2</div>
        </div>
        <div className="admin-actions">
          <button className="btn ghost" onClick={() => setFiles([])}>Clear</button>
          <button className="btn primary" disabled={doneCount === 0} onClick={onDone}>Finish &amp; view library →</button>
        </div>
      </div>

      <div
        ref={dropRef}
        className={`dropzone upload-fade ${over ? 'over' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); beginSimulatedUpload() }}
        onClick={beginSimulatedUpload}
        style={{ cursor: 'pointer' }}
      >
        <div className="icon">↓</div>
        <h3>Drop photos to upload</h3>
        <p>JPG · PNG · TIFF · RAW · WEBP — up to 80 MB each</p>
        <button className="btn primary" onClick={(e) => { e.stopPropagation(); beginSimulatedUpload() }}>Browse files</button>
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
          <input value={defaultTags} onChange={(e) => setDefaultTags(e.target.value)} placeholder="35mm, natural light, editorial" />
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
              {totalSize} total · streaming to R2 / portfolio-prod
            </div>
          </div>
          {files.map(f => (
            <div className={`file-row ${f.status === 'done' ? 'done' : ''}`} key={f.id}>
              <div className="thumb" style={{ position: 'relative' }}>
                <PhotoFrame photo={{ id: f.id, cat: 'archive', title: f.name, year: new Date().getFullYear(), location: 'incoming', src: f.src, tags: [], span: 4, ar: '1/1' }} text={false} />
              </div>
              <div>
                <div className="name">{f.name}</div>
                <div className="exif">{f.exif}</div>
              </div>
              <div className="size">{f.size}</div>
              <div className="status">{f.status.toUpperCase()}</div>
              <div className="progress-wrap"><div className="progress" style={{ width: f.progress + '%' }}></div></div>
              <div className="pct">{Math.round(f.progress)}%</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
