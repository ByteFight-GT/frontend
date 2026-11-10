import type { CompetitionDto } from "@/api/model";

export type CompetitionOption = {
  slug: string;
  name: string;
  active: boolean;
  internal: boolean;
};

/**
 * `active` is optional on the DTO, so only an explicit `false` marks a
 * competition as past.
 */
export function toCompetitionOption(
  competition: CompetitionDto,
): CompetitionOption {
  return {
    slug: competition.slug,
    name: competition.name,
    active: competition.active !== false,
    internal: competition.internal === true,
  };
}

export function splitCompetitionOptions(options: CompetitionOption[]): {
  activeOptions: CompetitionOption[];
  pastOptions: CompetitionOption[];
  internalOptions: CompetitionOption[];
} {
  return {
    activeOptions: options.filter(
      (option) => option.active && !option.internal,
    ),
    pastOptions: options.filter((option) => !option.active && !option.internal),
    internalOptions: options.filter((option) => option.internal),
  };
}
