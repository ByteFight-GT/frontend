import type { GameMatchDtoStatus } from "@/api/model";
import { GamePGN, MapDataOptionalSpawnpts, MapLoc, Symmetry } from "@/gamerenderer/types";

export const MATCH_STATUS_COLORS = {
  WON: "var(--win-color)",
  LOST: "var(--loss-color)",
  FAILED: "var(--fail-color)",
  DRAW: "var(--draw-color)",
  WAITING: "var(--primary)",
  CREATED: "var(--muted-foreground)",
  RUNNING: "var(--primary)",
  RESCHED: "var(--muted-foreground)",
  UNKNOWN: "var(--muted-foreground)",
} as const;

export function formatDateTime(dateTimeString: string) {
  const options: Intl.DateTimeFormatOptions = {
    month: "short",
    year: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    timeZoneName: "short",
  };
  const date = new Date(dateTimeString);
  return date.toLocaleString(undefined, options);
}

export function formatPlural(count: number, singular: string, plural: string) {
  const noun = count === 1 ? singular : plural;
  return `${count} ${noun}`;
}

/**
 * Returns a human-readable string representing the time elapsed since the given date.
 *
 * Clamps/rounds to largest unit, and shows it without decimals (e.g. 24s, 5m, 3h, 2d, 4mo, 1y)
 */
export function timeAgo(sinceDate: Date): string {
  const now = new Date();
  const secondsAgo = Math.floor((now.getTime() - sinceDate.getTime()) / 1000);
  if (secondsAgo < 60) {
    return `${secondsAgo}s`;
  } else if (secondsAgo < 3600) {
    const minutes = Math.floor(secondsAgo / 60);
    return `${minutes}m`;
  } else if (secondsAgo < 86400) {
    const hours = Math.floor(secondsAgo / 3600);
    return `${hours}h`;
  } else if (secondsAgo < 2592000) {
    const days = Math.floor(secondsAgo / 86400);
    return `${days}d`;
  } else if (secondsAgo < 31536000) {
    const months = Math.floor(secondsAgo / 2592000);
    return `${months}mo`;
  } else {
    const years = Math.floor(secondsAgo / 31536000);
    return `${years}y`;
  }
}

export function randomChoice<T>(arr: T[]): T | undefined {
  if (arr.length === 0) return undefined;
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];
}

/**
 * returns a list of tickmarks (number[]) for an axis given min, max, and the desired places to show ticks at
 */
export function getAxisTickmarks(
  min: number,
  max: number,
  ticksAtMultiplesOf: number,
  includeEndpoints?: boolean,
): number[] {
  // why would this happen. idk
  if (max < min) {
    console.warn(`getAxisTickmarks called with max < min (${max} < ${min})`);
    return [min];
  }

  if (includeEndpoints) {
    const tickmarks: number[] = [min];
    let nextTick = min + ticksAtMultiplesOf;
    while (nextTick < max) {
      tickmarks.push(nextTick);
      nextTick += ticksAtMultiplesOf;
    }
    tickmarks.push(max);
    return tickmarks;
  } else {
    const tickmarks: number[] = [
      Math.min(Math.ceil(min / ticksAtMultiplesOf) * ticksAtMultiplesOf, max),
    ];
    let nextTick = tickmarks[0] + ticksAtMultiplesOf;
    while (nextTick < max) {
      tickmarks.push(nextTick);
      nextTick += ticksAtMultiplesOf;
    }
    return tickmarks;
  }
}

const NICE_NUMBERS_BASES = [1, 2, 2.5, 5] as const;

/**
 * Returns a number thats a multiple of 1, 2, 2.5, or 5 times a power of ten, that is at least n.
 *
 * examples:
 * - 37 -> 50
 * - 120 -> 200
 * - 600 -> 1000
 * - 8 -> 10
 */
export function toNiceNumber(n: number): number {
  const mag = Math.floor(Math.log10(n));
  const multiple_over_log = n / Math.pow(10, mag);
  for (const num of NICE_NUMBERS_BASES) {
    if (num >= multiple_over_log) {
      return Math.pow(10, mag) * num;
    }
  }
  return Math.pow(10, mag + 1);
}

export function clamp(num: number, min: number, max: number): number {
  return Math.min(Math.max(num, min), max);
}

export function getQueueStatusKey(
  status?: GameMatchDtoStatus,
): keyof typeof MATCH_STATUS_COLORS {
  switch (status) {
    case "waiting":
      return "WAITING";
    case "created":
      return "CREATED";
    case "scheduling":
      return "RESCHED";
    case "in_progress":
      return "RUNNING";
    case "failed":
      return "FAILED";
    case "draw":
      return "DRAW";
    case "team_a_win":
    case "team_b_win":
    case "submission_valid":
      return "WON";
    case "submission_invalid":
      return "FAILED";
    default:
      return "UNKNOWN";
  }
}


export function downloadStringData(data: string, filename: string) {
  const blob = new Blob([data], {
    type: "application/json",
  });
  const downloadLink = document.createElement("a");
  const downloadUrl = URL.createObjectURL(blob);
  downloadLink.href = downloadUrl;
  downloadLink.download = filename;
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
  URL.revokeObjectURL(downloadUrl);
};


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

/** returns `{count} {plural}` if count != 1 otherwise `{count} {singular}` */
export function word(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1? singular : plural}`;
}
