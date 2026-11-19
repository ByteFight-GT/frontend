import path from "path";
import { existsSync } from "fs";
import { BookIcon, FolderDown, PlaySquareIcon } from "lucide-react";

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

  const cards: ResourceCardProps[] = [
    {
      icon: FolderDown,
      title: "Client Downloads",
      description: "Desktop client for locally testing your bots against each other!",
      linkText: "Open Google Drive",
      href: GOOGLE_DRIVE_URL,
    },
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
      description: "Read the complete guide for the current season, including technical specs and rules.",
      linkText: "Open Documentation",
      href: docPath,
    });
  }

  return cards;
};

/** Per-competition overrides, keyed by competition id. */
export const RESOURCES_MAPPING: Record<string, ResourcesConfig> = {
  cs6601_fa2026: [],
};

export function getResources(competition: string): ResourceCardProps[] {
  const config = Object.hasOwn(RESOURCES_MAPPING, competition)
    ? RESOURCES_MAPPING[competition]
    : DEFAULT_RESOURCES;
  return typeof config === "function" ? config(competition) : config;
}
