'use client'

import React from 'react'
import Link from "next/link";
import { TeamTypeBadge } from './TeamTypeBadge';
import { PublicTeamDtoType } from '@/api/model';
import { cn } from '@/utils/shadcn';


const DEFAULT_CLASSES = 'inline-flex min-w-0 items-center max-w-full';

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
    <span className={cn(DEFAULT_CLASSES, className)} {...rest}>
      {asLink && teamUuid? (
        <Link 
        onClick={e => e.stopPropagation()}
        href={`/compete/${competitionSlug}/team/${teamUuid}`} 
        className='block max-w-full truncate hover:underline text-[hsl(var(--complementary))] font-semibold'>
          {teamName}
        </Link>
      ) : (
        <span 
          className='block max-w-full truncate font-semibold'>
          {teamName}
        </span>
      )}
      {showTeamTypeBadge && badgeExists && 
        <>&ensp;<TeamTypeBadge teamType={teamType} /></>
      }
    </span>
  );
}