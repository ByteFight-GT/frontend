import type { CompetitionDto } from "@/api/model";

export type CompetitionOption = {
  slug: string;
  name: string;
  active: boolean;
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
  };
}

export function splitCompetitionOptions(options: CompetitionOption[]): {
  activeOptions: CompetitionOption[];
  pastOptions: CompetitionOption[];
} {
  return {
    activeOptions: options.filter((option) => option.active),
    pastOptions: options.filter((option) => !option.active),
  };
}
