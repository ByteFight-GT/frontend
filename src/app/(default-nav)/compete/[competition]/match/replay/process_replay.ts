import { ChickenBoard, ChickenGameState } from "./chicken_game_engine";

export class Match {
  match_states: MatchState[];
  win_reason: string;
  result: number;

  constructor(match_states: MatchState[], win_reason: string, result: number) {
    this.match_states = match_states;
    this.win_reason = win_reason;
    this.result = result;
  }
}

export class MatchState {
  map_state: number[][];
  game_state: ChickenGameState;

  constructor(b: ChickenBoard, turn: number) {
    this.map_state = b.get_enum_map(turn);
    this.game_state = b.get_current_state(turn);
  }
}

export async function processData(history: ChickenGameData): Promise<Match> {
  let match_states: MatchState[] = new Array(history.turn_count + 1).fill(null);

  let b: ChickenBoard = new ChickenBoard(history);

  for (let i: number = 0; i <= history.turn_count; i++) {
    match_states[i] = new MatchState(b, i);
  }

  let match: Match = new Match(match_states, history.reason, history.result);

  return match;
}

interface ChickenGameData {
  pos: number[][];
  a_eggs_laid: number[];
  b_eggs_laid: number[];
  a_turds_left: number[];
  b_turds_left: number[];
  a_time_left: number[];
  b_time_left: number[];
  a_moves_left: number[];
  b_moves_left: number[];
  left_behind: string[];
  trapdoor_triggered?: number[];
  errlog_a: string;
  errlog_b: string;
  start_time: number;
  start_moves: number;
  turn_count: number;
  result: number;
  reason: string;
  spawn_a: number[];
  spawn_b: number[];
  trapdoors: number[][];
}
