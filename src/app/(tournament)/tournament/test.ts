import _TOURNAMENT_SAMPLE_DATA from "./TEST_DATA.json";
const TOURNAMENT_SAMPLE_DATA = _TOURNAMENT_SAMPLE_DATA as TournamentData;

import { BracketManager, getMatchCardPositions } from "./BracketManager";
import { TournamentData } from "./types";

const testBracket = new BracketManager(TOURNAMENT_SAMPLE_DATA.matches);

for (let upperRound = 0; upperRound < testBracket.upperBracket.length; upperRound++) {
  console.log(`Upper Round ${upperRound}: ${testBracket.upperBracket[upperRound].map(m => m?.matchId ?? 'null').join(', ')}`);
}
console.log('------------------');
for (let lowerRound = 0; lowerRound < testBracket.lowerBracket.length; lowerRound++) {
  console.log(`Lower Round ${lowerRound}: ${testBracket.lowerBracket[lowerRound].map(m => m?.matchId ?? 'null').join(', ')}`);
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