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
    <span className='inline-flex items-center max-w-full'>
      {asLink && teamUuid? (
        <Link 
        onClick={e => e.stopPropagation()}
        href={`/compete/${competitionSlug}/team/${teamUuid}`} 
        className='hover:underline ellipsis text-[hsl(var(--complementary))] font-semibold'>
          {teamName}
        </Link>
      ) : (
        <span 
          className='font-semibold'>
          {teamName}
        </span>
      )}
      {showTeamTypeBadge && badgeExists && 
        <>&ensp;<TeamTypeBadge teamType={teamType} /></>
      }
    </span>
  );
}