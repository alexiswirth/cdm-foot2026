/**
 * Calculates the standings table for a single group.
 *
 * FIFA tiebreaker rules (simplified):
 * 1. Points
 * 2. Goal difference
 * 3. Goals scored
 * 4. Alphabetical (fallback)
 */
export function computeGroupStandings(teams, matches, results) {
  const table = {}
  teams.forEach(team => {
    table[team] = { team, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, pts: 0 }
  })

  matches.forEach(match => {
    const result = results[match.id]
    if (!result) return

    const h = match.home
    const a = match.away
    const rh = Number(result.home)
    const ra = Number(result.away)

    if (!table[h] || !table[a]) return

    table[h].played++
    table[a].played++
    table[h].gf += rh
    table[h].ga += ra
    table[a].gf += ra
    table[a].ga += rh

    if (rh > ra) {
      table[h].won++; table[h].pts += 3
      table[a].lost++
    } else if (rh < ra) {
      table[a].won++; table[a].pts += 3
      table[h].lost++
    } else {
      table[h].drawn++; table[h].pts += 1
      table[a].drawn++; table[a].pts += 1
    }
  })

  return Object.values(table)
    .map(row => ({ ...row, gd: row.gf - row.ga }))
    .sort((a, b) =>
      b.pts - a.pts ||
      b.gd  - a.gd  ||
      b.gf  - a.gf  ||
      a.team.localeCompare(b.team)
    )
}

/**
 * Returns a match result label for a given team in a match:
 * 'W' | 'D' | 'L' | null
 */
export function matchOutcome(match, result, team) {
  if (!result) return null
  const rh = Number(result.home)
  const ra = Number(result.away)
  const isHome = match.home === team
  const won  = isHome ? rh > ra : ra > rh
  const lost = isHome ? rh < ra : ra < rh
  if (won)  return 'W'
  if (lost) return 'L'
  return 'D'
}
