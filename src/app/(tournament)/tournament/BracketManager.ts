import { BracketStructure, ConnectorLineData, ParentMatch, TournamentMatch, XY } from "./types";

export const MATCH_CARD_HEIGHT = 120; // px height of match card, we might have to get this dynamically
export const MIN_VERTICAL_GAP = 40; // min px vertical spacing between MatchCards in the same round

export const MATCH_CARD_WIDTH = 300; // px width of match cards, excluding vertical padding between rounds
export const ROUND_GAP = 20; // px horizontal gap between rounds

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
 * get (topleft) x-position of where the MatchCards will be placed in a given round, 
 * given 0-indexed round number (remember round 0 is the first one with all the teams)
 */
export function getRoundXPosition(roundNumber: number): number {
  return roundNumber * (MATCH_CARD_WIDTH + 2*ROUND_GAP);
}

/**
 * Returns pairwise averages (incl. padding) of the elements of prevYPositions, these will be
 * the y-coords of where the children of these should be placed. 
 * 
 * For now plz make sure `prevYPositions` has even # of elements, and we do
 * consistent spacing between all matches in a round. Also we will just consider
 * idx 0/1 a pair, 2/3, etc.
 * 
 * Returns an array of y-positions. Will be half the length of `prevYPositions`
 */
export function getYMidpoints(prevYPositions: number[]): number[] {
  if (prevYPositions.length % 2 !== 0) {
    throw new Error(`prevYPositions should have even len (got ${prevYPositions.length}), since we assume pairs of matches are adjacent`);
  }

  const newYPositions: number[] = [];

  for (let i = 0; i < prevYPositions.length; i += 2) {
    const y1 = prevYPositions[i];
    const y2 = prevYPositions[i + 1];
    const midY = (MATCH_CARD_HEIGHT + y2 - y1) / 2 - (MATCH_CARD_HEIGHT/2) + y1;
    newYPositions.push(midY);
  }
  return newYPositions;
}

/**
 * Upon construction all fields will be calculated and available for use
 */
export class BracketManager {

  unsortedMatches: TournamentMatch[];
  matchIdToMatch: Record<number, TournamentMatch> = {};

  /**
   * mapping of matchId -> [ALWAYS_UNSET, slot1_parent, slot2_parent]
   */
  matchIdToParents: Record<number, Array<ParentMatch>> = {};

  upperBracket: BracketStructure;
  lowerBracket: BracketStructure;

  /** stores either 1 or two, depending on if there was a grand final reset or not */
  grandFinalMatches: TournamentMatch[] = [];

  constructor(unsortedMatches: TournamentMatch[]) {
    this.unsortedMatches = unsortedMatches;

    this.findGrandFinals();

    this.unsortedMatches.forEach(match => {
      this.matchIdToMatch[match.matchId] = match;
    });

    this.unsortedMatches.forEach(match => {
      if (match.nextWinnerMatchId !== null) {
        if (!this.matchIdToParents[match.nextWinnerMatchId]) {
          this.matchIdToParents[match.nextWinnerMatchId] = [];
        }
        this.matchIdToParents[match.nextWinnerMatchId][match.nextWinnerSlot!] = {
          parentType: 'fromsame', match
        };
      }
      if (match.nextLoserMatchId !== null) {
        if (!this.matchIdToParents[match.nextLoserMatchId]) {
          this.matchIdToParents[match.nextLoserMatchId] = [];
        }
        this.matchIdToParents[match.nextLoserMatchId][match.nextLoserSlot!] = {
          parentType: 'fromupper', match
        };
      }
    });

    [this.upperBracket, this.lowerBracket] = this.organizeMatches()
  }

  /**
   * Master function for generating how the bracket will be laid out. Backend gives us
   * a probably unsorted list of matches and we basically have to figure out how to
   * lay it out as a tree structure (each match obj stores its round and parents)
   * 
   * Returns two BracketStructures, one is winners bracket, one is losers.
   */
  private organizeMatches(): [BracketStructure, BracketStructure] {
    // step backward from the grand final, getting parents recursively as we go
    // upper final is the match with type WINNERS and round number nUpperBracketRounds-1
    // same with lower but vice versa.
    // in valid data, these should ALWAYS exist.
    let lowerFinal: TournamentMatch | null = null;
    let upperFinal: TournamentMatch | null = null;
    for (const match of this.unsortedMatches) {
      if (match.bracketType === "WINNERS" && match.roundNumber > (upperFinal?.roundNumber ?? 0)) {
        upperFinal = match;
      } else if (match.bracketType === "LOSERS" && match.roundNumber > (lowerFinal?.roundNumber ?? 0)) {
        lowerFinal = match;
      }
    }

    if (!upperFinal || !lowerFinal) {
      throw new Error(`Invalid tournament data: failed to resolve finals matches, probably means len unsortedMatches is 0!: ${this.unsortedMatches.length}`);
    }
  
    const upperBracket: BracketStructure = Array.from({ length: upperFinal.roundNumber+1 }, () => []);
    const lowerBracket: BracketStructure = Array.from({ length: lowerFinal.roundNumber+1 }, () => []);

    this.recursivePopulateSubtreeUpper(upperBracket, upperFinal.roundNumber, upperFinal!);
    this.recursivePopulateSubtreeLower(lowerBracket, lowerFinal.roundNumber, lowerFinal!);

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
      this.recursivePopulateSubtreeUpper(bracket, upperRound - 1, parents[1]?.match ?? null);
      this.recursivePopulateSubtreeUpper(bracket, upperRound - 1, parents[2]?.match ?? null);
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
      const lbParent = parents?.find(p => p?.parentType === 'fromsame');
      this.recursivePopulateSubtreeLower(bracket, lowerRound - 1, lbParent?.match ?? null);
    } else {
      // two-parent cases - find both parent types, and recurse down both
      this.recursivePopulateSubtreeLower(bracket, lowerRound - 1, parents?.[1]?.match ?? null);
      this.recursivePopulateSubtreeLower(bracket, lowerRound - 1, parents?.[2]?.match ?? null);
    }
  }

  /** looks for the matches in unsprtedMatches that have grand final bracket type */
  private findGrandFinals() {
    const grandFinal1 = this.unsortedMatches.find(
      m => m.bracketType === "GRAND_FINAL"
    )
    const grandFinal2 = this.unsortedMatches.find(
      m => m.bracketType === "GRAND_FINAL_RESET"
    )

    if (!grandFinal1) {
      throw new Error(`Invalid bracket! No grand final matche found.`)
    }

    this.grandFinalMatches.push(grandFinal1);
    if (grandFinal2) {
      this.grandFinalMatches.push(grandFinal2);
    }
  }
}


/**
 * Given a bracket, returns a mapping of matchId to the (topleft) coordinate of where that match's 
 * MatchCard should be placed, relative to the top left of the topleft-most match card (round 0, index 0).
 * 
 * The general contract of this is that child matches should be vertically centered between their parents from 
 * the previous round, so this should be agnostic of whether we are doing losers or winners bracket i think.
 */
export function getMatchCardPositions(bracket: BracketStructure): Record<number, XY> {
  // start from the leftmost round. at the beginning we wanna sandwich matches as close
  // together as possible since the # of matches never decreases as the rounds go up,
  // so the match cards will only spread out as we go up the rounds.

  const matchIdToPosition: Record<number, XY> = {};

  function saveRoundPositions(round: number, yPositions: number[]) {
    for (let i = 0; i < bracket[round].length; i++) {
      const match = bracket[round][i];
      if (match) {
        matchIdToPosition[match.matchId] = {
          x: getRoundXPosition(round),
          y: yPositions[i],
        }
      }
    }
  }

  // special case handling of r0
  let currRoundYPositions = getRound0YPositions(bracket[0].length);
  saveRoundPositions(0, currRoundYPositions);

  /*
    for every next round: in a correct bracket, there should either be half the number of matches 
    as the prev round (upper bracket round, or a lower bracket consolidation round), 
    or the same number of matches (lower bracket dropin round).

    If same number, thats easy, just steal the y-positions and use the new x-pos for that round.

    If half then we recalculate using getYMidpoints and then continue.
  */
  for (let round = 1; round < bracket.length; round++) {
    const isHalfOfPrevRound = bracket[round].length * 2 === bracket[round - 1].length;
    currRoundYPositions = isHalfOfPrevRound? getYMidpoints(currRoundYPositions) : currRoundYPositions;
    saveRoundPositions(round, currRoundYPositions); 
  }

  return matchIdToPosition;
}

/**
 * returns an unordered list of all the connector lines to draw, given the bracket
 */
export function getConnectorLines(
  bracket: BracketStructure, 
  matchIdToParents: Record<number, Array<ParentMatch>>,
  matchIdToPosition: Record<number, XY>
): Array<ConnectorLineData> {

  const connectors: Array<ConnectorLineData> = [];

  // for each non-root match, make lines to their "fromsame" parent types
  for (let round = 1; round < bracket.length; round++) {
    for (const match of bracket[round]) {
      if (!match) continue;

      const parents = matchIdToParents[match.matchId];
      for (const parent of parents ?? []) {
        if (parent?.parentType === 'fromsame') {
          const parentPos = matchIdToPosition[parent.match.matchId];
          const childPos = matchIdToPosition[match.matchId];
          connectors.push({
            src: getMatchCardAnchorPoint(parentPos, 'centerright'),
            dest: getMatchCardAnchorPoint(childPos, 'centerleft'),
            srcMatch: parent.match,
            destMatch: match,
          });
        }
      }
    }
  }

  return connectors;

}

/**
 * Just add the options you need as they come up lMOA
 */
function getMatchCardAnchorPoint(pos: XY, anchor: 'centerleft' | 'centerright'): XY {
  switch (anchor) {
    case 'centerleft':
      return { x: pos.x, y: pos.y + MATCH_CARD_HEIGHT / 2 };
    case 'centerright':
      return { x: pos.x + MATCH_CARD_WIDTH, y: pos.y + MATCH_CARD_HEIGHT / 2 };
  }
}

/**
 * returns the size of a bounding rectangle that would encompass all the match cards snugly with 0 padding.
 * Basically just finds the max x and y coordinates of match cards (taking into account their width/height) 
 */
export function getMatchCardsBoundingBox(positions: Record<number, XY>): XY {
  let maxX = 0;
  let maxY = 0;

  for (const matchId in positions) {
    const pos = positions[matchId];

    maxX = Math.max(maxX, pos.x);
    maxY = Math.max(maxY, pos.y);
  }

  return { x: maxX + MATCH_CARD_WIDTH, y: maxY + MATCH_CARD_HEIGHT };

}
