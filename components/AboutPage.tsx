'use client'
import { useEffect, useRef } from 'react'
import { STUDIO } from './data'

declare const gsap: any

export default function AboutPage() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.fromTo(
      ref.current.querySelectorAll('.a-fade'),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out' }
    )
  }, [])

  return (
    <div ref={ref} data-screen-label="About" className="about-page">

      {/* Hero quote */}
      <div className="about-hero a-fade">
        <div className="about-hero-rule" />
        <blockquote className="about-quote">
          "Photography is a love affair with life."
        </blockquote>
        <div className="about-quote-attr">Burk Uzzle</div>
      </div>

      {/* Intro + portrait */}
      <div className="about-top a-fade">
        <div className="about-intro">
          <h1 className="about-name a-fade">
            I'm <em>Yash.</em><br />And I'm terrified of<br />letting moments go.
          </h1>
          <p className="about-lead a-fade">
            There's a version of the world that most people walk past. It's in the
            gap between two buildings where the light falls exactly right for forty
            seconds before it's gone. It's in the way a bird holds perfectly still
            on a wire, like it knows something. It's in a stranger's face the moment
            they forget they're in public.
          </p>
          <p className="about-lead a-fade">
            I live in that version. I photograph it because if I don't, it
            disappears and I can't let it.
          </p>
        </div>

        <div className="about-portrait-wrap">
          <img
            src="https://cdn.itsyash.space/profile/yash-profile.jpg"
            alt="Yash Singh"
            className="about-portrait-img"
            onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
          <div className="about-portrait-label">
            <span>Yash Singh</span>
            <span>Photographer</span>
          </div>
        </div>
      </div>

      {/* How I see */}
      <div className="about-section a-fade">
        <div className="about-section-label">How I see</div>
        <div className="about-section-body">
          <p>
            I don't go out looking for photographs. I go out walking, and
            photographs find me. That's the only honest way I know how to describe
            it. The camera is just the thing I carry so I have proof later that it
            happened.
          </p>
          <p>
            I'm drawn to the in-between. Not the peak of a moment, the second
            before it, or the second after. The bird that just landed. The fog
            that's just starting to lift. The person who just looked away. There's
            more life in those edges than in anything perfectly centered and
            obviously beautiful.
          </p>
          <p>
            I shoot people, birds, skies, architecture, nature, foggy nights, and
            whatever I can't name yet. Each teaches me something different. Birds
            taught me that patience is a skill, not a personality trait. Night
            photography taught me the dark is full of things that only come out
            when the world gets quiet. People taught me that the most honest faces
            are the ones that don't know you're watching.
          </p>
        </div>
      </div>

      {/* Pull quote */}
      <div className="about-pull a-fade">
        <div className="about-pull-line" />
        <p className="about-pull-text">
          The world doesn't pause for you.<br />So you learn to move at the speed of light and wait.
        </p>
        <div className="about-pull-line" />
      </div>

      {/* Why I can't stop */}
      <div className="about-section a-fade">
        <div className="about-section-label">Why I can't stop</div>
        <div className="about-section-body">
          <p>
            Ansel Adams said, <em>"You don't take a photograph, you make it."</em> I
            used to think that was about technique. Now I think it means something
            bigger. You make it with your whole way of moving through the world.
            The route you walk. The hour you choose. The thing you decided to notice
            instead of scroll past.
          </p>
          <p>
            I'm not trying to build a portfolio. I'm trying to build a record of
            the world as I actually experienced it. Light, texture, stillness, and
            all. Susan Sontag said photography is not bookkeeping, it is poetry.
            I think about that on every walk. I'm not accounting for things. I'm
            writing something down in a language that doesn't use words.
          </p>
          <p>
            Some of my best frames came from days I almost didn't go out. That fact
            alone keeps me going out.
          </p>
        </div>
      </div>

      {/* Gear */}
      <div className="about-section a-fade">
        <div className="about-section-label">The gear</div>
        <div className="about-section-body">
          <p>
            I shoot with a <strong>Sony ZV-E10 Mark II</strong> and a{' '}
            <strong>Samsung S24 FE</strong>. I'll tell you about the Sony if you
            ask. But honestly, the most important thing I carry is the refusal to
            walk past something that stops me, even briefly, even if I'm not sure
            why.
          </p>
          <p>
            Dorothea Lange put it best: <em>"The camera is an instrument that
            teaches people how to see without a camera."</em> I've been learning to
            see for a while now. The photographs are just the evidence.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="about-stats a-fade">
        <div className="about-stat">
          <div className="about-stat-n">74</div>
          <div className="about-stat-l">Photos in archive</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-n">8</div>
          <div className="about-stat-l">Categories</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-n">2</div>
          <div className="about-stat-l">Cameras</div>
        </div>
        <div className="about-stat">
          <div className="about-stat-n">∞</div>
          <div className="about-stat-l">Walks left to take</div>
        </div>
      </div>

      {/* Contact */}
      <div className="about-contact a-fade">
        <div className="about-contact-left">
          <div className="about-contact-h">Say hello</div>
          <a href={`mailto:${STUDIO.email}`} className="about-email">
            {STUDIO.email}
          </a>
        </div>
        <div className="about-contact-links">
          <a href={STUDIO.instagram} target="_blank" rel="noopener noreferrer">
            <span className="ac-label">Instagram</span>
            <span className="ac-handle">@yash.shot_that</span>
          </a>
          <a href={STUDIO.twitter} target="_blank" rel="noopener noreferrer">
            <span className="ac-label">X</span>
            <span className="ac-handle">@yash_s33244</span>
          </a>
          <a href={STUDIO.linkedin} target="_blank" rel="noopener noreferrer">
            <span className="ac-label">LinkedIn</span>
            <span className="ac-handle">Yash Singh</span>
          </a>
        </div>
      </div>

    </div>
  )
}
