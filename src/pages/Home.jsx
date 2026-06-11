import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { ALL_MATCHES, SPECIAL_BETS } from '../data/worldcup.js'

export default function Home() {
  const { currentUser, bets, results, getLeaderboard } = useApp()
  const [leaderboard, setLeaderboard] = useState([])

  useEffect(() => {
    getLeaderboard().then(setLeaderboard)
  }, [getLeaderboard, results])

  const top3 = leaderboard.slice(0, 3)
  const totalMatchesWithResult = Object.keys(results?.matches || {}).length

  let userStats = null
  let userRank = null
  if (currentUser) {
    const userBets = bets[currentUser.id] || { matches: {}, special: {} }
    const matchBetsCount = Object.keys(userBets.matches || {}).length
    const specialBetsCount = Object.keys(userBets.special || {}).filter(k => userBets.special[k]).length
    const entry = leaderboard.find(e => e.userId === currentUser.id)
    userRank = leaderboard.findIndex(e => e.userId === currentUser.id) + 1
    userStats = {
      points: entry?.points || 0,
      matchBetsCount,
      specialBetsCount,
      exactScores: entry?.exactScores || 0,
    }
  }

  const podiumOrder = [top3[1], top3[0], top3[2]]
  const podiumHeights = ['h-20', 'h-28', 'h-16']
  const podiumColors = ['bg-gray-500/20 border-gray-500/40', 'bg-gold/20 border-gold/40', 'bg-orange-400/20 border-orange-400/40']
  const podiumTextColors = ['text-gray-300', 'text-gold', 'text-orange-300']
  const podiumLabels = ['🥈', '🥇', '🥉']

  return (
    <div className="pitch-bg min-h-screen">

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,200,83,0.15),transparent_60%)] pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-1.5 text-accent text-sm font-semibold mb-6 tracking-wide">
            <span>⚽</span> USA · Canada · Mexique · 2026
          </div>
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white tracking-wide uppercase mb-4">
            Coupe du Monde
            <span className="block text-accent">2026</span>
          </h1>
          <p className="text-gray-400 text-lg mb-8">Pronostiquez tous les matchs. Défiez vos amis.</p>

          <div className="flex flex-wrap justify-center gap-6 text-center mb-10">
            {[
              { val: ALL_MATCHES.length, label: 'matchs' },
              { val: SPECIAL_BETS.length, label: 'paris spéciaux' },
              { val: totalMatchesWithResult, label: 'résultats enregistrés' },
              { val: leaderboard.length, label: 'participants' },
            ].map(({ val, label }) => (
              <div key={label} className="glass rounded-xl px-5 py-3 min-w-[100px]">
                <div className="font-display text-3xl font-bold text-accent">{val}</div>
                <div className="text-xs text-gray-400 mt-0.5 uppercase tracking-wide">{label}</div>
              </div>
            ))}
          </div>

          {!currentUser && (
            <Link
              to="/connexion"
              className="inline-block px-8 py-3.5 bg-accent hover:bg-accent-light text-pitch-950 font-display font-bold text-lg rounded-xl transition-all shadow-glow hover:shadow-glow hover:scale-105"
            >
              Rejoindre le défi →
            </Link>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-12 space-y-6">

        {/* User stats card */}
        {currentUser && userStats && (
          <div className="glass rounded-2xl p-6 shadow-glass">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-display text-xl text-white uppercase tracking-wide">
                  Bonjour, <span className="text-accent">{currentUser.username}</span> !
                </h2>
                {userRank > 0 && (
                  <p className="text-gray-400 text-sm mt-0.5">
                    Vous êtes <span className="text-white font-semibold">#{userRank}</span> au classement
                  </p>
                )}
              </div>
              <div className="w-12 h-12 rounded-full bg-accent/20 border-2 border-accent/50 flex items-center justify-center text-xl font-display font-bold text-accent shadow-glow">
                {currentUser.username[0].toUpperCase()}
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
              {[
                { val: userStats.points,        label: 'Points',          color: 'text-accent',     bg: 'bg-accent/10 border-accent/20' },
                { val: userStats.matchBetsCount, label: 'Paris matchs',    color: 'text-blue-400',   bg: 'bg-blue-400/10 border-blue-400/20' },
                { val: userStats.specialBetsCount,label: 'Paris spéciaux', color: 'text-gold',       bg: 'bg-gold/10 border-gold/20' },
                { val: userStats.exactScores,    label: 'Scores exacts',   color: 'text-purple-400', bg: 'bg-purple-400/10 border-purple-400/20' },
              ].map(({ val, label, color, bg }) => (
                <div key={label} className={`border rounded-xl p-3 text-center ${bg}`}>
                  <div className={`font-display text-3xl font-bold ${color}`}>{val}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <Link to="/matchs" className="flex-1 text-center py-2.5 bg-accent hover:bg-accent-light text-pitch-950 font-bold rounded-xl transition-colors text-sm">
                Voir les matchs
              </Link>
              <Link to="/paris-speciaux" className="flex-1 text-center py-2.5 bg-gold/20 hover:bg-gold/30 text-gold border border-gold/30 font-bold rounded-xl transition-colors text-sm">
                Paris spéciaux
              </Link>
            </div>
          </div>
        )}

        {/* Podium */}
        {top3.length > 0 && (
          <div className="glass rounded-2xl p-6 shadow-glass">
            <h2 className="font-display text-xl text-white uppercase tracking-wide mb-6 flex items-center gap-2">
              <span className="text-gold">🏆</span> Classement
            </h2>
            <div className="flex items-end justify-center gap-3 mb-6">
              {podiumOrder.map((entry, vi) => {
                if (!entry) return <div key={vi} className={`${podiumHeights[vi]} w-24`} />
                return (
                  <div key={entry.userId} className="flex flex-col items-center gap-1">
                    <div className="text-2xl mb-1">{podiumLabels[vi]}</div>
                    <div className={`w-24 ${podiumHeights[vi]} border rounded-t-xl flex flex-col items-center justify-end pb-3 ${podiumColors[vi]}`}>
                      <div className={`font-display text-sm font-bold truncate w-full text-center px-1 ${podiumTextColors[vi]}`}>
                        {entry.username}
                      </div>
                      <div className={`font-display text-lg font-bold ${podiumTextColors[vi]}`}>
                        {entry.points} pts
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="text-center">
              <Link to="/classement" className="text-sm text-accent hover:text-accent-light font-semibold transition-colors">
                Classement complet →
              </Link>
            </div>
          </div>
        )}

        {/* Barème */}
        <div className="glass rounded-2xl p-6 shadow-glass">
          <h2 className="font-display text-xl text-white uppercase tracking-wide mb-4">📋 Barème</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { pts: '+3 pts', label: 'Score exact', desc: 'Ex : 2–1 prédit et 2–1 réel', color: 'text-accent', bg: 'bg-accent/10 border-accent/20' },
              { pts: '+1 pt',  label: 'Bon résultat', desc: 'Victoire / nul / défaite', color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/20' },
              { pts: '+5 pts', label: 'Paris spécial', desc: 'Buteur, gardien, ballon d\'or…', color: 'text-gold', bg: 'bg-gold/10 border-gold/20' },
            ].map(({ pts, label, desc, color, bg }) => (
              <div key={label} className={`border rounded-xl p-4 ${bg}`}>
                <div className={`font-display text-2xl font-bold ${color}`}>{pts}</div>
                <div className="text-white font-semibold text-sm mt-1">{label}</div>
                <div className="text-gray-400 text-xs mt-0.5">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
