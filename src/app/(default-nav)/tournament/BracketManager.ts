import { BracketStructure, BracketYPositions, MatchState, TournamentMatch } from "./types";

export const MATCH_CARD_HEIGHT = 80; // px height of match card, we might have to get this dynamically
export const MIN_VERTICAL_GAP = 20; // min px vertical spacing between MatchCards in the same round

export const MATCH_CARD_WIDTH = 200; // px width of match cards, excluding vertical padding between rounds
export const ROUND_GAP = 50; // px horizontal gap between rounds

/**
 * Returns the (topleft) y-positions of the first round of matches, given the number of matches in that round.
 * The gap between rounds in round 0 will be exactly MIN_VERTICAL_GAP. For full byes (no teams in a round),
 * the card will simply be skipped and not render, but the space it WOULD take up will still be there.
 */
export function getRound0YPositions(numMatches: number): number[] {
  const startY = 0;
  const yPositions: number[] = [];
  for (let i = 0; i < numMatches; i++) {
    yPositions.push(startY + i * (MATCH_CARD_HEIGHT + MIN_VERTICAL_GAP));
  }
  return yPositions;
}

/**
 * Returns the (topleft) y-positions of the next round of matches,
 * assuming we place one between each pair of matches in the previous round.
 * 
 * For now plz make sure `prevYPositions` has even # of elements, and we do
 * consistent spacing between all matches in a round. Also we will just consider
 * idx 0/1 a pair, 2/3, etc.
 * 
 * Returns an array of y-positions. Will be half the length of `prevYPositions`
 */
export function getRoundYPositions(prevYPositions: number[]): number[] {
  if (prevYPositions.length % 2 !== 0) {
    throw new Error(`prevYPositions should have even number of elements (got ${prevYPositions.length}), since we assume matches are in pairs`);
  }

  const newYPositions: number[] = [];

  for (let i = 0; i < prevYPositions.length; i += 2) {
    const y1 = prevYPositions[i];
    const y2 = prevYPositions[i + 1];
    const midY = (y1 + y2) / 2;
    newYPositions.push(midY);
  }
  return newYPositions;
}

/**
 * get (topleft) x-position of where the MatchCards will be placed in a given round, 
 * given 0-indexed round number (remember round 0 is the first one with all the teams)
 */
export function getRoundCardXPositions(roundNumber: number): number {
  return roundNumber * (MATCH_CARD_WIDTH + 2*ROUND_GAP);
}

/**
 * returns the index of a child in its round given its first parent's index
 * (parent 2 index is assumed to be parent1Index+1)
 * 
 * Child indices are chosen so that the child would be spatially placed between
 * the parents, e.g. 0,1 -> 0, 2,3 -> 1, 10,11 -> 5
 *
 * ## do not provide odd number. THANK YOU FOR YOUR ATTENTION TO THIS MATTER. - President Donald J Trup
 */
export function getChildMatchIndex(parent1Index: number): number {
  if (parent1Index % 2 !== 0) {
    throw new Error(`parent1Index should be even (got ${parent1Index}), since we assume parent pairs are adjacent`);
  }

  return Math.floor(parent1Index / 2);
}

/**
 * Returns the three endpoint coordinates needed to draw a ConnectorLine for a 3-match "family",
 * consisting of two parent matches pointing to a child match in the next round.
 * 
 * `parent1Index` is the index of first parent match in its round, parent2 is assumed to be the
 * one right after that (index+1). Similarly the child round is assumed to be parentRound+1
 */
export function getConnectorEndpoints(
  bracketYPositions: BracketYPositions,
  parentRound: number, 
  parent1Index: number,
) {
  return {
    startX: getRoundCardXPositions(parentRound),
    startY1: bracketYPositions[parentRound][parent1Index],
    startY2: bracketYPositions[parentRound][parent1Index + 1],
    endX: getRoundCardXPositions(parentRound + 1),
    endY: bracketYPositions[parentRound + 1][getChildMatchIndex(parent1Index)],
  }
}

/**
 * This is only made into a class so i dont have to fkin pass like 
 * 3498372 common vars between different helper functions lmao
 */
export class BracketManager {

  unsortedMatches: TournamentMatch[];
  matchIdToMatch: Record<number, TournamentMatch> = {};
  matchIdToParents: Record<number, Array<{
    parentType: 'fromsame' | 'fromupper';
    match: TournamentMatch
  }>> = {};

  /** number of rounds between (inclusive) the first round (0) and the upper final */
  nUpperBracketRounds: number = 0;

  /** number of rounds between (inclusive) the first round (0) and the lower final */
  nLowerBracketRounds: number = 0;

  constructor(unsortedMatches: TournamentMatch[]) {
    this.unsortedMatches = unsortedMatches;

    let nRound0Matches = 0;

    this.unsortedMatches.forEach(match => {
      this.matchIdToMatch[match.matchId] = match;

      // all matches in round 0 of the winners bracket are upper leaf nodes
      if (match.bracketType === "WINNERS" && match.roundNumber === 0) {
        nRound0Matches++;
      }
    });

    this.nUpperBracketRounds = 1+Math.ceil(Math.log2(nRound0Matches));
    this.nLowerBracketRounds = 2 * (this.nUpperBracketRounds - 1);

    this.unsortedMatches.forEach(match => {
      if (match.nextWinnerMatchId !== undefined) {
        if (!this.matchIdToParents[match.nextWinnerMatchId]) {
          this.matchIdToParents[match.nextWinnerMatchId] = [];
        }
        this.matchIdToParents[match.nextWinnerMatchId].push({
          parentType: 'fromsame', match
        });
      }
      if (match.nextLoserMatchId !== undefined) {
        if (!this.matchIdToParents[match.nextLoserMatchId]) {
          this.matchIdToParents[match.nextLoserMatchId] = [];
        }
        this.matchIdToParents[match.nextLoserMatchId].push({
          parentType: 'fromupper', match
        });
      }
    });
  }

  /**
   * Master function for generating how the bracket will be laid out. Backend gives us
   * a probably unsorted list of matches and we basically have to figure out how to
   * lay it out as a tree structure (each match obj stores its round and parents)
   * 
   * Returns two BracketStructures, one is winners bracket, one is losers.
   */
  organizeMatches(): [BracketStructure, BracketStructure] {
    // step backward from the grand final, getting parents recursively as we go
    // upper final is the match with type WINNERS and round number nUpperBracketRounds-1
    // same with lower but vice versa.
    // in valid data, these should ALWAYS exist.
    let lowerFinal: TournamentMatch;
    let upperFinal: TournamentMatch;
    for (const match of this.unsortedMatches) {
      if (match.bracketType === "WINNERS" && match.roundNumber === this.nUpperBracketRounds - 1) {
        upperFinal = match;
      } else if (match.bracketType === "LOSERS" && match.roundNumber === this.nLowerBracketRounds - 1) {
        lowerFinal = match;
      }
    }
  
    const upperBracket: BracketStructure = Array.from({ length: this.nUpperBracketRounds }, () => []);
    const lowerBracket: BracketStructure = Array.from({ length: this.nLowerBracketRounds }, () => []);

    console.log(`nUpperBracketRounds: ${this.nUpperBracketRounds}, nLowerBracketRounds: ${this.nLowerBracketRounds}`);
    console.log(`upperFinal id: ${upperFinal!.matchId}, lowerFinal id: ${lowerFinal!.matchId}`);

    this.recursivePopulateSubtreeUpper(upperBracket, this.nUpperBracketRounds - 1, upperFinal!);
    this.recursivePopulateSubtreeLower(lowerBracket, this.nLowerBracketRounds - 1, lowerFinal!);

    return [upperBracket, lowerBracket];
  }
  
  /**
   * Recursively populates an upper bracket (simple btree) with the subtree corresponding
   * to the match using its ancestry tree. Basically this does a preorder traversal
   * of the subtree and appends each visited match to its round's array
   * 
   * Since we treat byes as phantom matches, if matchData is null then we will continue to
   * pretend like matches exist, but are just null, until round hits 0 (leaf case)
   * 
   * Note that upperRound is different from lowerRound, since upper bracket has
   * less rounds than lower bracket. this is just the "layer" in the upper bracket (goes consecutively)
   * 
   * Please ensure that `bracket` contains empty arrays for each round!!!
   */
  private recursivePopulateSubtreeUpper(
    bracket: BracketStructure,
    upperRound: number,
    matchData: TournamentMatch | null,
  ): void {
    bracket[upperRound].push(matchData);

    if (upperRound === 0) {
      return; // basecase
    }

    // phantom or bye match
    if (matchData === null || (this.matchIdToParents[matchData.matchId]?.length ?? 0) === 0) {
      this.recursivePopulateSubtreeUpper(bracket, upperRound - 1, null);
      this.recursivePopulateSubtreeUpper(bracket, upperRound - 1, null);
    } else {
      // basecase of round 0 got handled already, so we SHOULD be safe to assume
      // that theres AT LEAST 1 parent. if not then... undefined behavior
      const parents = this.matchIdToParents[matchData.matchId];
      this.recursivePopulateSubtreeUpper(bracket, upperRound - 1, parents[0]?.match ?? null);
      this.recursivePopulateSubtreeUpper(bracket, upperRound - 1, parents[1]?.match ?? null);
    }
  }

  /**
   * Recursively populates a lower bracket (btree w/ 1 or 2 children at each) with the subtree 
   * corresponding to the match using its ancestry tree. Basically this does a preorder traversal
   * of the subtree and appends each visited match to its round's array
   * 
   * Since we treat byes as phantom matches, if matchData is null then we will continue to
   * pretend like matches exist, but are just null, until round hits 0 (leaf case)
   * 
   * lowerRound is the "layer" in the lower bracket, these will not match 1-1 with upper rounds.
   * Matches in round i of lower bracket should be:
   * - first consolidation round for i=0
   * - consolidation match (lower vs lower) if i is even
   * - dropin match w/ the upper bracket loser from upperRound=floor(i/2)+1 if i is odd
   * 
   * Please ensure that `bracket` contains empty arrays for each round!!!
   */
  private recursivePopulateSubtreeLower(
    bracket: BracketStructure,
    lowerRound: number,
    matchData: TournamentMatch | null,
  ): void {
    bracket[lowerRound].push(matchData);

    if (lowerRound === 0) {
      return; // basecase
    }

    if (matchData === null) {
      // fill one child for odd (dropin) rounds
      this.recursivePopulateSubtreeLower(bracket, lowerRound - 1, null);
      if (lowerRound % 2 === 0) {
        // these are consolidation rounds, which have 2 parents both from this lower bracket
        this.recursivePopulateSubtreeLower(bracket, lowerRound - 1, null);
      }
      return;
    }

    const parents = this.matchIdToParents[matchData.matchId];
    if (lowerRound % 2 === 1) {
      // one-parent cases - find the 'fromsame' parent type (the parent from lower bracket) and recurse down.
      const lbParent = parents?.find(p => p.parentType === 'fromsame');
      this.recursivePopulateSubtreeLower(bracket, lowerRound - 1, lbParent?.match ?? null);
    } else {
      // two-parent cases - find both parent types, and recurse down both
      this.recursivePopulateSubtreeLower(bracket, lowerRound - 1, parents?.[0]?.match ?? null);
      this.recursivePopulateSubtreeLower(bracket, lowerRound - 1, parents?.[1]?.match ?? null);
    }
  }
}





// TEST
// filler data that goes in every test match cuz we dont care about these in our test
const FILLER_MATCH_DATA = {
  teams: [null, null],
  state: "PENDING" as MatchState,
  bestOf: 3,
  teamWins: [0, 0],
  winnerTeam: 1 as const,
};
const TEST_MATCHES: TournamentMatch[] = [
  { ...FILLER_MATCH_DATA, matchId: 0, bracketType: "WINNERS", roundNumber: 0, nextWinnerMatchId: 13, nextLoserMatchId: 103 },
  { ...FILLER_MATCH_DATA, matchId: 1, bracketType: "WINNERS", roundNumber: 0, nextWinnerMatchId: 13, nextLoserMatchId: 101 },
  { ...FILLER_MATCH_DATA, matchId: 2, bracketType: "WINNERS", roundNumber: 0, nextWinnerMatchId: 11, nextLoserMatchId: 102 },
  { ...FILLER_MATCH_DATA, matchId: 3, bracketType: "WINNERS", roundNumber: 0, nextWinnerMatchId: 10, nextLoserMatchId: 101 },
  { ...FILLER_MATCH_DATA, matchId: 4, bracketType: "WINNERS", roundNumber: 0, nextWinnerMatchId: 12, nextLoserMatchId: 102 },
  { ...FILLER_MATCH_DATA, matchId: 5, bracketType: "WINNERS", roundNumber: 0, nextWinnerMatchId: 10, nextLoserMatchId: 100 },
  { ...FILLER_MATCH_DATA, matchId: 6, bracketType: "WINNERS", roundNumber: 0, nextWinnerMatchId: 11, nextLoserMatchId: 100 },
  { ...FILLER_MATCH_DATA, matchId: 7, bracketType: "WINNERS", roundNumber: 0, nextWinnerMatchId: 12, nextLoserMatchId: 103 },

  { ...FILLER_MATCH_DATA, matchId: 10, bracketType: "WINNERS", roundNumber: 1, nextWinnerMatchId: 20, nextLoserMatchId: 110 },
  { ...FILLER_MATCH_DATA, matchId: 11, bracketType: "WINNERS", roundNumber: 1, nextWinnerMatchId: 21, nextLoserMatchId: 111 },
  { ...FILLER_MATCH_DATA, matchId: 12, bracketType: "WINNERS", roundNumber: 1, nextWinnerMatchId: 20, nextLoserMatchId: 112 },
  { ...FILLER_MATCH_DATA, matchId: 13, bracketType: "WINNERS", roundNumber: 1, nextWinnerMatchId: 21, nextLoserMatchId: 113 },

  { ...FILLER_MATCH_DATA, matchId: 20, bracketType: "WINNERS", roundNumber: 2, nextWinnerMatchId: 30, nextLoserMatchId: 130 },
  { ...FILLER_MATCH_DATA, matchId: 21, bracketType: "WINNERS", roundNumber: 2, nextWinnerMatchId: 30, nextLoserMatchId: 131 },

  { ...FILLER_MATCH_DATA, matchId: 30, bracketType: "WINNERS", roundNumber: 3, nextWinnerMatchId: undefined, nextLoserMatchId: 150 },

  // lower
  { ...FILLER_MATCH_DATA, matchId: 100, bracketType: "LOSERS", roundNumber: 0, nextWinnerMatchId: 113 },
  { ...FILLER_MATCH_DATA, matchId: 101, bracketType: "LOSERS", roundNumber: 0, nextWinnerMatchId: 112 },
  { ...FILLER_MATCH_DATA, matchId: 102, bracketType: "LOSERS", roundNumber: 0, nextWinnerMatchId: 111 },
  { ...FILLER_MATCH_DATA, matchId: 103, bracketType: "LOSERS", roundNumber: 0, nextWinnerMatchId: 110 },

  { ...FILLER_MATCH_DATA, matchId: 110, bracketType: "LOSERS", roundNumber: 1, nextWinnerMatchId: 120 },
  { ...FILLER_MATCH_DATA, matchId: 111, bracketType: "LOSERS", roundNumber: 1, nextWinnerMatchId: 120 },
  { ...FILLER_MATCH_DATA, matchId: 112, bracketType: "LOSERS", roundNumber: 1, nextWinnerMatchId: 121 },
  { ...FILLER_MATCH_DATA, matchId: 113, bracketType: "LOSERS", roundNumber: 1, nextWinnerMatchId: 121 },

  { ...FILLER_MATCH_DATA, matchId: 120, bracketType: "LOSERS", roundNumber: 2, nextWinnerMatchId: 130 },
  { ...FILLER_MATCH_DATA, matchId: 121, bracketType: "LOSERS", roundNumber: 2, nextWinnerMatchId: 131 },

  { ...FILLER_MATCH_DATA, matchId: 130, bracketType: "LOSERS", roundNumber: 3, nextWinnerMatchId: 140 },
  { ...FILLER_MATCH_DATA, matchId: 131, bracketType: "LOSERS", roundNumber: 3, nextWinnerMatchId: 140 },

  { ...FILLER_MATCH_DATA, matchId: 140, bracketType: "LOSERS", roundNumber: 4, nextWinnerMatchId: 150 },

  { ...FILLER_MATCH_DATA, matchId: 150, bracketType: "LOSERS", roundNumber: 5, nextWinnerMatchId: undefined },
];




const testBracket = new BracketManager(TEST_MATCHES);
const [upperBracket, lowerBracket] = testBracket.organizeMatches();

for (let upperRound = 0; upperRound < upperBracket.length; upperRound++) {
  console.log(`Upper Round ${upperRound}: ${upperBracket[upperRound].map(m => m?.matchId ?? 'null').join(', ')}`);
}
console.log('------------------');
for (let lowerRound = 0; lowerRound < lowerBracket.length; lowerRound++) {
  console.log(`Lower Round ${lowerRound}: ${lowerBracket[lowerRound].map(m => m?.matchId ?? 'null').join(', ')}`);
}