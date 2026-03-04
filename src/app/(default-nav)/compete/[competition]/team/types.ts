import { TeamGlickoHistoryDto } from "@/api/model";

export const MATCH_TYPES = {
  'all': "all",
  'matchmaking': "matchmaking",
  'tournament': "tournament",
  'validation': "validation",
  'scrimmage': "scrimmage"
} as const;
export type MatchType_t = keyof typeof MATCH_TYPES;

export const MAPS = [
  "test_map",
  "test_map_2",
  "test_map_3",
  "test_map_4",
  "hill_test_map",
  "beacon_test_map",
  "beacon_collision_test_map"
] as const;
export type Map_t = typeof MAPS[number];

export type FormattedGlickoHistory = {
  i: number // actual index. 0 = oldest
  numAgo: number; // # matches ago (basically opposite of index) (1 = most recent)
  chg: number; // change in glicko from previous entry
} & TeamGlickoHistoryDto;
