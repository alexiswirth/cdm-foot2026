import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { GROUPS, GROUP_MATCHES } from '../data/worldcup.js'
import Flag from '../components/Flag.jsx'
import { computeGroupStandings, matchOutcome } from '../utils/groupStandings.js'

const OUTCOME_STYLE = {
  W: 'bg-accent/20 text-accent border-accent/40',
  D: 'bg-gray-500/20 text-gray-400 border-gray-500/40',
  L: 'bg-red-500/20 text-red-400 border-red-500/40',
}

function FormBadge({ outcome }) {
  if (!outcome) return null
  return (
    <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full border text-[10px] font-display font-bold ${OUTCOME_STYLE[outcome]}`}>
      {outcome}
    </span>
  )
}

function QualifiedBadge({ rank }) {
  if (rank === 1) return (
    <span className="text-[10px] font-display font-bold text-gold border border-gold/40 bg-gold/10 rounded px-1 py-0.5 ml-1">1er</span>
  )
  if (rank === 2) return (
    <span className="text-[10px] font-display font-bold text-gray-400 border border-gray-500/40 bg-gray-500/10 rounded px-1 py-0.5 ml-1">2e</span>
  )
  return null
}

function GroupCard({ groupKey, results }) {
  const group = GROUPS[groupKey]
  const groupMatches = GROUP_MATCHES.filter(m => m.group === groupKey)
  const standings = computeGroupStandings(group.teams, groupMatches, results)
  const playedCount = groupMatches.filter(m => results[m.id]).length
  const totalMatches = groupMatches.length
  const isComplete = playedCount === totalMatches

  // Form per team: last 3 played matches
  const formByTeam = {}
  group.teams.forEach(team => {
    const teamMatches = groupMatches
      .filter(m => (m.home === team || m.away === team) && results[m.id])
      .slice(-3)
    formByTeam[team] = teamMatches.map(m => matchOutcome(m, results[m.id], team))
  })

  return (
    <div className="glass rounded-2xl overflow-hidden shadow-glass">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-white uppercase tracking-wider">{group.name}</span>
          {isComplete && (
            <span className="text-[10px] font-display font-bold text-accent border border-accent/40 bg-accent/10 rounded-full px-2 py-0.5 uppercase tracking-wide">
              Terminé
            </span>
          )}
        </div>
        <span className="text-xs text-gray-500">{playedCount}/{totalMatches} matchs</span>
      </div>

      {/* Standings table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[11px] font-display font-bold text-gray-500 uppercase tracking-wide border-b border-white/5">
              <th className="text-left px-4 py-2 w-6">#</th>
              <th className="text-left px-2 py-2">Équipe</th>
              <th className="text-center px-2 py-2 w-8">MJ</th>
              <th className="text-center px-2 py-2 w-8">G</th>
              <th className="text-center px-2 py-2 w-8">N</th>
              <th className="text-center px-2 py-2 w-8">P</th>
              <th className="text-center px-2 py-2 w-10">BP</th>
              <th className="text-center px-2 py-2 w-10">BC</th>
              <th className="text-center px-2 py-2 w-10">DB</th>
              <th className="text-center px-2 py-2 w-12 font-bold text-white">Pts</th>
              <th className="text-center px-3 py-2 hidden sm:table-cell">Forme</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((row, idx) => {
              const qualified = idx < 2
              const borderColor = idx === 0 ? 'border-l-gold' : idx === 1 ? 'border-l-gray-400' : 'border-l-transparent'
              return (
                <tr
                  key={row.team}
                  className={`border-b border-white/5 last:border-b-0 border-l-2 ${borderColor} ${qualified ? 'bg-white/3' : ''} hover:bg-white/5 transition-colors`}
                >
                  <td className="px-4 py-2.5 text-center">
                    {idx < 2
                      ? <QualifiedBadge rank={idx + 1} />
                      : <span className="text-gray-600 font-display font-bold text-sm">{idx + 1}</span>
                    }
                  </td>
                  <td className="px-2 py-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <Flag team={row.team} size={20} />
                      <span className={`font-semibold truncate ${qualified ? 'text-white' : 'text-gray-400'}`}>
                        {row.team}
                      </span>
                    </div>
                  </td>
                  <td className="text-center px-2 py-2.5 text-gray-400 font-mono text-xs">{row.played}</td>
                  <td className="text-center px-2 py-2.5 text-gray-400 font-mono text-xs">{row.won}</td>
                  <td className="text-center px-2 py-2.5 text-gray-400 font-mono text-xs">{row.drawn}</td>
                  <td className="text-center px-2 py-2.5 text-gray-400 font-mono text-xs">{row.lost}</td>
                  <td className="text-center px-2 py-2.5 text-gray-400 font-mono text-xs">{row.gf}</td>
                  <td className="text-center px-2 py-2.5 text-gray-400 font-mono text-xs">{row.ga}</td>
                  <td className={`text-center px-2 py-2.5 font-mono text-xs font-semibold ${row.gd > 0 ? 'text-accent' : row.gd < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                    {row.gd > 0 ? `+${row.gd}` : row.gd}
                  </td>
                  <td className={`text-center px-2 py-2.5 font-display font-bold text-base ${qualified ? 'text-white' : 'text-gray-500'}`}>
                    {row.pts}
                  </td>
                  <td className="px-3 py-2.5 hidden sm:table-cell">
                    <div className="flex items-center justify-center gap-1">
                      {formByTeam[row.team]?.map((o, i) => <FormBadge key={i} outcome={o} />)}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Matches list */}
      <div className="border-t border-white/10">
        <div className="px-4 py-2 bg-white/3 border-b border-white/5">
          <span className="text-xs font-display font-bold text-gray-500 uppercase tracking-wide">Matchs</span>
        </div>
        {[1, 2, 3].map(md => {
          const mdMatches = groupMatches.filter(m => m.matchday === md)
          return (
            <div key={md}>
              <div className="px-4 py-1.5 bg-white/[0.02] border-b border-white/5">
                <span className="text-[10px] font-display font-bold text-gray-600 uppercase tracking-widest">Journée {md}</span>
              </div>
              {mdMatches.map(match => {
                const result = results[match.id]
                return (
                  <Link
                    key={match.id}
                    to={`/match/${match.id}`}
                    className="flex items-center px-4 py-2 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors group"
                  >
                    {/* Home */}
                    <div className="flex items-center gap-1.5 flex-1 justify-end min-w-0">
                      <span className="text-xs text-gray-300 font-medium truncate text-right">{match.home}</span>
                      <Flag team={match.home} size={16} />
                    </div>

                    {/* Score */}
                    <div className="w-20 text-center flex-shrink-0 mx-2">
                      {result ? (
                        <span className="font-display font-bold text-sm text-white">
                          {result.home} – {result.away}
                        </span>
                      ) : (
                        <span className="font-display text-xs text-gray-600 group-hover:text-gray-500 transition-colors">vs</span>
                      )}
                    </div>

                    {/* Away */}
                    <div className="flex items-center gap-1.5 flex-1 justify-start min-w-0">
                      <Flag team={match.away} size={16} />
                      <span className="text-xs text-gray-300 font-medium truncate">{match.away}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Groups() {
  const { results } = useApp()
  const matchResults = results?.matches || {}
  const groupKeys = Object.keys(GROUPS)

  const totalPlayed = GROUP_MATCHES.filter(m => matchResults[m.id]).length
  const totalGroupMatches = GROUP_MATCHES.length
  const completedGroups = groupKeys.filter(gk => {
    const gm = GROUP_MATCHES.filter(m => m.group === gk)
    return gm.every(m => matchResults[m.id])
  }).length

  const [activeGroup, setActiveGroup] = useState(null)
  const displayedGroups = activeGroup ? [activeGroup] : groupKeys

  return (
    <div className="pitch-bg min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold text-white uppercase tracking-wide">🏟️ Classements des groupes</h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
            <span>{totalPlayed}/{totalGroupMatches} matchs joués</span>
            <span className="text-gray-700">·</span>
            <span>{completedGroups}/12 groupes terminés</span>
          </div>
        </div>

        {/* Legend */}
        <div className="glass rounded-xl px-4 py-2.5 mb-5 flex flex-wrap gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-4 rounded-sm bg-gold inline-block" />
            <span>1er — qualifié</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-4 rounded-sm bg-gray-400 inline-block" />
            <span>2e — qualifié</span>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <FormBadge outcome="W" /><span>Victoire</span>
            <FormBadge outcome="D" /><span>Nul</span>
            <FormBadge outcome="L" /><span>Défaite</span>
          </div>
        </div>

        {/* Group filter pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveGroup(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-display font-bold uppercase tracking-wide transition-all ${
              activeGroup === null ? 'bg-accent text-pitch-950 shadow-glow' : 'glass text-gray-400 hover:text-white'
            }`}
          >
            Tous
          </button>
          {groupKeys.map(gk => (
            <button
              key={gk}
              onClick={() => setActiveGroup(activeGroup === gk ? null : gk)}
              className={`px-3 py-1.5 rounded-lg text-xs font-display font-bold uppercase tracking-wide transition-all ${
                activeGroup === gk ? 'bg-accent text-pitch-950 shadow-glow' : 'glass text-gray-400 hover:text-white'
              }`}
            >
              Grp {gk}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className={`grid gap-5 ${displayedGroups.length === 1 ? 'grid-cols-1 max-w-2xl' : 'grid-cols-1 lg:grid-cols-2'}`}>
          {displayedGroups.map(gk => (
            <GroupCard key={gk} groupKey={gk} results={matchResults} />
          ))}
        </div>
      </div>
    </div>
  )
}
