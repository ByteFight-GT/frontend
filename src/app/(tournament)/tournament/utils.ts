import { TournamentMatch } from "./types";

/**
 * Returns the score of a game, COUNTING DRAWS AS 0.5.
 * Optionally can only calculate up to a certain progress point. If upToProgress is
 * given then we will calculate that number of games from the games array (ie up to
 * and including game #(upToProgress) (note that game# is 1 indexed)).
 */
export function calcScores(match: TournamentMatch, upToProgress?: number): [number, number] {
  let team1Wins = 0;
  let team2Wins = 0;

  const maxIdx = Math.min(match.games.length, upToProgress ?? Infinity);
  for (let i = 0; i < maxIdx; i++) {
    const game = match.games[i];
    if (game?.gameMatchStatus === "team_a_win") {
      team1Wins++;
    } else if (game?.gameMatchStatus === "team_b_win") {
      team2Wins++;
    } else {
      // draw????
      team1Wins += 0.5;
      team2Wins += 0.5;
    }
  }
  return [team1Wins, team2Wins];
}