export const MATCH_TYPES = {
  'ALL': "All",
  'LADDER': "Ladder",
  'TOURNAMENT': "Tournament",
  'VALIDATION': "Validation",
  'SCRIMMAGE': "Scrimmage"
} as const;
export type MatchType_t = keyof typeof MATCH_TYPES;

export const MAPS = [
  "pillars",
  "great_divide",
  "cage",
  "empty",
  "empty_large",
  "ssspline",
  "combustible_lemons",
  "arena",
  "ladder",
  "compasss",
  "recurve",
  "ssspiral",
  "diamonds",
  "attrition"
] as const;
export type Map_t = typeof MAPS[number];
