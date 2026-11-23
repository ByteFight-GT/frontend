import path from "path";
import { existsSync } from "fs";
import { BookIcon, FileTextIcon, PlaySquareIcon } from "lucide-react";

import type { ResourceCardProps } from "./components/ResourceCard";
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
  const rulesExist = existsSync(path.join(process.cwd(), "public", rulesPath));
  const gameStructsExist = existsSync(path.join(process.cwd(), "public", gameStructsPath));

  const cards: ResourceCardProps[] = [
    {
      icon: PlaySquareIcon,
      title: "YouTube Channel",
      description: "Watch tutorials, stream VODs, and catch the latest match highlights.",
      linkText: "Open YouTube",
      href: YOUTUBE_URL,
    },
  ];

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

  return cards;
};

/** Per-competition overrides, keyed by competition id. */
export const RESOURCES_MAPPING: Record<string, ResourcesConfig> = {
};

export function getResources(competition: string): ResourceCardProps[] {
  const config = Object.hasOwn(RESOURCES_MAPPING, competition)
    ? RESOURCES_MAPPING[competition]
    : DEFAULT_RESOURCES;
  return typeof config === "function" ? config(competition) : config;
}
