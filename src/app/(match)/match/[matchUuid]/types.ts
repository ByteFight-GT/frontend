import type { GameMatchDto, LeaderboardDto } from "@/api/model";

/**
 * common fields for all match pages.
 * 
 * SOME GAMES REQUIRE MAP DATA. in those cases, it
 * should be generatable from the pgn, which should be
 * handled by the specific match pages themselves.
 */
export type CommonMatchPageProps<PGNType = Record<string, unknown>> = {
	gamePGN: PGNType; // some json
	matchMetadata: GameMatchDto;
	pgnDownloadUrl: string;
	teamAStats?: LeaderboardDto;
	teamBStats?: LeaderboardDto;
};

/**
 * Generic validation match file format. 
 * im PRETTY sure this is what it looks like
 */
export type ValidationJsonType = {
  type: string,
  game_match_uuid: string,
  submission_a_uuid: string,
  status: string,
  is_valid: boolean,
  error: string,
}
