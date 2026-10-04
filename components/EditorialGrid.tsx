'use client'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Photo } from './data'

// How many photos are mounted right away — roughly one viewport's worth.
const FIRST_BATCH = 6
// How many more get mounted each time the sentinel scrolls into range.
const NEXT_BATCH = 6
// Start fetching the next batch before it reaches the viewport.
const PRELOAD_MARGIN = '900px'
// Don't mount the next batch while this many images are still in flight.
const MAX_IN_FLIGHT = 2

interface EditorialGridProps {
  photos: Photo[]
  onOpen: (p: Photo) => void
}

/** CSS aspect-ratio for the placeholder box, e.g. "3/2" → "3 / 2". */
function arCss(ar?: string): string {
  const [w, h] = (ar || '').split('/').map(Number)
  return w > 0 && h > 0 ? `${w} / ${h}` : '3 / 2'
}

/** Height relative to width, from the `ar` metadata ("3/2" → 0.667). */
function relHeight(ar?: string): number {
  const [w, h] = (ar || '').split('/').map(Number)
  return w > 0 && h > 0 ? h / w : 2 / 3
}

/**
 * Greedy shortest-column packing. Deterministic and prefix-stable: the first
 * N photos always land in the same columns, so appending a batch never moves
 * an item that is already on screen.
 */
function buildColumns(photos: Photo[], colCount: number): Photo[][] {
  const cols: Photo[][] = Array.from({ length: colCount }, () => [])
  const heights = new Array(colCount).fill(0)
  for (const p of photos) {
    let target = 0
    for (let i = 1; i < colCount; i++) if (heights[i] < heights[target]) target = i
    cols[target].push(p)
    heights[target] += relHeight(p.ar)
  }
  return cols
}

/** Column count matching the CSS breakpoints (1 / 2 / 3). */
function useColumnCount(): number {
  // Starts at 1 so SSR and the first client render agree; corrected on mount.
  const [count, setCount] = useState(1)

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1101px)')
    const mid = window.matchMedia('(min-width: 401px)')
    const resolve = () => setCount(wide.matches ? 3 : mid.matches ? 2 : 1)
    resolve()
    wide.addEventListener('change', resolve)
    mid.addEventListener('change', resolve)
    return () => {
      wide.removeEventListener('change', resolve)
      mid.removeEventListener('change', resolve)
    }
  }, [])

  return count
}

export default function EditorialGrid({ photos, onOpen }: EditorialGridProps) {
  const colCount = useColumnCount()
  const [mountCount, setMountCount] = useState(FIRST_BATCH)
  const [loaded, setLoaded] = useState<Set<string>>(new Set())
  const sentinelRef = useRef<HTMLDivElement>(null)

  const onLoad = useCallback((id: string) => {
    setLoaded(prev => (prev.has(id) ? prev : new Set(prev).add(id)))
  }, [])

  // Stable key — only changes when the actual set of photo IDs changes, not
  // when the array reference is recreated (e.g. parent re-renders after
  // closing the lightbox).
  const photoKey = useMemo(() => photos.map(p => p.id).join(','), [photos])

  // Start over only when the photo set genuinely changes (new category).
  useEffect(() => {
    setMountCount(FIRST_BATCH)
    setLoaded(new Set())
  }, [photoKey])

  const order = useMemo(() => new Map(photos.map((p, i) => [p.id, i])), [photos])
  const mounted = useMemo(() => photos.slice(0, mountCount), [photos, mountCount])
  const columns = useMemo(() => buildColumns(mounted, colCount), [mounted, colCount])

  const inFlight = mounted.reduce((n, p) => n + (loaded.has(p.id) ? 0 : 1), 0)
  const remaining = photos.length - mounted.length
  // Hold the next batch back until the current one has mostly arrived, so the
  // browser isn't fetching the whole gallery at once.
  const canExtend = remaining > 0 && inFlight <= MAX_IN_FLIGHT

  useEffect(() => {
    if (!canExtend) return
    const el = sentinelRef.current
    if (!el) return
    const io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) setMountCount(c => c + NEXT_BATCH)
      },
      { rootMargin: PRELOAD_MARGIN }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [canExtend, photoKey])

  // Photos haven't arrived from the API yet — hold the layout with skeletons.
  if (photos.length === 0) {
    return (
      <div className="photo-grid">
        {Array.from({ length: colCount }, (_, c) => (
          <div className="photo-grid-col" key={c}>
            {Array.from({ length: 2 }, (_, i) => (
              <div className="photo-col-item" key={i}>
                <div className="photo-col-skeleton" style={{ aspectRatio: (c + i) % 2 ? '3 / 2' : '3 / 4' }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div>
      <div className="photo-grid">
        {columns.map((col, c) => (
          <div className="photo-grid-col" key={c}>
            {col.map(p => {
              const index = order.get(p.id) ?? 0
              const isLoaded = loaded.has(p.id)
              return (
                <div key={p.id} className="photo-col-item" onClick={() => onOpen(p)}>
                  <div className="photo-col-sizer">
                    {!isLoaded && (
                      <div className="photo-col-skeleton" style={{ aspectRatio: arCss(p.ar) }} />
                    )}
                    <img
                      src={p.src}
                      alt={p.title}
                      // The first batch is what the visitor sees immediately:
                      // fetch it straight away and leave the rest to lazy loading.
                      loading={index < FIRST_BATCH ? 'eager' : 'lazy'}
                      fetchPriority={index < 2 ? 'high' : 'auto'}
                      decoding="async"
                      // A cached image can finish before React attaches onLoad.
                      ref={el => { if (el?.complete) onLoad(p.id) }}
                      onLoad={() => onLoad(p.id)}
                      onError={() => onLoad(p.id)}
                      className={`photo-col-img${isLoaded ? ' loaded' : ''}`}
                    />
                    <div className="photo-col-caption">
                      <span>{p.title}</span>
                      <span className="photo-col-cat">{p.cat.replace(/-/g, ' ')}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>

      <div ref={sentinelRef} className="photo-grid-sentinel">
        {remaining > 0 && (
          <span className="photo-grid-more">
            {inFlight > 0 ? 'Loading…' : `${remaining} more`}
          </span>
        )}
      </div>
    </div>
  )
}
