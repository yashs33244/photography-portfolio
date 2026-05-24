'use client'
import { useState, useEffect, useRef } from 'react'
import { STUDIO } from '../data'

declare const gsap: any

interface LoginProps {
  onAuth: () => void
}

export default function Login({ onAuth }: LoginProps) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (!formRef.current) return
    gsap.fromTo(formRef.current.children,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power2.out' }
    )
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErr('')
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pw }),
      })
      if (res.ok) {
        gsap.to(formRef.current, { opacity: 0, y: -10, duration: 0.3, onComplete: onAuth })
      } else {
        setErr('Incorrect password.')
        gsap.fromTo(formRef.current, { x: -6 }, { x: 0, duration: 0.4, ease: 'elastic.out(1,0.3)' })
      }
    } catch {
      setErr('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login" data-screen-label="Admin Login">
      <div className="login-side">
        <div>
          <div className="lbrand"><em>{STUDIO.name1}</em><br />{STUDIO.name2}</div>
          <div className="ltag">STUDIO CMS — v2.6</div>
        </div>
        <div className="lcopy">
          "A photograph is the pause button on the world. The archive is the rest of the song."
        </div>
        <div className="lfoot">Secured · Cloudflare R2 · {new Date().getFullYear()}</div>
      </div>
      <form className="login-form" ref={formRef} onSubmit={submit}>
        <h1>Welcome <em>back.</em></h1>
        <div className="lsub">SIGN IN TO MANAGE YOUR ARCHIVE</div>
        <div className="field">
          <label>Email</label>
          <input type="email" defaultValue={STUDIO.email} readOnly />
        </div>
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            value={pw}
            onChange={e => { setPw(e.target.value); setErr('') }}
            placeholder="••••••••"
            autoFocus
          />
        </div>
        <div className="err">{err}</div>
        <button type="submit" className="btn primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Checking…' : 'Enter Studio'}
        </button>
      </form>
    </div>
  )
}
