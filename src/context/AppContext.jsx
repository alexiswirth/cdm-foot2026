import React, { createContext, useContext, useState, useCallback } from 'react'
import { ALL_MATCHES } from '../data/worldcup.js'
import { calculatePoints } from '../utils/scoring.js'

const LS = {
  USERS: 'cdm26_users',
  CURRENT_USER: 'cdm26_current_user',
  BETS: 'cdm26_bets',
  RESULTS: 'cdm26_results',
}

function lsGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function lsSet(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => lsGet(LS.USERS, []))
  const [currentUser, setCurrentUser] = useState(() => lsGet(LS.CURRENT_USER, null))
  const [bets, setBets] = useState(() => lsGet(LS.BETS, {}))
  const [results, setResults] = useState(() => lsGet(LS.RESULTS, { matches: {}, special: {} }))

  // Auth
  const login = useCallback((username, password) => {
    const allUsers = lsGet(LS.USERS, [])
    const user = allUsers.find(
      (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password
    )
    if (!user) return { ok: false, error: 'Identifiants incorrects.' }
    const session = { id: user.id, username: user.username }
    lsSet(LS.CURRENT_USER, session)
    setCurrentUser(session)
    return { ok: true }
  }, [])

  const register = useCallback((username, password) => {
    if (!username.trim()) return { ok: false, error: "Le nom d'utilisateur est requis." }
    if (!password) return { ok: false, error: 'Le mot de passe est requis.' }
    const allUsers = lsGet(LS.USERS, [])
    const exists = allUsers.find(
      (u) => u.username.toLowerCase() === username.toLowerCase()
    )
    if (exists) return { ok: false, error: "Ce nom d'utilisateur est déjà pris." }
    const newUser = {
      id: `u_${Date.now()}_${Math.random().toString(36).slice(2)}`,
      username: username.trim(),
      password,
    }
    const updated = [...allUsers, newUser]
    lsSet(LS.USERS, updated)
    setUsers(updated)
    // Auto-login
    const session = { id: newUser.id, username: newUser.username }
    lsSet(LS.CURRENT_USER, session)
    setCurrentUser(session)
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(LS.CURRENT_USER)
    setCurrentUser(null)
  }, [])

  // Bet helpers
  const getUserBet = useCallback(
    (userId, matchId) => {
      const allBets = lsGet(LS.BETS, {})
      return allBets[userId]?.matches?.[matchId] || null
    },
    []
  )

  const getUserSpecialBet = useCallback((userId, betId) => {
    const allBets = lsGet(LS.BETS, {})
    return allBets[userId]?.special?.[betId] || null
  }, [])

  const isMatchLocked = useCallback(
    (matchId) => {
      const r = lsGet(LS.RESULTS, { matches: {}, special: {} })
      return !!r.matches?.[matchId]
    },
    []
  )

  const placeBet = useCallback(
    (matchId, home, away) => {
      if (!currentUser) return
      if (isMatchLocked(matchId)) return
      const allBets = lsGet(LS.BETS, {})
      const userBets = allBets[currentUser.id] || { matches: {}, special: {} }
      userBets.matches = { ...userBets.matches, [matchId]: { home: Number(home), away: Number(away) } }
      const updated = { ...allBets, [currentUser.id]: userBets }
      lsSet(LS.BETS, updated)
      setBets(updated)
    },
    [currentUser, isMatchLocked]
  )

  const placeSpecialBet = useCallback(
    (betId, value) => {
      if (!currentUser) return
      const allBets = lsGet(LS.BETS, {})
      const userBets = allBets[currentUser.id] || { matches: {}, special: {} }
      userBets.special = { ...userBets.special, [betId]: value }
      const updated = { ...allBets, [currentUser.id]: userBets }
      lsSet(LS.BETS, updated)
      setBets(updated)
    },
    [currentUser]
  )

  const setMatchResult = useCallback((matchId, home, away) => {
    const r = lsGet(LS.RESULTS, { matches: {}, special: {} })
    // Block modification once a result is already saved
    if (r.matches?.[matchId]) return { ok: false, error: 'Ce résultat est déjà enregistré.' }
    const updated = {
      ...r,
      matches: { ...r.matches, [matchId]: { home: Number(home), away: Number(away) } },
    }
    lsSet(LS.RESULTS, updated)
    setResults(updated)
    return { ok: true }
  }, [])

  const setSpecialResult = useCallback((betId, value) => {
    const r = lsGet(LS.RESULTS, { matches: {}, special: {} })
    // Block modification once a result is already saved
    if (r.special?.[betId]) return { ok: false, error: 'Ce résultat est déjà enregistré.' }
    const updated = {
      ...r,
      special: { ...r.special, [betId]: value },
    }
    lsSet(LS.RESULTS, updated)
    setResults(updated)
    return { ok: true }
  }, [])

  const clearAllData = useCallback(() => {
    Object.values(LS).forEach((key) => localStorage.removeItem(key))
    setUsers([])
    setCurrentUser(null)
    setBets({})
    setResults({ matches: {}, special: {} })
  }, [])

  const getLeaderboard = useCallback(() => {
    const allUsers = lsGet(LS.USERS, [])
    const allBets = lsGet(LS.BETS, {})
    const allResults = lsGet(LS.RESULTS, { matches: {}, special: {} })

    return allUsers
      .map((user) => {
        const userBets = allBets[user.id] || { matches: {}, special: {} }
        const { points, exactScores, correctOutcomes, specialCorrect } = calculatePoints(
          userBets,
          allResults,
          ALL_MATCHES
        )
        return {
          userId: user.id,
          username: user.username,
          points,
          exactScores,
          correctOutcomes,
          specialCorrect,
        }
      })
      .sort((a, b) => b.points - a.points || b.exactScores - a.exactScores)
  }, [])

  const value = {
    currentUser,
    login,
    register,
    logout,
    users,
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
