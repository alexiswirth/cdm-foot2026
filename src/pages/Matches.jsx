import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { GROUPS, GROUP_MATCHES, KNOCKOUT_MATCHES } from '../data/worldcup.js'
import Flag from '../components/Flag.jsx'

const PHASE_ORDER = ['16e de finale', 'Huitièmes de finale', 'Quarts de finale', 'Demi-finales', 'Petite finale', 'Finale']

function MatchRow({ match, result, userBet }) {
  const locked = !!result
  const hasBet = !!userBet
  const isTBD = match.home === 'TBD' || match.away === 'TBD'
  const started = !locked && match.kickoff && new Date() >= new Date(match.kickoff)
  const kickoffTime = match.kickoff
    ? new Date(match.kickoff).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    : null

  const homeLabel = match.home === 'TBD' ? '?' : match.home
  const awayLabel = match.away === 'TBD' ? '?' : match.away

  return (
    <Link
      to={`/match/${match.id}`}
      className="group flex items-center gap-3 px-4 py-3 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors"
    >
      {/* Matchday / phase badge */}
      <span className="text-xs font-display font-bold text-gray-500 w-7 text-center flex-shrink-0">
        {match.matchday ? `J${match.matchday}` : match.label}
      </span>

      {/* Home team */}
      <div className="flex items-center gap-2 flex-1 justify-end min-w-0">
        <span className="text-sm font-semibold text-gray-200 truncate text-right">{homeLabel}</span>
        {!isTBD && <Flag team={match.home} size={20} />}
      </div>

      {/* Score / VS */}
      <div className="flex-shrink-0 w-20 text-center">
        {locked ? (
          <div className="inline-flex items-center gap-1 bg-accent/20 border border-accent/40 rounded-lg px-2.5 py-1">
            <span className="score-badge text-accent text-sm">{result.home}</span>
            <span className="text-gray-500 text-xs">–</span>
            <span className="score-badge text-accent text-sm">{result.away}</span>
          </div>
        ) : started ? (
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-bold bg-red-500/20 border border-red-500/40 text-red-400">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse inline-block" />
            Live
          </div>
        ) : hasBet ? (
          <div className="flex flex-col items-center gap-0.5">
            <div className="inline-flex items-center gap-1 bg-blue-500/10 border border-blue-500/30 rounded-lg px-2 py-0.5">
              <span className="score-badge text-blue-400 text-xs">{userBet.home}–{userBet.away}</span>
            </div>
            {kickoffTime && <span className="text-gray-600 text-[10px]">{kickoffTime}</span>}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-0.5">
            <div className="text-gray-600 text-sm font-display">vs</div>
            {kickoffTime && <span className="text-gray-600 text-[10px]">{kickoffTime}</span>}
          </div>
        )}
      </div>

      {/* Away team */}
      <div className="flex items-center gap-2 flex-1 justify-start min-w-0">
        {!isTBD && <Flag team={match.away} size={20} />}
        <span className="text-sm font-semibold text-gray-200 truncate">{awayLabel}</span>
      </div>

      {/* Status */}
      <div className="flex-shrink-0 w-16 text-right">
        {locked ? (
          <span className="text-xs text-gray-500">🔒</span>
        ) : hasBet ? (
          <span className="text-xs text-blue-400 font-semibold">Parié</span>
        ) : (
          <span className="text-xs text-gray-600 group-hover:text-gray-400 transition-colors">›</span>
        )}
      </div>
    </Link>
  )
}

export default function Matches() {
  const { currentUser, results, bets } = useApp()
  const [activeTab, setActiveTab] = useState('groups')

  const userBetsMap = currentUser ? (bets[currentUser.id]?.matches || {}) : {}
  const matchResults = results?.matches || {}
  const groupKeys = Object.keys(GROUPS)

  const knockoutByPhase = {}
  KNOCKOUT_MATCHES.forEach(m => {
    if (!knockoutByPhase[m.phase]) knockoutByPhase[m.phase] = []
    knockoutByPhase[m.phase].push(m)
  })

  return (
    <div className="pitch-bg min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Page header */}
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold text-white uppercase tracking-wide">⚽ Matchs</h1>
          <p className="text-gray-400 text-sm mt-1">
            {Object.keys(matchResults).length} résultat{Object.keys(matchResults).length > 1 ? 's' : ''} enregistré{Object.keys(matchResults).length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[{ id: 'groups', label: 'Phase de groupes' }, { id: 'knockout', label: 'Phases finales' }].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-5 py-2 rounded-xl text-sm font-display font-bold uppercase tracking-wide transition-all ${
                activeTab === t.id
                  ? 'bg-accent text-pitch-950 shadow-glow'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {activeTab === 'groups' && (
          <div className="space-y-4">
            {groupKeys.map(gk => {
              const groupMatches = GROUP_MATCHES.filter(m => m.group === gk)
              const teams = GROUPS[gk].teams
              return (
                <div key={gk} className="glass rounded-2xl overflow-hidden shadow-glass">
                  {/* Group header */}
                  <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
                    <span className="font-display font-bold text-white uppercase tracking-wider text-sm">
                      {GROUPS[gk].name}
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      {teams.map(t => (
                        <div key={t} className="flex items-center gap-1">
                          <Flag team={t} size={14} />
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Matches */}
                  {groupMatches.map(m => (
                    <MatchRow
                      key={m.id}
                      match={m}
                      result={matchResults[m.id] || null}
                      userBet={userBetsMap[m.id] || null}
                    />
                  ))}
                </div>
              )
            })}
          </div>
        )}

        {activeTab === 'knockout' && (
          <div className="space-y-4">
            {PHASE_ORDER.map(phase => {
              const phaseMatches = knockoutByPhase[phase]
              if (!phaseMatches) return null
              const isFinale = phase === 'Finale'
              return (
                <div key={phase} className="glass rounded-2xl overflow-hidden shadow-glass">
                  <div className={`px-4 py-3 border-b border-white/10 ${isFinale ? 'bg-gold/10' : 'bg-white/5'}`}>
                    <span className={`font-display font-bold uppercase tracking-wider text-sm ${isFinale ? 'text-gold' : 'text-white'}`}>
                      {isFinale ? '🏆 ' : ''}{phase}
                    </span>
                  </div>
                  {phaseMatches.map(m => (
                    <MatchRow
                      key={m.id}
                      match={m}
                      result={matchResults[m.id] || null}
                      userBet={userBetsMap[m.id] || null}
                    />
                  ))}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
