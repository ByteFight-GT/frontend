'use client'

import React from 'react'
import Link from "next/link";

interface LinkedTeamNameProps {
  teamName: string;
  teamUuid: string;
}
export default function LinkedTeamName({ teamName, teamUuid }: LinkedTeamNameProps) {
  return (
    <Link 
    href={`/team/${teamUuid}`} 
    className='hover:underline text-[hsl(var(--complementary))] font-semibold'>
      {teamName}
    </Link>
  );
};