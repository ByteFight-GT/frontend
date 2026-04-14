import _TOURNAMENT_DATA from "../../../content/tournaments/bf2026_midseason_tournament.json";
const TOURNAMENT_DATA = _TOURNAMENT_DATA as TournamentData;

import { BracketManager, getConnectorLines, getMatchCardPositions } from "./BracketManager";
import { TournamentData } from "./types";

const testBracket = new BracketManager(TOURNAMENT_DATA.matches);

for (let upperRound = 0; upperRound < testBracket.upperBracket.length; upperRound++) {
  console.log(`upper ${upperRound}: ${testBracket.upperBracket[upperRound].map(m => m?.matchId ?? 'null').join(', ')}`);
}
console.log('------------------');
for (let lowerRound = 0; lowerRound < testBracket.lowerBracket.length; lowerRound++) {
  console.log(`lower ${lowerRound}: ${testBracket.lowerBracket[lowerRound].map(m => m?.matchId ?? 'null').join(', ')}`);
}

console.log('\n------------------\n');

const upperPositions = getMatchCardPositions(testBracket.upperBracket);
const lowerPositions = getMatchCardPositions(testBracket.lowerBracket);

for (const matchId in upperPositions) {
  const pos = upperPositions[matchId];
  console.log(`upper ${matchId}: (${pos.x}, ${pos.y})`);
}
console.log('------------------');
for (const matchId in lowerPositions) {
  const pos = lowerPositions[matchId];
  console.log(`lower ${matchId}: (${pos.x}, ${pos.y})`);
}

console.log("------------------\n");

const upperConnectors = getConnectorLines(testBracket.upperBracket, testBracket.matchIdToParents, upperPositions);
const lowerConnectors = getConnectorLines(testBracket.lowerBracket, testBracket.matchIdToParents, lowerPositions);
for (const connector of upperConnectors) {
  console.log(`upper conn: (${connector.src.x}, ${connector.src.y}) -> (${connector.dest.x}, ${connector.dest.y})`);
}
for (const connector of lowerConnectors) {
  console.log(`lower conn: (${connector.src.x}, ${connector.src.y}) -> (${connector.dest.x}, ${connector.dest.y})`);
}