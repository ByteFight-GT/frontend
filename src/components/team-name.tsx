'use client'

import React from 'react'
import Link from "next/link";
import { TeamTypeBadge } from './team-type-badge';
import { PublicTeamDtoType } from '@/api/model';

interface TeamNameProps {
  teamName: string;
  teamUuid?: string;
  teamType?: PublicTeamDtoType;
  asLink?: boolean;
  showTeamTypeBadge?: boolean;
}
export default function TeamName({ 
  teamName, 
  teamUuid, 
  teamType, 
  asLink = true, 
  showTeamTypeBadge = false
}: TeamNameProps) {
  return (
    <span className='inline-flex items-center'>
      {asLink && teamUuid? (
        <Link 
        href={`/team/${teamUuid}`} 
        className='hover:underline text-[hsl(var(--complementary))] font-semibold'>
          {teamName}
        </Link>
      ) : (
        <span className='font-semibold'>
          {teamName}
        </span>
      )}
      {showTeamTypeBadge && teamType && <>&ensp;<TeamTypeBadge teamType={teamType} /></>}
    </span>
  );
}