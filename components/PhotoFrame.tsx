'use client'
import { Photo } from './data'

export default function PhotoFrame({ photo, text = true, eager = false }: { photo: Photo; text?: boolean; eager?: boolean }) {
  return (
    <div className="frame">
      {photo.src ? (
        <img
          src={photo.src}
          alt={photo.title}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="frame-img frame-img-cover"
          onLoad={e => e.currentTarget.classList.add('loaded')}
          onError={e => { (e.currentTarget as HTMLImageElement).style.opacity = '0' }}
        />
      ) : (
        <div className="frame-placeholder" />
      )}
    </div>
  )
}
