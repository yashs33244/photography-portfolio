'use client'
import { useMemo } from 'react'
import { Photo, gradientFor, _hash } from './data'

export default function PhotoFrame({ photo, text = true, eager = false }: { photo: Photo; text?: boolean; eager?: boolean }) {
  const bg = useMemo(() => gradientFor(photo), [photo.id])
  return (
    <div className={`frame ${text ? '' : 'frame-bare'}`}>
      <div className="frame-art" style={{ background: bg }}>
        <div className="frame-stamp">
          <span>M·H · {photo.year || ''}</span>
          <span>№ {String(_hash(photo.id) % 999).padStart(3, '0')}</span>
        </div>
        <div className="frame-title">{photo.title}</div>
        <div className="frame-meta">
          <span>{photo.cat}</span>
          <span>{photo.location}</span>
        </div>
      </div>
      {photo.src && (
        <img
          src={photo.src}
          alt={photo.title}
          loading={eager ? 'eager' : 'lazy'}
          className="frame-img"
          onLoad={(e) => e.currentTarget.classList.add('loaded')}
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
        />
      )}
    </div>
  )
}
