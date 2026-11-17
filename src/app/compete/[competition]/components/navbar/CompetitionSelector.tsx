"use client";

import { ChevronDownIcon, TrophyIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import {
	Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components";
import {
  splitCompetitionOptions,
  type CompetitionOption,
} from "../../../competitionOptions";
import { CompetitionDto } from "@/api/model";


type CompetitionSelectorProps = {
  competitionOptions: CompetitionOption[];
	competition: CompetitionDto;
  collapsed?: boolean;
};

export const CompetitionSelector = (props: CompetitionSelectorProps) => {
  const router = useRouter();
  const { activeOptions, pastOptions, internalOptions } =
    splitCompetitionOptions(props.competitionOptions);
  const currentCompetitionName =
    props.competitionOptions.find((option) => option.slug === props.competition.slug)?.name ??
    "Select Competition";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="max-w-full truncate"
					variant="secondary"
          title={props.collapsed ? "Change competition" : undefined}
        >
					<span className="label truncate">{currentCompetitionName}</span>
					<ChevronDownIcon className="ml-2" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        sideOffset={8}
        className="shadow-lg min-w-48"
      >
        <CompetitionMenuGroup
          label="Active"
          options={activeOptions}
          currentSlug={props.competition.slug}
          onSelect={(slug) => router.push(`/compete/${slug}`)}
        />

        <hr className="my-1" />

        <CompetitionMenuGroup
          label="Past"
          options={pastOptions}
          currentSlug={props.competition.slug}
          onSelect={(slug) => router.push(`/compete/${slug}`)}
        />

        <hr className="my-1" />

        <CompetitionMenuGroup
          label="Internal"
          options={internalOptions}
          currentSlug={props.competition.slug}
          onSelect={(slug) => router.push(`/compete/${slug}`)}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

type CompetitionMenuGroupProps = {
  label: string;
  options: CompetitionOption[];
  currentSlug: string;
  onSelect: (slug: string) => void;
};

const CompetitionMenuGroup = ({
  label,
  options,
  currentSlug,
  onSelect,
}: CompetitionMenuGroupProps) => {
  if (options.length === 0) return null;

  return (
    <>
      <p className="text-xs text-center text-muted-foreground my-1">
        {label}
      </p>
      {options.map((option) => (
        <CompetitionMenuItem
          key={option.slug}
          option={option}
          current={option.slug === currentSlug}
          onSelect={() => onSelect(option.slug)}
        />
      ))}
    </>
  );
};

type CompetitionMenuItemProps = {
  option: CompetitionOption;
  current: boolean;
  onSelect: () => void;
};

const CompetitionMenuItem = ({
  option,
  current,
  onSelect,
}: CompetitionMenuItemProps) => (
  <DropdownMenuItem
    onClick={onSelect}
    className={current ? "text-primary font-semibold" : ""}
  >
    {option.name}
  </DropdownMenuItem>
);
