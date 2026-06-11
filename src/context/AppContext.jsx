import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { supabase } from '../lib/supabase.js'
import { ALL_MATCHES } from '../data/worldcup.js'
import { calculatePoints } from '../utils/scoring.js'

const SESSION_KEY = 'cdm26_session'

function sessionGet() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)) } catch { return null }
}
function sessionSet(v) { localStorage.setItem(SESSION_KEY, JSON.stringify(v)) }
function sessionClear() { localStorage.removeItem(SESSION_KEY) }

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => sessionGet())
  // In-memory caches for reactive UI
  const [bets, setBets] = useState({})
  const [results, setResults] = useState({ matches: {}, special: {} })
  const [dataReady, setDataReady] = useState(false)

  // Load all results + current user's bets on mount / user change
  useEffect(() => {
    let cancelled = false
    async function load() {
      setDataReady(false)
      const [matchRes, specialRes] = await Promise.all([
        supabase.from('match_results').select('*'),
        supabase.from('special_results').select('*'),
      ])

      const matchMap = {}
      ;(matchRes.data || []).forEach(r => { matchMap[r.match_id] = { home: r.home, away: r.away } })

      const specialMap = {}
      ;(specialRes.data || []).forEach(r => { specialMap[r.bet_id] = r.value })

      if (!cancelled) setResults({ matches: matchMap, special: specialMap })

      if (currentUser) {
        const [mbRes, sbRes] = await Promise.all([
          supabase.from('match_bets').select('*').eq('user_id', currentUser.id),
          supabase.from('special_bets').select('*').eq('user_id', currentUser.id),
        ])
        const matchBets = {}
        ;(mbRes.data || []).forEach(b => { matchBets[b.match_id] = { home: b.home, away: b.away } })
        const specialBets = {}
        ;(sbRes.data || []).forEach(b => { specialBets[b.bet_id] = b.value })

        if (!cancelled) {
          setBets(prev => ({
            ...prev,
            [currentUser.id]: { matches: matchBets, special: specialBets },
          }))
        }
      }

      if (!cancelled) setDataReady(true)
    }
    load()
    return () => { cancelled = true }
  }, [currentUser?.id])

  // Auth
  const login = useCallback(async (username, password) => {
    const { data, error } = await supabase
      .from('users')
      .select('id, username, password')
      .ilike('username', username)
      .single()
    if (error || !data) return { ok: false, error: 'Identifiants incorrects.' }
    if (data.password !== password) return { ok: false, error: 'Identifiants incorrects.' }
    const session = { id: data.id, username: data.username }
    sessionSet(session)
    setCurrentUser(session)
    return { ok: true }
  }, [])

  const register = useCallback(async (username, password) => {
    if (!username.trim()) return { ok: false, error: "Le nom d'utilisateur est requis." }
    if (!password) return { ok: false, error: 'Le mot de passe est requis.' }

    const { data: exists } = await supabase
      .from('users')
      .select('id')
      .ilike('username', username.trim())
      .maybeSingle()
    if (exists) return { ok: false, error: "Ce nom d'utilisateur est déjà pris." }

    const { data, error } = await supabase
      .from('users')
      .insert({ username: username.trim(), password })
      .select('id, username')
      .single()
    if (error || !data) return { ok: false, error: "Erreur lors de l'inscription." }

    const session = { id: data.id, username: data.username }
    sessionSet(session)
    setCurrentUser(session)
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    sessionClear()
    setCurrentUser(null)
    setBets({})
  }, [])

  // Bet helpers (read from in-memory cache)
  const getUserBet = useCallback((userId, matchId) => {
    return bets[userId]?.matches?.[matchId] || null
  }, [bets])

  const getUserSpecialBet = useCallback((userId, betId) => {
    return bets[userId]?.special?.[betId] || null
  }, [bets])

  const isMatchLocked = useCallback((matchId) => {
    if (results.matches?.[matchId]) return true
    const match = ALL_MATCHES.find(m => m.id === matchId)
    return !!(match?.kickoff && new Date() >= new Date(match.kickoff))
  }, [results])

  const placeBet = useCallback(async (matchId, home, away) => {
    if (!currentUser) return
    if (isMatchLocked(matchId)) return
    await supabase.from('match_bets').upsert(
      { user_id: currentUser.id, match_id: matchId, home: Number(home), away: Number(away), updated_at: new Date().toISOString() },
      { onConflict: 'user_id,match_id' }
    )
    setBets(prev => {
      const userBets = prev[currentUser.id] || { matches: {}, special: {} }
      return {
        ...prev,
        [currentUser.id]: {
          ...userBets,
          matches: { ...userBets.matches, [matchId]: { home: Number(home), away: Number(away) } },
        },
      }
    })
  }, [currentUser, isMatchLocked])

  const placeSpecialBet = useCallback(async (betId, value) => {
    if (!currentUser) return
    await supabase.from('special_bets').upsert(
      { user_id: currentUser.id, bet_id: betId, value, updated_at: new Date().toISOString() },
      { onConflict: 'user_id,bet_id' }
    )
    setBets(prev => {
      const userBets = prev[currentUser.id] || { matches: {}, special: {} }
      return {
        ...prev,
        [currentUser.id]: {
          ...userBets,
          special: { ...userBets.special, [betId]: value },
        },
      }
    })
  }, [currentUser])

  const setMatchResult = useCallback(async (matchId, home, away) => {
    if (results.matches?.[matchId]) return { ok: false, error: 'Ce résultat est déjà enregistré.' }
    const { error } = await supabase
      .from('match_results')
      .insert({ match_id: matchId, home: Number(home), away: Number(away) })
    if (error) return { ok: false, error: error.message }
    setResults(prev => ({
      ...prev,
      matches: { ...prev.matches, [matchId]: { home: Number(home), away: Number(away) } },
    }))
    return { ok: true }
  }, [results])

  const setSpecialResult = useCallback(async (betId, value) => {
    if (results.special?.[betId]) return { ok: false, error: 'Ce résultat est déjà enregistré.' }
    const { error } = await supabase
      .from('special_results')
      .insert({ bet_id: betId, value })
    if (error) return { ok: false, error: error.message }
    setResults(prev => ({
      ...prev,
      special: { ...prev.special, [betId]: value },
    }))
    return { ok: true }
  }, [results])

  const clearAllData = useCallback(async () => {
    if (!window.confirm('Êtes-vous sûr ? Cette action supprime TOUTES les données de façon irréversible.')) return
    await Promise.all([
      supabase.from('special_results').delete().neq('bet_id', ''),
      supabase.from('match_results').delete().neq('match_id', ''),
      supabase.from('special_bets').delete().neq('bet_id', ''),
      supabase.from('match_bets').delete().neq('match_id', ''),
      supabase.from('users').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
    ])
    sessionClear()
    setCurrentUser(null)
    setBets({})
    setResults({ matches: {}, special: {} })
  }, [])

  const getLeaderboard = useCallback(async () => {
    const { data: allUsers } = await supabase.from('users').select('id, username')
    const { data: allMatchBets } = await supabase.from('match_bets').select('*')
    const { data: allSpecialBets } = await supabase.from('special_bets').select('*')
    const { data: matchResultsRaw } = await supabase.from('match_results').select('*')
    const { data: specialResultsRaw } = await supabase.from('special_results').select('*')

    const matchResultsMap = {}
    ;(matchResultsRaw || []).forEach(r => { matchResultsMap[r.match_id] = { home: r.home, away: r.away } })
    const specialResultsMap = {}
    ;(specialResultsRaw || []).forEach(r => { specialResultsMap[r.bet_id] = r.value })
    const allResults = { matches: matchResultsMap, special: specialResultsMap }

    return (allUsers || [])
      .map(user => {
        const matchBets = {}
        ;(allMatchBets || []).filter(b => b.user_id === user.id).forEach(b => {
          matchBets[b.match_id] = { home: b.home, away: b.away }
        })
        const specialBets = {}
        ;(allSpecialBets || []).filter(b => b.user_id === user.id).forEach(b => {
          specialBets[b.bet_id] = b.value
        })
        const userBets = { matches: matchBets, special: specialBets }
        const { points, exactScores, correctOutcomes, specialCorrect } = calculatePoints(
          userBets, allResults, ALL_MATCHES
        )
        return { userId: user.id, username: user.username, points, exactScores, correctOutcomes, specialCorrect }
      })
      .sort((a, b) => b.points - a.points || b.exactScores - a.exactScores)
  }, [])

  const value = {
    currentUser,
    dataReady,
    login,
    register,
    logout,
    bets,
    results,
    getUserBet,
    getUserSpecialBet,
    placeBet,
    placeSpecialBet,
    isMatchLocked,
    setMatchResult,
    setSpecialResult,
    clearAllData,
    getLeaderboard,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
