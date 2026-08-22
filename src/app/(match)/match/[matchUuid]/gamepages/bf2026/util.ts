import {
	Symmetry,
	type GamePGN,
	type MapDataOptionalSpawnpts,
	type MapLoc
} from "@/gamerenderer/competitions/bf2026";

/**
 * Creates gamerenderer-readable mapdata using match data that gets returned to us from the server
 * 
 * Throws errors if any fields are missing, wrong format, or the map is unreconstructible for some reason
 */
export function buildMapInfoFromPGN(match: GamePGN): MapDataOptionalSpawnpts {

  // verifications
  if (!match) {
    throw new Error(`No match data provided`);
  }
  if (!match.hill_mapping || !Array.isArray(match.hill_mapping) || !Array.isArray(match.hill_mapping[0])) {
    throw new Error(`Invalid hill mapping ${match.hill_mapping} in match data`);
  }
  if (!match.walls || !Array.isArray(match.walls) || !Array.isArray(match.walls[0])) {
    throw new Error(`Invalid wall mapping ${match.walls} in match data`); 
  }
  if (match.hill_mapping.length !== match.walls.length || match.hill_mapping[0].length !== match.walls[0].length) {
    throw new Error(
      `Hill mapping and walls have different dimensions \
      (${match.hill_mapping.length} x ${match.hill_mapping[0].length} vs ${match.walls.length} x ${match.walls[0].length})
      in match data
    `);
  }
  if (!Array.isArray(match.p1_loc?.[0]) || match.p1_loc?.[0].length !== 2) {
    throw new Error(`Invalid player 1 spawnpoint ${match.p1_loc?.[0]} in match data`);
  }
  if (!Array.isArray(match.p2_loc?.[0]) || match.p2_loc?.[0].length !== 2) {
    throw new Error(`Invalid player 2 spawnpoint ${match.p2_loc?.[0]} in match data`);
  }



  const nRows = match.hill_mapping.length;
  const nCols = match.hill_mapping[0].length;

  const hillLocs: Record<string, MapLoc[]> = {};
  for (let r = 0; r < nRows; r++) {
    for (let c = 0; c < nCols; c++) {
      if (match.hill_mapping[r][c] !== 0) {
        const hillId = match.hill_mapping[r][c];
        if (!hillLocs[hillId]) {
          hillLocs[hillId] = [];
        }
        hillLocs[hillId].push([r, c]);
      }
    }
  }

  const wallLocs: MapLoc[] = [];
  for (let r = 0; r < nRows; r++) {
    for (let c = 0; c < nCols; c++) {
      if (match.walls[r][c]) {
        wallLocs.push([r, c]);
      }
    }
  }

  return {
    size: [nRows, nCols],
    hillLocs,
    wallLocs,
    spawnpointBlue: [match.p1_loc[0][1], match.p1_loc[0][0]],
    spawnpointGreen: [match.p2_loc[0][1], match.p2_loc[0][0]],
    symmetry: Symmetry.Origin, // TODO - figure out how to get this
    powerupSpawnInterval: 1, // TODO - figure out how to get this
    powerupSpawnNum: 1, // TODO - figure out how to get this
  } satisfies MapDataOptionalSpawnpts;
}