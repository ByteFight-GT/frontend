'use client'

import React from 'react'
import useSWR from 'swr';
import { getTeam } from '@/api/get';
import { createClient } from '@/utils/server';
import { redirect } from 'next/dist/server/api-utils';


interface LinkedTeamNameProps {
  name: string;
  teamId: string;
  currentTeamId?: string;
  className?: string;
} 

export default function LinkedTeamName({ name, teamId, currentTeamId, className }: LinkedTeamNameProps) {
  let teamLink = "/team?teamId=" + teamId;
  if (currentTeamId && currentTeamId === teamId) {
    teamLink="/team";
  }
    return (
    <a
      href={teamLink}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {name}
    </a>
  );
};
