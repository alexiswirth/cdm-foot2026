import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { SPECIAL_BETS } from '../data/worldcup.js'

const BET_META = {
  meilleur_buteur:  { icon: '👟', color: 'text-accent',    bg: 'bg-accent/10 border-accent/30',    glow: 'shadow-glow' },
  meilleur_gardien: { icon: '🧤', color: 'text-blue-400',  bg: 'bg-blue-400/10 border-blue-400/30', glow: '' },
  meilleur_passeur: { icon: '🎯', color: 'text-purple-400',bg: 'bg-purple-400/10 border-purple-400/30', glow: '' },
  meilleur_joueur:  { icon: '🏅', color: 'text-gold',      bg: 'bg-gold/10 border-gold/30',         glow: '' },
}

function SpecialBetCard({ bet, userAnswer, correctAnswer, onSave, isLoggedIn }) {
  const [value, setValue] = useState(userAnswer || '')
  const [saved, setSaved] = useState(false)
  const meta = BET_META[bet.id] || { icon: '🏆', color: 'text-white', bg: 'bg-white/5 border-white/10', glow: '' }

  useEffect(() => { setValue(userAnswer || '') }, [userAnswer])

  const isResolved = !!correctAnswer
  const isCorrect = isResolved && userAnswer &&
    userAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase()

  async function handleSave(e) {
    e.preventDefault()
    if (!value.trim()) return
    await onSave(bet.id, value.trim())
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="glass rounded-2xl overflow-hidden shadow-glass">
      {/* Card header */}
      <div className={`flex items-center gap-3 px-5 py-4 border-b border-white/10 ${isResolved ? meta.bg : 'bg-white/5'}`}>
        <span className="text-3xl">{meta.icon}</span>
        <div className="flex-1 min-w-0">
          <h3 className={`font-display font-bold text-base uppercase tracking-wide ${meta.color}`}>
            {bet.label}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {isResolved ? 'Résultat officiel connu' : 'Paris ouverts · +5 pts si correct'}
          </p>
        </div>
        {isResolved && userAnswer && (
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm ${isCorrect ? 'bg-accent/20 text-accent' : 'bg-red-500/20 text-red-400'}`}>
            {isCorrect ? '✓' : '✕'}
          </div>
        )}
      </div>

      <div className="px-5 py-4">
        {/* Correct answer banner */}
        {isResolved && (
          <div className={`flex items-center gap-3 p-3 rounded-xl border mb-4 ${meta.bg}`}>
            <span className="text-lg">{meta.icon}</span>
            <div>
              <div className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-0.5">Réponse officielle</div>
              <div className={`font-display font-bold text-lg ${meta.color}`}>{correctAnswer}</div>
            </div>
            {isResolved && userAnswer && (
              <div className="ml-auto">
                <span className={`font-display font-bold text-xl ${isCorrect ? 'text-accent' : 'text-gray-600'}`}>
                  {isCorrect ? '+5 pts' : '0 pt'}
                </span>
              </div>
            )}
          </div>
        )}

        {!isLoggedIn ? (
          <div className="flex items-center gap-2 text-sm text-gray-500 py-2">
            <span>🔒</span>
            <span>
              <Link to="/connexion" className={`${meta.color} underline font-semibold`}>Connectez-vous</Link>
              {' '}pour participer.
            </span>
          </div>
        ) : isResolved ? (
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-2">Votre réponse</div>
            {userAnswer ? (
              <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold ${isCorrect ? 'bg-accent/10 border-accent/30 text-accent' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
                <span>{isCorrect ? '✅' : '❌'}</span>
                <span>{userAnswer}</span>
              </div>
            ) : (
              <div className="text-sm text-gray-600 italic">Aucun pari placé.</div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-3">
            <div className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">
              {userAnswer ? 'Modifier mon pari' : 'Mon pronostic'}
            </div>
            {userAnswer && !saved && (
              <div className="text-xs text-gray-500 mb-2">
                Pari actuel : <span className="text-gray-300 font-semibold">{userAnswer}</span>
              </div>
            )}
            <div className="flex gap-2">
              <input
                type="text"
                value={value}
                onChange={e => setValue(e.target.value)}
                placeholder="Nom du joueur…"
                className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
              <button
                type="submit"
                disabled={!value.trim()}
                className={`px-4 py-2.5 font-display font-bold uppercase tracking-wide text-xs rounded-xl transition-all disabled:opacity-40 ${meta.color === 'text-accent' ? 'bg-accent hover:bg-accent-light text-pitch-950' : `glass ${meta.color} hover:bg-white/10`}`}
              >
                {saved ? '✅' : 'Valider'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default function SpecialBets() {
  const { currentUser, results, getUserSpecialBet, placeSpecialBet } = useApp()

  return (
    <div className="pitch-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold text-white uppercase tracking-wide">🏆 Paris Spéciaux</h1>
          <p className="text-sm text-gray-400 mt-1">
            Chaque bonne réponse rapporte <span className="text-gold font-semibold">+5 points</span>. Modifiables jusqu'à la clôture.
          </p>
        </div>
        <div className="space-y-4">
          {SPECIAL_BETS.map(bet => (
            <SpecialBetCard
              key={bet.id}
              bet={bet}
              userAnswer={currentUser ? getUserSpecialBet(currentUser.id, bet.id) : null}
              correctAnswer={results?.special?.[bet.id] || null}
              onSave={placeSpecialBet}
              isLoggedIn={!!currentUser}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
