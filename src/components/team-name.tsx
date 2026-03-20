'use client'

import React from 'react'
import Link from "next/link";
import { TeamTypeBadge } from './team-type-badge';
import { PublicTeamDtoType } from '@/api/model';

interface TeamNameProps {
  competitionSlug: string;
  teamName: string;
  teamUuid?: string;
  teamType?: PublicTeamDtoType;
  asLink?: boolean;
  showTeamTypeBadge?: boolean;
}
export default function TeamName({ 
  competitionSlug,
  teamName, 
  teamUuid, 
  teamType, 
  asLink = true, 
  showTeamTypeBadge = false
}: TeamNameProps) {

  const badgeExists = teamType && teamType !== 'regular';

  return (
    <span className='inline-flex min-w-0 items-center max-w-full'>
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