import { TournamentMatch } from "./types";

export function getDisplayedWins(match: TournamentMatch, progress: number): [number, number] {
  let displayedTeam1Wins = 0;
  let displayedTeam2Wins = 0;

  for (let i = 0; i < progress; i++) {
    const game = match.games[i];
    if (game?.gameMatchStatus === "team_a_win") {
      displayedTeam1Wins++;
    } else if (game?.gameMatchStatus === "team_b_win") {
      displayedTeam2Wins++;
    } else {
      // draw????
      displayedTeam1Wins += 0.5;
      displayedTeam2Wins += 0.5;
    }
  }
  return [displayedTeam1Wins, displayedTeam2Wins];
}