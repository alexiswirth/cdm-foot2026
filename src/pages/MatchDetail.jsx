import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { ALL_MATCHES, GROUPS } from '../data/worldcup.js'
import Flag from '../components/Flag.jsx'

function computePoints(bet, result) {
  if (!bet || !result) return null
  const bH = Number(bet.home), bA = Number(bet.away)
  const rH = Number(result.home), rA = Number(result.away)
  if (bH === rH && bA === rA) return 3
  if (Math.sign(bH - bA) === Math.sign(rH - rA)) return 1
  return 0
}

export default function MatchDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { currentUser, results, getUserBet, placeBet, isMatchLocked } = useApp()

  const match = ALL_MATCHES.find(m => m.id === id)
  const [homeScore, setHomeScore] = useState('')
  const [awayScore, setAwayScore] = useState('')
  const [error, setError] = useState('')

  const result = results?.matches?.[id] || null
  const locked = isMatchLocked(id)
  const userBet = currentUser ? getUserBet(currentUser.id, id) : null
  const earnedPoints = computePoints(userBet, result)

  useEffect(() => {
    if (userBet) { setHomeScore(String(userBet.home)); setAwayScore(String(userBet.away)) }
  }, [userBet?.home, userBet?.away])

  if (!match) return (
    <div className="pitch-bg min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-400 mb-4">Match introuvable.</p>
        <Link to="/matchs" className="text-accent underline">← Retour</Link>
      </div>
    </div>
  )

  const isTBD = match.home === 'TBD' || match.away === 'TBD'
  const homeDisplay = match.home === 'TBD' ? 'À déterminer' : match.home
  const awayDisplay = match.away === 'TBD' ? 'À déterminer' : match.away
  const groupInfo = match.group ? `${GROUPS[match.group]?.name} · Journée ${match.matchday}` : match.phase
  const kickoffDisplay = match.kickoff
    ? new Date(match.kickoff).toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
    : null

  async function handleSubmit(e) {
    e.preventDefault(); setError('')
    const h = parseInt(homeScore, 10), a = parseInt(awayScore, 10)
    if (isNaN(h) || isNaN(a) || h < 0 || a < 0) { setError('Scores invalides (0 ou plus).'); return }
    await placeBet(id, h, a)
    navigate('/matchs')
  }

  const pointsConfig = {
    3: { label: 'Score exact !', color: 'text-accent', bg: 'bg-accent/10 border-accent/30', icon: '🎯' },
    1: { label: 'Bon résultat',  color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/30', icon: '✅' },
    0: { label: 'Mauvais pronostic', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/30', icon: '❌' },
  }
  const pc = earnedPoints !== null ? pointsConfig[earnedPoints] : null

  return (
    <div className="pitch-bg min-h-screen">
      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Back */}
        <button
          onClick={() => navigate('/matchs')}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-300 mb-6 transition-colors"
        >
          ← Retour aux matchs
        </button>

        {/* Match header card */}
        <div className="glass rounded-2xl overflow-hidden shadow-glass mb-5">
          <div className="px-4 py-2 bg-white/5 border-b border-white/10 text-center flex items-center justify-center gap-3">
            <span className="text-xs font-display font-bold text-gray-400 uppercase tracking-widest">{groupInfo}</span>
            {kickoffDisplay && (
              <span className="text-xs text-gray-500">· {kickoffDisplay}</span>
            )}
          </div>

          <div className="px-6 py-8">
            <div className="flex items-center justify-between gap-4">
              {/* Home */}
              <div className="flex-1 flex flex-col items-center gap-3 text-center">
                <Flag team={match.home} size={64} />
                <span className="font-display font-bold text-white text-base uppercase tracking-wide leading-tight">{homeDisplay}</span>
              </div>

              {/* Score center */}
              <div className="flex-shrink-0 text-center px-4">
                {locked && result ? (
                  <div>
                    <div className="font-display text-5xl font-bold text-white tracking-wider">
                      {result.home}<span className="text-gray-500 mx-2">–</span>{result.away}
                    </div>
                    <div className="text-xs text-accent font-semibold uppercase tracking-widest mt-2">Résultat final</div>
                  </div>
                ) : (
                  <div className="font-display text-2xl font-bold text-gray-600 tracking-widest">VS</div>
                )}
              </div>

              {/* Away */}
              <div className="flex-1 flex flex-col items-center gap-3 text-center">
                <Flag team={match.away} size={64} />
                <span className="font-display font-bold text-white text-base uppercase tracking-wide leading-tight">{awayDisplay}</span>
              </div>
            </div>
          </div>

          {/* Points earned */}
          {locked && userBet && pc && (
            <div className={`mx-6 mb-6 flex items-center justify-between px-4 py-3 border rounded-xl ${pc.bg}`}>
              <div className="flex items-center gap-2">
                <span>{pc.icon}</span>
                <span className={`font-semibold text-sm ${pc.color}`}>{pc.label}</span>
              </div>
              <span className={`font-display font-bold text-lg ${pc.color}`}>
                +{earnedPoints} pt{earnedPoints > 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>

        {/* User bet display when locked */}
        {locked && userBet && (
          <div className="glass rounded-2xl p-5 mb-5 shadow-glass">
            <div className="text-xs font-display font-bold text-gray-400 uppercase tracking-widest mb-2">Votre pronostic</div>
            <div className="font-display text-3xl font-bold text-gray-300">
              {userBet.home}<span className="text-gray-600 mx-2">–</span>{userBet.away}
            </div>
          </div>
        )}

        {locked && !userBet && (
          <div className="glass rounded-2xl p-5 mb-5 text-gray-500 text-sm flex items-center gap-2">
            <span>🔒</span> {result ? "Ce match est terminé — vous n'aviez pas placé de pari." : "Ce match a déjà commencé — il n'est plus possible de parier."}
          </div>
        )}

        {/* Bet form */}
        {!locked && (
          <div className="glass rounded-2xl p-6 shadow-glass">
            {!currentUser ? (
              <div className="text-center py-4">
                <p className="text-gray-400 mb-4 text-sm">Connectez-vous pour parier.</p>
                <Link to="/connexion" className="px-5 py-2.5 bg-accent hover:bg-accent-light text-pitch-950 font-bold rounded-xl shadow-glow transition-all text-sm">
                  Se connecter
                </Link>
              </div>
            ) : isTBD ? (
              <div className="text-center py-4 text-gray-500 text-sm">
                🔒 Les équipes ne sont pas encore connues.
              </div>
            ) : (
              <>
                <h3 className="font-display font-bold text-white uppercase tracking-wide text-lg mb-1">
                  {userBet ? '✏️ Modifier mon pari' : '🎯 Placer mon pari'}
                </h3>
                {userBet && (
                  <p className="text-xs text-gray-500 mb-4">
                    Pari actuel : <span className="text-gray-300 font-semibold">{userBet.home}–{userBet.away}</span>
                  </p>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 justify-center mb-2">
                        <Flag team={match.home} size={16} />
                        <label className="text-xs text-gray-400 font-semibold truncate">{match.home}</label>
                      </div>
                      <input
                        type="number" min="0" max="99"
                        value={homeScore} onChange={e => setHomeScore(e.target.value)}
                        required placeholder="0"
                        className="w-full text-center font-display text-3xl font-bold px-3 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-accent transition"
                      />
                    </div>
                    <div className="font-display text-2xl font-bold text-gray-600 mt-6">–</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 justify-center mb-2">
                        <Flag team={match.away} size={16} />
                        <label className="text-xs text-gray-400 font-semibold truncate">{match.away}</label>
                      </div>
                      <input
                        type="number" min="0" max="99"
                        value={awayScore} onChange={e => setAwayScore(e.target.value)}
                        required placeholder="0"
                        className="w-full text-center font-display text-3xl font-bold px-3 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-accent transition"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 px-4 py-2.5 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm mb-3">
                      ⚠ {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-accent hover:bg-accent-light text-pitch-950 font-display font-bold uppercase tracking-wide rounded-xl transition-all shadow-glow text-sm"
                  >
                    {userBet ? 'Mettre à jour' : 'Valider mon pari'}
                  </button>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
