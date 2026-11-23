'use client'

import React from 'react'
import Link from "next/link";
import { TeamTypeBadge } from './TeamTypeBadge';
import { PublicTeamDtoType } from '@/api/model';
import { cn } from '@/utils/shadcn';


const DEFAULT_WRAPPER_CLASSES = 'inline-flex min-w-0 items-center max-w-full';
const DEFAULT_LINK_CLASSES = "block max-w-full hover:underline text-[hsl(var(--complementary))] font-semibold";
const DEFAULT_NONLINK_CLASSES = 'block max-w-full font-semibold';

type TeamNameProps = {
  competitionSlug: string;
  teamName: string;
  teamUuid?: string;
  teamType?: PublicTeamDtoType;
  asLink?: boolean;
  showTeamTypeBadge?: boolean;
} & React.HTMLAttributes<HTMLSpanElement>;
export function TeamName({ 
  competitionSlug,
  teamName, 
  teamUuid, 
  teamType, 
  asLink = true, 
  showTeamTypeBadge = false,
  className,
  ...rest
}: TeamNameProps) {

  const badgeExists = teamType && teamType !== 'regular';

  return (
    <span className={DEFAULT_WRAPPER_CLASSES} {...rest}>
      {asLink && teamUuid? (
        <Link 
        onClick={e => e.stopPropagation()}
        href={`/compete/${competitionSlug}/team/${teamUuid}`} 
        className={cn(DEFAULT_LINK_CLASSES, className)}>
          {teamName}
        </Link>
      ) : (
        <span className={cn(DEFAULT_NONLINK_CLASSES, className)}>
          {teamName}
        </span>
      )}
      {showTeamTypeBadge && badgeExists && 
        <>&ensp;<TeamTypeBadge teamType={teamType} /></>
      }
    </span>
  );
}