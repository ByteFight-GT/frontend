import { TournamentData } from "../tournament/types";

/**
 * crawls all elements of raw.matches, and -1's from every roundIndex
 * since those are given as 1-indexed from backend but 0 index is just better
 */
export function getPostProcessed(raw: TournamentData): TournamentData {
  return {
    ...raw,
    matches: raw.matches.map(m => ({
      ...m,
      roundNumber: m.roundNumber - 1,
    }))
  };
}

// run with bun or ts-node smth
const FILE_TO_CONVERT = "20mar2026_10teamtest.json";

import fs from "fs";

const rawData = fs.readFileSync(FILE_TO_CONVERT, "utf-8");
const parsedData: TournamentData = JSON.parse(rawData);
const postProcessed = getPostProcessed(parsedData);

fs.writeFileSync(`postprocessed_${FILE_TO_CONVERT}`, JSON.stringify(postProcessed, null, 2), "utf-8");
