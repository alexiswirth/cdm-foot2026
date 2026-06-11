import React, { useState, useEffect, useRef, useCallback } from 'react'
import Flag from '../components/Flag.jsx'

const API_KEY = import.meta.env.VITE_FOOTBALL_API_KEY
const BASE_URL = 'https://v3.football.api-sports.io'
const LIVE_STATUSES = '1H-HT-2H-ET-P-BT-LIVE'
const POLL_INTERVAL_MS = 15 * 60 * 1000 // 15 minutes

function isActiveHour() {
  const h = new Date().getHours()
  // Active between 21:00 and 06:00 (local time)
  return h >= 21 || h < 6
}

function StatusBadge({ status }) {
  const isLive = !['FT', 'AET', 'PEN', 'CANC', 'PST', 'ABD', 'AWD', 'WO'].includes(status.short)
  if (status.short === 'HT') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-yellow-500/20 border border-yellow-500/40 text-yellow-400">
        Mi-temps
      </span>
    )
  }
  if (isLive) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-bold bg-red-500/20 border border-red-500/40 text-red-400">
        <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse inline-block" />
        {status.elapsed ? `${status.elapsed}'` : 'LIVE'}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-white/10 text-gray-400">
      {status.long}
    </span>
  )
}

function LiveMatchCard({ fixture }) {
  const { status } = fixture.fixture
  const { home, away } = fixture.teams
  const { home: homeGoals, away: awayGoals } = fixture.goals

  const goals = (fixture.events || []).filter(e => e.type === 'Goal')
  const homeGoalEvents = goals.filter(e => e.team.id === home.id)
  const awayGoalEvents = goals.filter(e => e.team.id === away.id)

  return (
    <div className="glass rounded-2xl overflow-hidden shadow-glass">
      {/* Match header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
        <span className="text-xs text-gray-500 uppercase tracking-wide">
          Coupe du Monde 2026
          {fixture.fixture.date && (
            <span className="ml-2 text-gray-600">
              · {new Date(fixture.fixture.date).toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
        </span>
        <StatusBadge status={status} />
      </div>

      {/* Score row */}
      <div className="flex items-center justify-between px-6 py-5">
        {/* Home team */}
        <div className="flex flex-col items-center gap-2 flex-1">
          <Flag team={home.name} size={36} />
          <span className="text-sm font-bold text-white text-center leading-tight">{home.name}</span>
        </div>

        {/* Score */}
        <div className="flex items-center gap-3 px-4">
          <span className="font-display text-4xl font-bold text-white">{homeGoals ?? '–'}</span>
          <span className="text-gray-600 text-xl">:</span>
          <span className="font-display text-4xl font-bold text-white">{awayGoals ?? '–'}</span>
        </div>

        {/* Away team */}
        <div className="flex flex-col items-center gap-2 flex-1">
          <Flag team={away.name} size={36} />
          <span className="text-sm font-bold text-white text-center leading-tight">{away.name}</span>
        </div>
      </div>

      {/* Goal scorers */}
      {goals.length > 0 && (
        <div className="flex justify-between px-6 pb-4 gap-4">
          {/* Home scorers */}
          <div className="flex-1 text-left space-y-0.5">
            {homeGoalEvents.map((g, i) => (
              <p key={i} className="text-xs text-gray-400">
                ⚽ {g.player.name} <span className="text-gray-600">{g.time.elapsed}'</span>
              </p>
            ))}
          </div>
          {/* Away scorers */}
          <div className="flex-1 text-right space-y-0.5">
            {awayGoalEvents.map((g, i) => (
              <p key={i} className="text-xs text-gray-400">
                <span className="text-gray-600">{g.time.elapsed}'</span> {g.player.name} ⚽
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Live() {
  const [fixtures, setFixtures] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastFetch, setLastFetch] = useState(null)
  const [callsUsed, setCallsUsed] = useState(0)
  const [active, setActive] = useState(isActiveHour())
  const timerRef = useRef(null)

  const fetchLive = useCallback(async () => {
    if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
      setError('Clé API non configurée.')
      return
    }
    setLoading(true)
    setError(null)
    try {
      // Single request: fixtures with live statuses for World Cup 2026
      const res = await fetch(
        `${BASE_URL}/fixtures?league=1&season=2026&status=${LIVE_STATUSES}`,
        { headers: { 'x-apisports-key': API_KEY } }
      )
      if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`)
      const data = await res.json()

      setCallsUsed(prev => prev + 1)
      setLastFetch(new Date())

      if (!data.response || data.errors?.requests) {
        setError(data.errors?.requests || 'Quota API dépassé.')
        return
      }

      // If matches are live, fetch details (events) in one batched call
      const liveList = data.response
      if (liveList.length === 0) {
        setFixtures([])
        return
      }

      // Fetch details with events (batched, max 20 per call)
      const ids = liveList.slice(0, 20).map(f => f.fixture.id).join('-')
      const detailRes = await fetch(
        `${BASE_URL}/fixtures?ids=${ids}`,
        { headers: { 'x-apisports-key': API_KEY } }
      )
      if (!detailRes.ok) throw new Error(`Erreur HTTP ${detailRes.status}`)
      const detailData = await detailRes.json()
      setCallsUsed(prev => prev + 1)
      setFixtures(detailData.response || [])
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  // Schedule polling only during active hours
  useEffect(() => {
    function schedule() {
      const nowActive = isActiveHour()
      setActive(nowActive)
      if (nowActive) {
        fetchLive()
        timerRef.current = setTimeout(schedule, POLL_INTERVAL_MS)
      } else {
        // Check again in 10 minutes
        timerRef.current = setTimeout(schedule, 10 * 60 * 1000)
      }
    }
    schedule()
    return () => clearTimeout(timerRef.current)
  }, [fetchLive])

  const nextHour = active
    ? `Prochaine mise à jour dans ~15 min`
    : 'Polling inactif (actif entre 21h et 6h)'

  return (
    <div className="pitch-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display text-3xl font-bold text-white uppercase tracking-wide flex items-center gap-2">
              <span className="relative">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block animate-pulse" />
              </span>
              Matchs en direct
            </h1>
            <p className="text-gray-500 text-xs mt-1">{nextHour}</p>
          </div>
          <div className="flex items-center gap-3">
            {lastFetch && (
              <span className="text-xs text-gray-600">
                MAJ : {lastFetch.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
              </span>
            )}
            <button
              onClick={fetchLive}
              disabled={loading}
              className="px-4 py-2 text-sm font-bold rounded-xl glass text-gray-300 hover:text-white transition-colors disabled:opacity-50"
            >
              {loading ? '...' : '↻ Actualiser'}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="glass rounded-xl px-4 py-3 mb-4 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Inactive warning */}
        {!active && !loading && (
          <div className="glass rounded-2xl p-8 text-center shadow-glass mb-4">
            <div className="text-4xl mb-3">🌙</div>
            <p className="text-gray-300 font-semibold">Aucun match attendu en ce moment.</p>
            <p className="text-gray-500 text-sm mt-1">
              Le suivi automatique est actif entre <span className="text-white">21h et 6h</span>.
            </p>
            <button
              onClick={fetchLive}
              className="mt-4 px-5 py-2 text-sm font-bold rounded-xl bg-accent/20 border border-accent/30 text-accent hover:bg-accent/30 transition-colors"
            >
              Vérifier quand même
            </button>
          </div>
        )}

        {/* Live matches */}
        {fixtures.length > 0 && (
          <div className="space-y-4">
            {fixtures.map(f => (
              <LiveMatchCard key={f.fixture.id} fixture={f} />
            ))}
          </div>
        )}

        {/* No live matches */}
        {!loading && active && fixtures.length === 0 && !error && (
          <div className="glass rounded-2xl p-8 text-center shadow-glass">
            <div className="text-4xl mb-3">⏸️</div>
            <p className="text-gray-300 font-semibold">Aucun match en cours.</p>
            <p className="text-gray-500 text-sm mt-1">Vérification automatique toutes les 15 minutes.</p>
          </div>
        )}

        {/* API usage hint */}
        <p className="text-center text-xs text-gray-700 mt-6">
          Appels API cette session : {callsUsed} · quota : 100/jour
        </p>
      </div>
    </div>
  )
}
