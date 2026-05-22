'use client'
import { useState, useEffect } from 'react'
import PublicSite from './PublicSite'
import Login from './admin/Login'
import AdminApp from './admin/AdminApp'

export default function AppRoot() {
  const [mode, setMode] = useState<'public' | 'login' | 'admin'>('public')

  useEffect(() => {
    if (window.location.hash === '#admin') setMode('login')
    const onHash = () => {
      if (window.location.hash === '#admin') setMode('login')
      if (window.location.hash === '' || window.location.hash === '#') setMode('public')
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (mode === 'public') return <PublicSite goAdmin={() => { setMode('login'); window.location.hash = 'admin' }} />
  if (mode === 'login') return <Login onAuth={() => setMode('admin')} />
  return <AdminApp onLogout={() => setMode('login')} onExit={() => { setMode('public'); window.location.hash = '' }} />
}
