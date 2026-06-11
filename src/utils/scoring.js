/**
 * Calculate points for a user based on their bets and the entered results.
 *
 * @param {Object} userBets  - { matches: { [matchId]: { home, away } }, special: { [betId]: string } }
 * @param {Object} results   - { matches: { [matchId]: { home, away } }, special: { [betId]: string } }
 * @param {Array}  allMatches - ALL_MATCHES array (used to iterate known match ids)
 * @returns {{ points: number, exactScores: number, correctOutcomes: number, specialCorrect: number }}
 */
export function calculatePoints(userBets, results, allMatches) {
  let points = 0
  let exactScores = 0
  let correctOutcomes = 0
  let specialCorrect = 0

  const matchBets = userBets?.matches || {}
  const specialBets = userBets?.special || {}
  const matchResults = results?.matches || {}
  const specialResults = results?.special || {}

  // Match scoring
  allMatches.forEach((match) => {
    const result = matchResults[match.id]
    const bet = matchBets[match.id]

    if (!result || bet == null) return

    const rHome = Number(result.home)
    const rAway = Number(result.away)
    const bHome = Number(bet.home)
    const bAway = Number(bet.away)

    if (bHome === rHome && bAway === rAway) {
      // Exact score
      points += 3
      exactScores += 1
    } else {
      // Check outcome (win/draw/loss)
      const resultOutcome = Math.sign(rHome - rAway)
      const betOutcome = Math.sign(bHome - bAway)
      if (resultOutcome === betOutcome) {
        points += 1
        correctOutcomes += 1
      }
    }
  })

  // Special bets scoring
  Object.entries(specialResults).forEach(([betId, correctValue]) => {
    if (!correctValue) return
    const userAnswer = specialBets[betId]
    if (
      userAnswer &&
      userAnswer.trim().toLowerCase() === correctValue.trim().toLowerCase()
    ) {
      points += 5
      specialCorrect += 1
    }
  })

  return { points, exactScores, correctOutcomes, specialCorrect }
}
