import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { ALL_MATCHES } from '../data/worldcup.js'

const MEDAL_COLORS = [
  { ring: 'ring-gold/50',    bg: 'bg-gold/10',     text: 'text-gold',     bar: 'bg-gold' },
  { ring: 'ring-gray-400/50',bg: 'bg-gray-400/10', text: 'text-gray-300', bar: 'bg-gray-400' },
  { ring: 'ring-orange-400/50',bg:'bg-orange-400/10',text:'text-orange-300',bar:'bg-orange-400' },
]
const MEDALS = ['🥇', '🥈', '🥉']

export default function Leaderboard() {
  const { getLeaderboard, currentUser, results } = useApp()
  const [leaderboard, setLeaderboard] = useState([])

  useEffect(() => {
    getLeaderboard().then(setLeaderboard)
  }, [getLeaderboard, results])

  const totalMatchesWithResults = Object.keys(results?.matches || {}).length
  const maxPts = leaderboard[0]?.points || 1

  return (
    <div className="pitch-bg min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8">

        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold text-white uppercase tracking-wide">🏆 Classement</h1>
          <p className="text-sm text-gray-400 mt-1">
            {totalMatchesWithResults} match{totalMatchesWithResults > 1 ? 's' : ''} joué{totalMatchesWithResults > 1 ? 's' : ''} sur {ALL_MATCHES.length}
          </p>
        </div>

        {leaderboard.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center shadow-glass">
            <div className="text-5xl mb-4">👤</div>
            <p className="text-gray-400">Aucun joueur inscrit pour l'instant.</p>
          </div>
        ) : (
          <>
            {/* Podium top 3 */}
            {leaderboard.length >= 2 && (
              <div className="glass rounded-2xl p-6 shadow-glass mb-6">
                <div className="flex items-end justify-center gap-4">
                  {[leaderboard[1], leaderboard[0], leaderboard[2]].map((entry, vi) => {
                    if (!entry) return <div key={vi} className="w-24" />
                    const realIdx = leaderboard.indexOf(entry)
                    const mc = MEDAL_COLORS[realIdx] || MEDAL_COLORS[2]
                    const heights = ['h-24', 'h-32', 'h-20']
                    return (
                      <div key={entry.userId} className="flex flex-col items-center gap-2">
                        <span className="text-2xl">{MEDALS[realIdx]}</span>
                        <div className={`w-28 ${heights[vi]} border rounded-t-xl flex flex-col items-center justify-end pb-3 px-2 ${mc.bg} ring-1 ${mc.ring}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm mb-1 ${mc.bg} border ${mc.ring} ${mc.text}`}>
                            {entry.username[0].toUpperCase()}
                          </div>
                          <div className={`font-semibold text-xs text-center truncate w-full ${mc.text}`}>
                            {entry.username}
                          </div>
                          <div className={`font-display text-xl font-bold ${mc.text}`}>
                            {entry.points}
                          </div>
                          <div className="text-gray-500 text-xs">pts</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Full table */}
            <div className="glass rounded-2xl overflow-hidden shadow-glass">
              {/* Header */}
              <div className="grid grid-cols-[2.5rem_1fr_5rem_5rem_5rem_5rem] gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
                {['#', 'Joueur', 'Points', 'Exacts', 'Résultats', 'Spéciaux'].map((h, i) => (
                  <div key={h} className={`text-xs font-display font-bold text-gray-400 uppercase tracking-wide ${i > 1 ? 'text-center hidden sm:block' : i === 2 ? 'text-center' : ''}`}>
                    {h}
                  </div>
                ))}
              </div>

              {leaderboard.map((entry, idx) => {
                const isMe = currentUser?.id === entry.userId
                const mc = idx < 3 ? MEDAL_COLORS[idx] : null
                const pct = maxPts > 0 ? (entry.points / maxPts) * 100 : 0
                return (
                  <div
                    key={entry.userId}
                    className={`grid grid-cols-[2.5rem_1fr_5rem_5rem_5rem_5rem] gap-2 px-4 py-3 border-b border-white/5 last:border-b-0 items-center ${mc ? `${mc.bg}` : 'hover:bg-white/3'} ${isMe ? 'ring-1 ring-inset ring-accent/30' : ''} transition-colors`}
                  >
                    <div className="text-center">
                      {idx < 3
                        ? <span className="text-base">{MEDALS[idx]}</span>
                        : <span className="font-display font-bold text-gray-500 text-sm">{idx + 1}</span>
                      }
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${mc ? `${mc.bg} ${mc.text} ring-1 ${mc.ring}` : 'bg-white/10 text-gray-400'}`}>
                          {entry.username[0].toUpperCase()}
                        </div>
                        <span className={`font-semibold text-sm truncate ${mc ? mc.text : 'text-gray-200'}`}>
                          {entry.username}
                        </span>
                        {isMe && (
                          <span className="text-xs bg-accent/20 text-accent border border-accent/30 px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0">
                            Vous
                          </span>
                        )}
                      </div>
                      {/* Points bar */}
                      <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${mc ? mc.bar : 'bg-gray-600'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <div className={`text-center font-display font-bold text-lg ${mc ? mc.text : 'text-white'}`}>
                      {entry.points}
                    </div>
                    <div className="text-center text-gray-400 text-sm hidden sm:block">{entry.exactScores}</div>
                    <div className="text-center text-gray-400 text-sm hidden sm:block">{entry.correctOutcomes}</div>
                    <div className="text-center text-gray-400 text-sm hidden sm:block">{entry.specialCorrect}</div>
                  </div>
                )
              })}
            </div>

            {/* Legend */}
            <div className="glass rounded-2xl p-5 mt-4 shadow-glass">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  { label: 'Points', desc: 'Total accumulé', color: 'text-accent' },
                  { label: 'Exacts', desc: '+3 pts par score exact', color: 'text-gray-300' },
                  { label: 'Résultats', desc: '+1 pt bon résultat', color: 'text-gray-300' },
                  { label: 'Spéciaux', desc: '+5 pts paris spéciaux', color: 'text-gold' },
                ].map(({ label, desc, color }) => (
                  <div key={label}>
                    <span className={`font-display font-bold ${color}`}>{label}</span>
                    <p className="text-gray-500 mt-0.5">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
