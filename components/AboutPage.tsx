'use client'
import { useEffect, useRef } from 'react'
import { STUDIO, PH } from './data'
import PhotoFrame from './PhotoFrame'

declare const gsap: any

export default function AboutPage() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(ref.current.querySelectorAll('.about-bio p, .about-portrait, .inquiry, .clients'),
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out' }
    )
  }, [])

  const portraitPhoto = {
    id: 'about-portrait',
    cat: 'portrait',
    title: 'Studio portrait',
    location: 'Los Angeles',
    year: 2025,
    src: PH('about-portrait', 800, 1000),
    tags: [],
    span: 4,
    ar: '4/5',
  }

  return (
    <div ref={ref} data-screen-label="About" className="page-fade">
      <div className="about-grid">
        <div className="about-bio">
          <p>
            Los Angeles-based director and photographer <em>{STUDIO.name1} {STUDIO.name2}</em> works at the intersection of beauty, lifestyle and narrative — building images around tactile light, restrained color and the people in front of the camera.
          </p>
          <p>
            One of her standout series, <span className="link">Bodies of Water</span>, traces migration and belonging across the Pacific coast through six chapters of stills and 16mm film.
          </p>
          <p>
            In 2025 she was recognized by Las Fotos Project for <em>Inspiring Youth to Dream</em>. She is currently in post-production on her first narrative short, <em>Pari</em>, scheduled for late 2026.
          </p>
        </div>
        <div className="about-portrait">
          <PhotoFrame photo={portraitPhoto} eager />
        </div>
      </div>

      <div className="inquiry-grid">
        <div className="inquiry">
          <h3>General Inquiries</h3>
          <p>
            {STUDIO.name1} {STUDIO.name2}<br />
            <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
          </p>
        </div>
        <div className="inquiry">
          <h3>Commercial Inquiries</h3>
          <p>
            Ashbury &amp; Lane // Ashley Mungo<br />
            <a href="mailto:hello@ashburylane.com">hello@ashburylane.com</a>
          </p>
        </div>
      </div>

      <div className="clients">
        <div className="clients-h">Selected Clients</div>
        <div className="clients-list">
          Sephora, Dior, Rare Beauty, Ulta, Honest Beauty, Libre Skincare, Apple, Verizon, Meta, TikTok, BMW, Sprite, Coca-Cola, Tecate, Modelo, Capital One, Bank of America, Target, FitBit, ESPN, LA Times, Into the Gloss, Complex, Buzzfeed, WSS, Spotify, Nordstrom.
        </div>
      </div>
    </div>
  )
}
