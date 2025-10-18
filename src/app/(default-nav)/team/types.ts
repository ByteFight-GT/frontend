import { Session } from '@supabase/supabase-js';

export interface TeamInfoProps {
  session?: Session | null
  teamId?: string | null
  isPublic: boolean
}

/**
 * TODO - this is just hardcoded defined for now.
 * maybe make some way to sync this across server/client cuz im
 * thinking of adding more stats to team objects -michael, 17 oct 2025
 */
export interface Team {
  id: number,
  name: string,
  quote: string,
  teamCode: string,
  creationDateTime: string,
  currentSubmissionDTO: SubmissionDTOInfo | null,
  lastModifiedDate: string,
  matchesPlayed: number,
  numberWins: number,
  numberDraws: number,
  numberLosses: number,
  numberOfPlayers: number,
  glicko: number,
  phi: number,
  sigma: number,
};

export interface MatchData {
  id: number;
  teamOneName: string;
  teamTwoName: string;
  teamOneId: number;
  teamTwoId: number;
  submissionOneName: string;
  submissionTwoName: string;
  status: string;
  reason: string;
  createdAt: string;
  processedAt: string;
  timesQueued: number;
  map: string;        
}

export interface SubmissionDTOInfo {
  validity: string;
  name: string;
}

export const MATCH_TYPES = {
  'ALL': "All",
  'LADDER': "Ladder",
  'TOURNAMENT': "Tournament",
  'VALIDATION': "Validation",
  'SCRIMMAGE': "Scrimmage"
} as const;
export type MatchType = keyof typeof MATCH_TYPES;