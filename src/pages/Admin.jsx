import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { GROUP_MATCHES, KNOCKOUT_MATCHES, GROUPS, SPECIAL_BETS } from '../data/worldcup.js'
import Flag from '../components/Flag.jsx'

const PHASE_ORDER = ['Huitièmes de finale', 'Quarts de finale', 'Demi-finales', 'Petite finale', 'Finale']

function MatchResultRow({ match, currentResult, onSave }) {
  const [home, setHome] = useState('')
  const [away, setAway] = useState('')
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const locked = !!currentResult

  function handleSave(e) {
    e.preventDefault()
    if (locked) return
    const h = parseInt(home, 10), a = parseInt(away, 10)
    if (isNaN(h) || isNaN(a) || h < 0 || a < 0) { setError('Scores invalides'); return }
    const result = onSave(match.id, h, a)
    if (result?.ok === false) { setError(result.error); return }
    setSaved(true); setError('')
    setTimeout(() => setSaved(false), 2000)
  }

  const homeLabel = match.home === 'TBD' ? '?' : match.home
  const awayLabel = match.away === 'TBD' ? '?' : match.away
  const isTBD = match.home === 'TBD' || match.away === 'TBD'

  if (locked) {
    return (
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-white/5 last:border-b-0 bg-white/3">
        <span className="text-xs font-mono text-gray-600 w-8 flex-shrink-0">{match.id}</span>
        <div className="flex items-center gap-1.5 flex-1 min-w-0 text-sm text-gray-400">
          {!isTBD && <Flag team={match.home} size={16} />}
          <span className="truncate">{homeLabel}</span>
          <span className="text-gray-600 mx-1">vs</span>
          {!isTBD && <Flag team={match.away} size={16} />}
          <span className="truncate">{awayLabel}</span>
        </div>
        <span className="font-display font-bold text-accent text-sm flex-shrink-0">
          {currentResult.home} – {currentResult.away}
        </span>
        <span className="text-xs text-gray-600 flex-shrink-0">🔒</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSave} className="flex flex-wrap items-center gap-2 px-4 py-2.5 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors">
      <span className="text-xs font-mono text-gray-600 w-8 flex-shrink-0">{match.id}</span>
      <div className="flex items-center gap-1.5 flex-1 min-w-[140px] text-sm text-gray-300">
        {!isTBD && <Flag team={match.home} size={16} />}
        <span className="truncate">{homeLabel}</span>
        <span className="text-gray-600 mx-1">vs</span>
        {!isTBD && <Flag team={match.away} size={16} />}
        <span className="truncate">{awayLabel}</span>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <input
          type="number" min="0" max="99" value={home} placeholder="0"
          onChange={e => { setHome(e.target.value); setError('') }}
          className="w-12 text-center px-1 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-1 focus:ring-accent"
        />
        <span className="text-gray-600 text-sm">–</span>
        <input
          type="number" min="0" max="99" value={away} placeholder="0"
          onChange={e => { setAway(e.target.value); setError('') }}
          className="w-12 text-center px-1 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>
      <button type="submit" className="px-3 py-1.5 bg-accent hover:bg-accent-light text-pitch-950 text-xs font-bold rounded-lg transition-colors flex-shrink-0">
        {saved ? '✅' : 'Enregistrer'}
      </button>
      {error && <span className="text-xs text-red-400 flex-shrink-0">{error}</span>}
    </form>
  )
}

function SpecialResultRow({ bet, currentResult, onSave }) {
  const [value, setValue] = useState('')
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const locked = !!currentResult

  function handleSave(e) {
    e.preventDefault()
    if (locked || !value.trim()) return
    const result = onSave(bet.id, value.trim())
    if (result?.ok === false) { setError(result.error); return }
    setSaved(true); setError('')
    setTimeout(() => setSaved(false), 2000)
  }

  if (locked) {
    return (
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 last:border-b-0 bg-white/3">
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-gray-300">{bet.label}</div>
          <div className="text-accent font-bold text-sm mt-0.5">{currentResult}</div>
        </div>
        <span className="text-xs text-gray-600">🔒</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSave} className="flex flex-wrap items-center gap-2 px-4 py-3 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors">
      <div className="flex-1 min-w-[160px]">
        <div className="text-sm font-semibold text-gray-300">{bet.label}</div>
      </div>
      <input
        type="text" value={value}
        onChange={e => { setValue(e.target.value); setError('') }}
        placeholder="Nom du joueur…"
        className="flex-1 min-w-[160px] px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
      />
      <button type="submit" disabled={!value.trim()}
        className="px-3 py-2 bg-gold/80 hover:bg-gold disabled:opacity-40 text-pitch-950 text-xs font-bold rounded-lg transition-colors flex-shrink-0">
        {saved ? '✅' : 'Enregistrer'}
      </button>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </form>
  )
}

export default function Admin() {
  const { currentUser, results, setMatchResult, setSpecialResult, clearAllData } = useApp()
  const [activeSection, setActiveSection] = useState('groups')

  if (!currentUser || currentUser.username !== 'AlexisW') {
    return <Navigate to="/" replace />
  }

  const matchResults = results?.matches || {}
  const specialResults = results?.special || {}
  const lockedCount = Object.keys(matchResults).length

  const knockoutByPhase = {}
  KNOCKOUT_MATCHES.forEach(m => {
    if (!knockoutByPhase[m.phase]) knockoutByPhase[m.phase] = []
    knockoutByPhase[m.phase].push(m)
  })

  const sections = [
    { id: 'groups',   label: 'Groupes' },
    { id: 'knockout', label: 'Phases finales' },
    { id: 'special',  label: 'Prix spéciaux' },
    { id: 'data',     label: 'Données' },
  ]

  return (
    <div className="pitch-bg min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div>
            <h1 className="font-display text-3xl font-bold text-white uppercase tracking-wide">⚙️ Administration</h1>
            <p className="text-sm text-gray-400 mt-1">
              {lockedCount} résultat{lockedCount > 1 ? 's' : ''} verrouillé{lockedCount > 1 ? 's' : ''}
            </p>
          </div>
          <span className="ml-auto text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-full font-semibold uppercase tracking-wide">
            Zone admin
          </span>
        </div>

        {/* Info banner */}
        <div className="glass rounded-xl px-4 py-3 mb-6 border-l-4 border-gold/60 text-sm text-gray-400">
          🔒 Une fois un résultat enregistré, il est <span className="text-white font-semibold">définitivement verrouillé</span> et ne peut plus être modifié.
        </div>

        {/* Section tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {sections.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)}
              className={`px-4 py-2 rounded-xl text-sm font-display font-bold uppercase tracking-wide transition-all ${
                activeSection === s.id
                  ? 'bg-accent text-pitch-950 shadow-glow'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Groups */}
        {activeSection === 'groups' && (
          <div className="space-y-4">
            <h2 className="font-display text-lg text-white uppercase tracking-wide">Résultats – Phase de groupes</h2>
            {Object.entries(GROUPS).map(([gk, gData]) => {
              const groupMatches = GROUP_MATCHES.filter(m => m.group === gk)
              const doneCount = groupMatches.filter(m => matchResults[m.id]).length
              return (
                <div key={gk} className="glass rounded-2xl overflow-hidden shadow-glass">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-white/5 border-b border-white/10">
                    <span className="font-display font-bold text-white uppercase tracking-wide text-sm">{gData.name}</span>
                    <span className="text-xs text-gray-500">{doneCount}/{groupMatches.length} enregistrés</span>
                  </div>
                  {groupMatches.map(m => (
                    <MatchResultRow key={m.id} match={m} currentResult={matchResults[m.id] || null} onSave={setMatchResult} />
                  ))}
                </div>
              )
            })}
          </div>
        )}

        {/* Knockout */}
        {activeSection === 'knockout' && (
          <div className="space-y-4">
            <h2 className="font-display text-lg text-white uppercase tracking-wide">Résultats – Phases finales</h2>
            {PHASE_ORDER.map(phase => {
              const phaseMatches = knockoutByPhase[phase]
              if (!phaseMatches) return null
              const isFinale = phase === 'Finale'
              return (
                <div key={phase} className="glass rounded-2xl overflow-hidden shadow-glass">
                  <div className={`px-4 py-2.5 border-b border-white/10 ${isFinale ? 'bg-gold/10' : 'bg-white/5'}`}>
                    <span className={`font-display font-bold uppercase tracking-wide text-sm ${isFinale ? 'text-gold' : 'text-white'}`}>
                      {phase}
                    </span>
                  </div>
                  {phaseMatches.map(m => (
                    <MatchResultRow key={m.id} match={m} currentResult={matchResults[m.id] || null} onSave={setMatchResult} />
                  ))}
                </div>
              )
            })}
          </div>
        )}

        {/* Special */}
        {activeSection === 'special' && (
          <div>
            <h2 className="font-display text-lg text-white uppercase tracking-wide mb-4">Prix spéciaux</h2>
            <div className="glass rounded-2xl overflow-hidden shadow-glass">
              {SPECIAL_BETS.map(bet => (
                <SpecialResultRow key={bet.id} bet={bet} currentResult={specialResults[bet.id] || null} onSave={setSpecialResult} />
              ))}
            </div>
          </div>
        )}

        {/* Data */}
        {activeSection === 'data' && (
          <div>
            <h2 className="font-display text-lg text-white uppercase tracking-wide mb-4">Gestion des données</h2>
            <div className="glass rounded-2xl p-6 shadow-glass border border-red-500/20">
              <div className="flex items-start gap-4">
                <div className="text-3xl">⚠️</div>
                <div>
                  <h3 className="font-display font-bold text-white uppercase tracking-wide mb-1">Réinitialiser toutes les données</h3>
                  <p className="text-sm text-gray-400 mb-4">
                    Supprime définitivement tous les comptes, paris et résultats. Irréversible.
                  </p>
                  <button
                    onClick={() => {
                      if (window.confirm('Êtes-vous sûr ? Cette action supprime TOUTES les données de façon irréversible.')) {
                        clearAllData()
                      }
                    }}
                    className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white font-display font-bold uppercase tracking-wide rounded-xl transition-colors text-sm"
                  >
                    🗑️ Tout réinitialiser
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
