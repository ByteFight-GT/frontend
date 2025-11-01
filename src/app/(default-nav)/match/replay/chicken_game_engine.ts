export class ChickenBoard {
  width: number;
  height: number;
  chickens: number[][]; // [x, y] positions of chickens
  trapdoors: number[][]; // [x, y] positions of trapdoors
  spawn_a: number[];
  spawn_b: number[];
  a_eggs_laid: number[];
  b_eggs_laid: number[];
  a_turds_left: number[];
  b_turds_left: number[];
  a_time_left: number[];
  b_time_left: number[];
  a_moves_left: number[];
  b_moves_left: number[];
  left_behind: string[];
  turn_count: number;
  result: number;
  reason: string;
  start_time: number;
  start_moves: number;

  constructor(data: any) {
    this.width = 8;
    this.height = 8;
    this.chickens = data.pos || [];
    this.trapdoors = data.trapdoors || [];
    this.spawn_a = data.spawn_a || [0, 0];
    this.spawn_b = data.spawn_b || [0, 0];
    this.a_eggs_laid = data.a_eggs_laid || [];
    this.b_eggs_laid = data.b_eggs_laid || [];
    this.a_turds_left = data.a_turds_left || [];
    this.b_turds_left = data.b_turds_left || [];
    this.a_time_left = data.a_time_left || [];
    this.b_time_left = data.b_time_left || [];
    this.a_moves_left = data.a_moves_left || [];
    this.b_moves_left = data.b_moves_left || [];
    this.left_behind = data.left_behind || [];
    this.turn_count = data.turn_count || 0;
    this.result = data.result || 0;
    this.reason = data.reason || "";
    this.start_time = data.start_time || 220;
    this.start_moves = data.start_moves || 20;
  }

  get_enum_map(): number[][] {
    let enum_map: number[][] = new Array(this.height)
      .fill(null)
      .map(() => new Array(this.width).fill(0));

    // Mark trapdoors
    for (let trapdoor of this.trapdoors) {
      if (
        trapdoor[0] >= 0 &&
        trapdoor[0] < this.width &&
        trapdoor[1] >= 0 &&
        trapdoor[1] < this.height
      ) {
        enum_map[trapdoor[1]][trapdoor[0]] = 3; // WALL/TRAPDOOR
      }
    }

    // Mark chickens
    for (let i = 0; i < this.chickens.length; i += 2) {
      if (i < this.chickens.length) {
        const chickenA = this.chickens[i];
        if (
          chickenA[0] >= 0 &&
          chickenA[0] < this.width &&
          chickenA[1] >= 0 &&
          chickenA[1] < this.height
        ) {
          enum_map[chickenA[1]][chickenA[0]] = 1; // PLAYER_A
        }
      }
      if (i + 1 < this.chickens.length) {
        const chickenB = this.chickens[i + 1];
        if (
          chickenB[0] >= 0 &&
          chickenB[0] < this.width &&
          chickenB[1] >= 0 &&
          chickenB[1] < this.height
        ) {
          enum_map[chickenB[1]][chickenB[0]] = 2; // PLAYER_B
        }
      }
    }

    return enum_map;
  }

  get_current_state(turn: number): ChickenGameState {
    const stateIndex = Math.min(turn, this.turn_count);

    return {
      chickens: this.chickens.slice(0, (stateIndex + 1) * 2),
      a_eggs_laid: this.a_eggs_laid[stateIndex] || 0,
      b_eggs_laid: this.b_eggs_laid[stateIndex] || 0,
      a_turds_left: this.a_turds_left[stateIndex] || 0,
      b_turds_left: this.b_turds_left[stateIndex] || 0,
      a_time_left: this.a_time_left[stateIndex] || 0,
      b_time_left: this.b_time_left[stateIndex] || 0,
      a_moves_left: this.a_moves_left[stateIndex] || 0,
      b_moves_left: this.b_moves_left[stateIndex] || 0,
      left_behind: this.left_behind[stateIndex] || "plain",
      turn: stateIndex,
      a_to_play: stateIndex % 2 === 0,
    };
  }
}

export interface ChickenGameState {
  chickens: number[][];
  a_eggs_laid: number;
  b_eggs_laid: number;
  a_turds_left: number;
  b_turds_left: number;
  a_time_left: number;
  b_time_left: number;
  a_moves_left: number;
  b_moves_left: number;
  left_behind: string;
  turn: number;
  a_to_play: boolean;
}

export enum Result {
  PLAYER_A = 0,
  PLAYER_B = 1,
  TIE = 2,
  ERROR = 3,
}
