export const MATCH_TYPES = {
  all: "all",
  matchmaking: "matchmaking",
  tournament: "tournament",
  validation: "validation",
  scrimmage: "scrimmage",
} as const;
export type MatchType_t = keyof typeof MATCH_TYPES;

export type FormattedGlickoHistory = {
  i: number; // actual index. 0 = oldest
  numAgo: number; // # matches ago (basically opposite of index) (1 = most recent)
  chg: number; // change in glicko from previous entry
  glicko: number;
  saveDate?: string;
};
