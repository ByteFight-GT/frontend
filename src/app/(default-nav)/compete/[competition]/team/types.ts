export const MATCH_TYPES = {
  all: "all",
  matchmaking: "matchmaking",
  tournament: "tournament",
  validation: "validation",
  scrimmage: "scrimmage",
} as const;
export type MatchType_t = keyof typeof MATCH_TYPES;

export const MAPS = [
  "test_map",
  "the_temple",
  "the_complex",
  "matrix",
  "maze",
  "spiral",
  "disjoint",
  "big_spiral",
  "crossing",
  "tornado",
  "countdown",
  "funnel",
  "the_future",
  "boxes",
  "snakes",
] as const;
export type Map_t = (typeof MAPS)[number];

export type FormattedGlickoHistory = {
  i: number; // actual index. 0 = oldest
  numAgo: number; // # matches ago (basically opposite of index) (1 = most recent)
  chg: number; // change in glicko from previous entry
  glicko: number;
  saveDate?: string;
};
