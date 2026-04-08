import { TournamentData } from "../../app/(tournament)/tournament/types";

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

// run with bun or ts-node smth like `bun postprocess.ts <path>`
const FILE_TO_CONVERT = process.argv[2];
if (!FILE_TO_CONVERT) {
  console.error("Please provide a file to convert as an argument.");
  process.exit(1);
}

import fs from "fs";

const rawData = fs.readFileSync(FILE_TO_CONVERT, "utf-8");
const parsedData: TournamentData = JSON.parse(rawData);
const postProcessed = getPostProcessed(parsedData);

fs.writeFileSync(`postprocessed_${FILE_TO_CONVERT}`, JSON.stringify(postProcessed, null, 2), "utf-8");
