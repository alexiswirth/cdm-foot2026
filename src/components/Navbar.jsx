import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

const NAV_LINKS = [
  { to: '/',              label: 'Accueil' },
  { to: '/live',          label: '🔴 Live' },
  { to: '/matchs',        label: 'Matchs' },
  { to: '/groupes',       label: 'Groupes' },
  { to: '/paris-speciaux',label: 'Paris Spéciaux' },
  { to: '/classement',    label: 'Classement' },
]

const ADMIN_LINK = { to: '/admin', label: 'Admin' }

export default function Navbar() {
  const { currentUser, logout } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const isAdmin = currentUser?.username === 'AlexisW'

  function handleLogout() {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  function isActive(to) {
    if (to === '/') return location.pathname === '/'
    return location.pathname.startsWith(to)
  }

  return (
    <nav className="sticky top-0 z-50 bg-pitch-950 border-b border-white/10 shadow-glass">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-pitch-950 font-display font-bold text-sm shadow-glow group-hover:scale-110 transition-transform">
              ⚽
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-white text-lg tracking-wider">CDM 2026</span>
              <span className="text-accent text-[10px] font-semibold tracking-widest uppercase">Pronostics</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {[...NAV_LINKS, ...(isAdmin ? [ADMIN_LINK] : [])].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  isActive(link.to)
                    ? 'bg-accent text-pitch-950'
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* User */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5">
                  <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-xs text-accent font-bold">
                    {currentUser.username[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-gray-200">{currentUser.username}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 text-sm font-semibold text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <Link
                to="/connexion"
                className="px-4 py-2 text-sm font-bold bg-accent hover:bg-accent-light text-pitch-950 rounded-lg transition-colors shadow-glow"
              >
                Connexion
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-300"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="text-xl">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-pitch-900 border-t border-white/10 px-4 py-3 space-y-1">
          {[...NAV_LINKS, ...(isAdmin ? [ADMIN_LINK] : [])].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                isActive(link.to)
                  ? 'bg-accent text-pitch-950'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/10 mt-2">
            {currentUser ? (
              <div className="flex items-center justify-between px-4 py-2">
                <span className="text-sm text-gray-300 font-medium">{currentUser.username}</span>
                <button
                  onClick={handleLogout}
                  className="text-sm text-red-400 hover:text-red-300 font-semibold"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <Link
                to="/connexion"
                className="block text-center px-4 py-2.5 bg-accent text-pitch-950 font-bold text-sm rounded-lg"
                onClick={() => setMenuOpen(false)}
              >
                Connexion
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
