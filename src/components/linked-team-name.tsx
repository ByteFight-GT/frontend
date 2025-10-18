'use client'

import React from 'react'
import Link from "next/link";

interface LinkedTeamNameProps {
  teamName: string;
  teamId: number;
  myTeamId?: number;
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
