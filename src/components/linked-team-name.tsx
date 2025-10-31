'use client'

import React from 'react'
import Link from "next/link";

interface LinkedTeamNameProps {
  teamName: string;
  teamUuid: string;
  myTeamUuid?: string;
}
export default function LinkedTeamName({ teamName, teamUuid, myTeamUuid}: LinkedTeamNameProps) {
  return (
    <div>
      {myTeamUuid ?
        <Link href={teamUuid == myTeamUuid ? "/team" : `/team/${teamUuid}` } className='hover:underline text-blue-500'>
            {teamName}
        </Link>
        :
        <Link href={`/team/${teamUuid}`} className='hover:underlin text-blue-500'>
            {teamName}
        </Link>
      }
    </div>
  );
};
