'use client'

import React from 'react'
import useSWR from 'swr';
import { getTeam } from '@/api/get';
import Link from "next/link";


interface LinkedTeamNameProps {
  teamName: string;
  teamId: string;
  myTeamId?: string | null;
} 

export default function LinkedTeamName({ teamName, teamId, myTeamId}: LinkedTeamNameProps) {
  return (
    <div>
      {myTeamId ?
        <Link href={teamId == myTeamId ? "/team" : `/team/${teamId}` } className='hover:underline text-blue-500'>
            {teamName}
        </Link>
        :
        <Link href={`/team/${teamId}`} className='hover:underlin text-blue-500'>
            {teamName}
        </Link>
      }
    </div>
  );
};
