import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

export default function Login() {
  const { login, register } = useApp()
  const navigate = useNavigate()
  const [tab, setTab] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function resetForm() { setUsername(''); setPassword(''); setError('') }
  function switchTab(t) { setTab(t); resetForm() }

  async function handleLogin(e) {
    e.preventDefault(); setError(''); setLoading(true)
    const result = await login(username, password)
    setLoading(false)
    if (result.ok) navigate('/'); else setError(result.error)
  }

  async function handleRegister(e) {
    e.preventDefault(); setError('')
    if (password.length < 3) { setError('Mot de passe trop court (3 caractères minimum).'); return }
    setLoading(true)
    const result = await register(username, password)
    setLoading(false)
    if (result.ok) navigate('/'); else setError(result.error)
  }

  return (
    <div className="pitch-bg min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 border-2 border-accent/50 text-3xl mb-4 shadow-glow">
            ⚽
          </div>
          <h1 className="font-display text-3xl font-bold text-white uppercase tracking-wide">CDM 2026</h1>
          <p className="text-gray-400 text-sm mt-1">Pronostics entre amis</p>
        </div>

        <div className="glass rounded-2xl shadow-glass overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-white/10">
            {[{ id: 'login', label: 'Connexion' }, { id: 'register', label: 'Inscription' }].map(t => (
              <button
                key={t.id}
                onClick={() => switchTab(t.id)}
                className={`flex-1 py-3.5 text-sm font-semibold font-display uppercase tracking-wide transition-colors ${
                  tab === t.id
                    ? 'text-accent border-b-2 border-accent bg-accent/5'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="p-6">
            <form onSubmit={tab === 'login' ? handleLogin : handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                  Pseudo
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                  autoFocus
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
                  placeholder="Votre pseudo"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                  Mot de passe
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
                  placeholder={tab === 'register' ? 'Minimum 3 caractères' : '••••••••'}
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 px-4 py-2.5 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                  <span>⚠</span> {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-accent hover:bg-accent-light disabled:opacity-60 text-pitch-950 font-display font-bold uppercase tracking-wide rounded-xl transition-all shadow-glow hover:shadow-glow text-sm"
              >
                {loading ? '…' : tab === 'login' ? 'Se connecter' : "S'inscrire"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
