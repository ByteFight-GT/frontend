import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { TournamentData } from "./types";

// bruh are we srs
const TOURNAMENTS_DIR = join(process.cwd(), "src", "content", "tournaments");

export async function loadTournamentData(tournamentFilename: string): Promise<TournamentData> {
  const filePath = join(TOURNAMENTS_DIR, `${tournamentFilename}.json`);

  const fileContents = await readFile(filePath, "utf8");
  return JSON.parse(fileContents) as TournamentData;
}
