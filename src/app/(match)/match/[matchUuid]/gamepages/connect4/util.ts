import type { GameMatchDtoStatus } from '@/api/model';
import type { GamePGN, GameResult } from '@/gamerenderer/competitions/connect4';

/**
 * What the connect4 engine actually writes to its `game_log` file: three
 * parallel arrays and nothing else. The result of the match is NOT in here -
 * it comes from the match metadata (see `resultFromStatus`).
 */
export type Connect4PGN = GamePGN;

/** the match result lives on the match metadata, not in the game log */
export function resultFromStatus(status?: GameMatchDtoStatus): GameResult {
  switch (status) {
    case 'team_a_win': return 'TEAM_A_WIN';
    case 'team_b_win': return 'TEAM_B_WIN';
    case 'draw': return 'DRAW';
    default: return 'INCOMPLETE';
  }
}

/** highest valid frame index. The renderer prepends an empty board as frame 0,
 * so the final position is at index board.length, not board.length - 1. */
export function maxFrameIdx(pgn: GamePGN | null): number {
  return pgn?.board?.length ?? 0;
}

/** number of discs dropped over the whole game */
export function moveCount(pgn: GamePGN | null): number {
  return pgn?.board?.length ?? 0;
}

/**
 * Each bot's starting clock, used to scale the time bars.
 *
 * The log never states the budget, so take the largest remaining value ever
 * recorded: a clock only ticks on its owner's turn, so whichever side hasn't
 * moved yet still holds the full budget. Reading index 0 alone would break if
 * the side that moves first is also the one whose entry we happen to read.
 */
export function timeBudget(pgn: GamePGN | null): number {
  const seen = [...(pgn?.a_time_left ?? []), ...(pgn?.b_time_left ?? [])];
  const max = seen.length > 0 ? Math.max(...seen) : 0;
  return max > 0 ? max : 60;
}
