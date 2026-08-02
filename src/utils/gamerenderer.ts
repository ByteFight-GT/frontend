import { DEFAULT_COMPETITION_SLUG } from "@/utils/competition";

export const RENDERER_KEYS = {
  cs3600: "cs3600",
  bf2026: "bf2026",
} as const;

export type RendererKey = (typeof RENDERER_KEYS)[keyof typeof RENDERER_KEYS];

export const RENDERER_BY_COMPETITION = {
  cs3600_sp2026: RENDERER_KEYS.cs3600,
  bf2026: RENDERER_KEYS.bf2026,
} as const satisfies Record<string, RendererKey>;

export type KnownCompetitionSlug = keyof typeof RENDERER_BY_COMPETITION;

export function getRendererKey(
  competitionSlug: string | null | undefined,
): RendererKey {
  const slug = competitionSlug || DEFAULT_COMPETITION_SLUG;
  return (
    RENDERER_BY_COMPETITION[slug as KnownCompetitionSlug] ?? RENDERER_KEYS.cs3600
  );
}
