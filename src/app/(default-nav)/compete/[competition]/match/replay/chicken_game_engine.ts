export class ChickenBoard {
  width: number;
  height: number;
  chickens: number[][]; // History of [x, y] positions: [A0, B0, A1, B1, A2, B2, ...]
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
  trapdoor_triggered: number[];
  turn_count: number;
  result: number;
  reason: string;
  start_time: number;
  start_moves: number;
  eggs_placed_a: (number[] | null)[]; // Turn-indexed list of [x, y] positions where A laid eggs (null if no egg)
  eggs_placed_b: (number[] | null)[]; // Turn-indexed list of [x, y] positions where B laid eggs (null if no egg)
  turds_placed_a: (number[] | null)[]; // Turn-indexed list of [x, y] positions where A laid turds (null if no turd)
  turds_placed_b: (number[] | null)[]; // Turn-indexed list of [x, y] positions where B laid turds (null if no turd)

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
    this.trapdoor_triggered = data.trapdoor_triggered || [];
    this.turn_count = data.turn_count || 0;
    this.result = data.result || 0;
    this.reason = data.reason || "";
    this.start_time = data.start_time || 220;
    this.start_moves = data.start_moves || 20;

    // Track where eggs and turds were placed
    this.eggs_placed_a = [];
    this.eggs_placed_b = [];
    this.turds_placed_a = [];
    this.turds_placed_b = [];
    this._trackEggsAndTurds();
  }

  _trackEggsAndTurds() {
    // Build up positions as we go through turns
    let currentChickenA = this.spawn_a;
    let currentChickenB = this.spawn_b;

    // Process each turn
    for (let turn = 0; turn <= this.turn_count; turn++) {
      const leftBehind = this.left_behind[turn] || "plain";

      // left_behind[turn] describes what was left behind AFTER the move
      // So we record the POSITION BEFORE the move (current position)

      // Initialize all arrays with null for this turn
      this.eggs_placed_a[turn] = null;
      this.eggs_placed_b[turn] = null;
      this.turds_placed_a[turn] = null;
      this.turds_placed_b[turn] = null;

      if (leftBehind === "egg") {
        // Determine which player moved (A moves on even turns, B on odd)
        if (turn % 2 === 0) {
          // Player A's turn - egg laid at A's current position before move
          this.eggs_placed_a[turn] = [...currentChickenA];
        } else {
          // Player B's turn - egg laid at B's current position before move
          this.eggs_placed_b[turn] = [...currentChickenB];
        }
      } else if (leftBehind === "turd") {
        // Same logic for turds
        if (turn % 2 === 0) {
          this.turds_placed_a[turn] = [...currentChickenA];
        } else {
          this.turds_placed_b[turn] = [...currentChickenB];
        }
      }

      // Update chicken positions AFTER recording what was left behind
      if (turn < this.chickens.length) {
        if (turn % 2 === 0) {
          // A's turn
          currentChickenA = this.chickens[turn];
        } else {
          // B's turn
          currentChickenB = this.chickens[turn];
        }
      }
    }
  }

  get_highlighted_trapdoor(turn: number): number[] | null {
    // Check if a trapdoor was triggered at this turn
    if (turn < 0 || turn >= this.trapdoor_triggered.length) {
      return null;
    }

    const triggered = this.trapdoor_triggered[turn];
    if (!triggered || triggered === 0) {
      return null;
    }

    // we need to get the position of the chicken before the move
    // This would be the position two turns ago  = this.spawn_a;
    let previousPos: number[];
    if (turn - 2 >= 0) {
      previousPos = this.chickens[turn - 2];
    } else {
      previousPos = turn % 2 === 0 ? this.spawn_a : this.spawn_b;
    }

    // Find which trapdoor is reachable from the previous position (Manhattan distance <= 1)
    for (let trapdoor of this.trapdoors) {
      // player can only move up, down, left, right, not diagonally
      if (
        (previousPos[0] === trapdoor[0] &&
          previousPos[1] + 1 === trapdoor[1]) ||
        (previousPos[0] === trapdoor[0] &&
          previousPos[1] - 1 === trapdoor[1]) ||
        (previousPos[0] + 1 === trapdoor[0] &&
          previousPos[1] === trapdoor[1]) ||
        (previousPos[0] - 1 === trapdoor[0] && previousPos[1] === trapdoor[1])
      ) {
        return trapdoor;
      }
    }
    return null;
  }

  get_enum_map(turn: number): number[][] {
    turn = turn - 1;
    let enum_map: number[][] = new Array(this.height)
      .fill(null)
      .map(() => new Array(this.width).fill(0));

    // Get the highlighted trapdoor if one exists
    const highlightedTrapdoor = this.get_highlighted_trapdoor(turn);

    // Mark trapdoors
    for (let trapdoor of this.trapdoors) {
      if (
        trapdoor[0] >= 0 &&
        trapdoor[0] < this.width &&
        trapdoor[1] >= 0 &&
        trapdoor[1] < this.height
      ) {
        // Check if this is the highlighted trapdoor
        const isHighlighted =
          highlightedTrapdoor &&
          highlightedTrapdoor[0] === trapdoor[0] &&
          highlightedTrapdoor[1] === trapdoor[1];

        if (isHighlighted) {
          // Use special value for highlighted trapdoor (we'll handle rendering in Game.js)
          enum_map[trapdoor[1]][trapdoor[0]] = 8; // TRAPDOOR_HIGHLIGHTED
        } else {
          enum_map[trapdoor[1]][trapdoor[0]] = 3; // TRAPDOOR
        }
      }
    }

    // Determine current chicken positions based on turn
    let currentChickenA: number[] = this.spawn_a;
    let currentChickenB: number[] = this.spawn_b;
    if (turn >= 0) {
      if (turn % 2 === 0) {
        currentChickenA = this.chickens[turn];
        currentChickenB = turn > 0 ? this.chickens[turn - 1] : this.spawn_b;
      } else {
        currentChickenA = turn > 0 ? this.chickens[turn - 1] : this.spawn_a;
        currentChickenB = this.chickens[turn];
      }
    }
    // Process moves up to current turn
    // There has to be a better way to do this. to make this more efficient. rather than processing all moves, just get the chicken
    // for (let i = 0; i <= turn && i < this.chickens.length; i++) {
    //   if (i % 2 === 0) {
    //     // Even index = A's moves
    //     currentChickenA = this.chickens[i];
    //   } else {
    //     // Odd index = B's moves
    //     currentChickenB = this.chickens[i];
    //   }
    // }

    // Mark turds from A first (background layer)
    for (let t = 0; t <= turn && t < this.turds_placed_a.length; t++) {
      const turd = this.turds_placed_a[t];
      if (
        turd !== null &&
        turd[0] >= 0 &&
        turd[0] < this.width &&
        turd[1] >= 0 &&
        turd[1] < this.height
      ) {
        enum_map[turd[1]][turd[0]] = 4; // TURD_A
      }
    }

    // Mark turds from B
    for (let t = 0; t <= turn && t < this.turds_placed_b.length; t++) {
      const turd = this.turds_placed_b[t];
      if (
        turd !== null &&
        turd[0] >= 0 &&
        turd[0] < this.width &&
        turd[1] >= 0 &&
        turd[1] < this.height
      ) {
        enum_map[turd[1]][turd[0]] = 5; // TURD_B
      }
    }

    // Mark eggs from A
    for (let t = 0; t <= turn && t < this.eggs_placed_a.length; t++) {
      const egg = this.eggs_placed_a[t];
      if (
        egg !== null &&
        egg[0] >= 0 &&
        egg[0] < this.width &&
        egg[1] >= 0 &&
        egg[1] < this.height
      ) {
        enum_map[egg[1]][egg[0]] = 6; // EGG_A
      }
    }

    // Mark eggs from B
    for (let t = 0; t <= turn && t < this.eggs_placed_b.length; t++) {
      const egg = this.eggs_placed_b[t];
      if (
        egg !== null &&
        egg[0] >= 0 &&
        egg[0] < this.width &&
        egg[1] >= 0 &&
        egg[1] < this.height
      ) {
        enum_map[egg[1]][egg[0]] = 7; // EGG_B
      }
    }

    // Mark chickens last (foreground layer) so they appear on top
    if (
      currentChickenA[0] >= 0 &&
      currentChickenA[0] < this.width &&
      currentChickenA[1] >= 0 &&
      currentChickenA[1] < this.height
    ) {
      enum_map[currentChickenA[1]][currentChickenA[0]] = 1; // PLAYER_A
    }

    if (
      currentChickenB[0] >= 0 &&
      currentChickenB[0] < this.width &&
      currentChickenB[1] >= 0 &&
      currentChickenB[1] < this.height
    ) {
      enum_map[currentChickenB[1]][currentChickenB[0]] = 2; // PLAYER_B
    }

    return enum_map;
  }

  get_current_state(turn: number): ChickenGameState {
    // trapdoor activated should also be added here
    if (turn == 0) {
      return {
        chickens: [this.spawn_a, this.spawn_b],
        a_eggs_laid: 0,
        b_eggs_laid: 0,
        a_turds_left: this.b_turds_left[0] || 0,
        b_turds_left: this.b_turds_left[0] || 0,
        a_time_left: this.b_time_left[0] || 0,
        b_time_left: this.start_time || 0,
        a_moves_left: this.start_moves || 0,
        b_moves_left: this.start_moves || 0,
        left_behind: "plain",
        turn: 0,
        a_to_play: true,
        trapdoor_activated: this.trapdoor_triggered && this.trapdoor_triggered[0] ? true : false,
      };
    }
    turn = turn - 1;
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
      trapdoor_activated: this.trapdoor_triggered && this.trapdoor_triggered[stateIndex] ? true : false,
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
  trapdoor_activated: boolean;
}

export enum Result {
  PLAYER_A = 0,
  PLAYER_B = 1,
  TIE = 2,
  ERROR = 3,
}
