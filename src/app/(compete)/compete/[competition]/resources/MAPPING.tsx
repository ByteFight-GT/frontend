import path from "path";
import { existsSync, readFileSync } from "fs";
import { BookIcon, FileTextIcon, FolderDown, PlaySquareIcon } from "lucide-react";

import type { ResourceCardProps } from "./components/ResourceCard";
import type { AppDownloads } from "./components/AppDownloadCard";
import { GOOGLE_DRIVE_URL, YOUTUBE_URL } from "@/constants";

/** Either a static list of resource cards, or a function computing them from the competition id. */
export type ResourcesConfig =
  | ResourceCardProps[]
  | ((competition: string) => ResourceCardProps[]);

/** Default resources, used for any competition without an entry in RESOURCES_MAPPING. */
export const DEFAULT_RESOURCES: ResourcesConfig = (competition) => {
  const docPath = `/comps/${competition}/docs/resources/index.html`;
  const docsExist = existsSync(path.join(process.cwd(), "public", docPath));
  const rulesPath = `/comps/${competition}/docs/rules.md`;
  const gameStructsPath = `/comps/${competition}/docs/game_structs.md`;
  const sampleAgentsPath = `/comps/${competition}/docs/sample_agents.zip`;
  const playerFilesPath = `/comps/${competition}/docs/player_files.zip`;
  const rulesExist = existsSync(path.join(process.cwd(), "public", rulesPath));
  const gameStructsExist = existsSync(path.join(process.cwd(), "public", gameStructsPath));
  const sampleAgentsExist = existsSync(path.join(process.cwd(), "public", sampleAgentsPath));
  const playerFilesExist = existsSync(path.join(process.cwd(), "public", playerFilesPath));

  const cards: ResourceCardProps[] = [];

  if (playerFilesExist) {
    cards.push({
      icon: FolderDown,
      title: "Player Files",
      description: "This is the local Terminal Client. This also downloads the rules, game api, ans sample agents with it.",
      linkText: "Download Player Files",
      href: playerFilesPath,
    });
  }

  cards.push({
    icon: PlaySquareIcon,
    title: "YouTube Channel",
    description: "Watch algorithm tutorials and livestreams from past tournaments",
    linkText: "Open YouTube",
    href: YOUTUBE_URL,
  });

  if (docsExist) {
    cards.push({
      icon: BookIcon,
      title: "Game Documentation",
      description: "Read the complete guide for the the game api and the technical specs.",
      linkText: "Open Documentation",
      href: docPath,
    });
  }

  if (rulesExist) {
    cards.push({
      icon: FileTextIcon,
      title: "Game rules.md",
      description: "Game rules markdown file for use with LLMs",
      linkText: "Open Game Rules",
      href: rulesPath,
    });
  }

  if (gameStructsExist) {
    cards.push({
      icon: FileTextIcon,
      title: "Game Structs.md",
      description: "Game API markdown file for use with LLMs",
      linkText: "Open Game API",
      href: gameStructsPath,
    });
  }

  if (sampleAgentsExist) {
    cards.push({
      icon: FolderDown,
      title: "Sample Agents",
      description: "Sample agents to understand agent development. Use this to start out development",
      linkText: "Download Sample Agents",
      href: sampleAgentsPath,
    });
  }

  return cards;
};

/** Per-competition overrides, keyed by competition id. */
export const RESOURCES_MAPPING: Record<string, ResourcesConfig> = {
};

/**
 * Reads `public/comps/<competition>/docs/resources/app_downloads.json` (platform -> download URL).
 * Returns null if the file doesn't exist, is malformed, or has no entries.
 */
export function getAppDownloads(competition: string): AppDownloads | null {
  const filePath = path.join(process.cwd(), "public", "comps", competition, "docs", "resources", "app_downloads.json");
  if (!existsSync(filePath)) return null;

  try {
    const parsed: unknown = JSON.parse(readFileSync(filePath, "utf-8"));
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;
    const downloads = Object.fromEntries(
      Object.entries(parsed).filter(([, url]) => typeof url === "string" && url.length > 0),
    ) as AppDownloads;
    return Object.keys(downloads).length > 0 ? downloads : null;
  } catch (err) {
    console.error(`Failed to read app_downloads.json for ${competition}:`, err);
    return null;
  }
}

export function getResources(competition: string): ResourceCardProps[] {
  const config = Object.hasOwn(RESOURCES_MAPPING, competition)
    ? RESOURCES_MAPPING[competition]
    : DEFAULT_RESOURCES;
  return typeof config === "function" ? config(competition) : config;
}
